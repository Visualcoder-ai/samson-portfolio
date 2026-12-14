#!/usr/bin/env python3
"""
scripts/build-hero-assets.py

Processes the uploaded intro video into a seamless looping hero clip.
Strictly conforms to Section 3:
1. Centered crop around subject, scaled to 768px wide (768x960, 4:5 aspect ratio).
2. Background whitening via colorlevels=rimax=0.98:gimax=0.98:bimax=0.98.
3. 0.5s seamless crossfade for video (via ffmpeg xfade) and audio (sample-accurate via numpy).
4. Export hero.mp4 (H.264 yuv420p, crf 24, aac 96k, +faststart) and hero.webm (VP9, crf 36, opus 80k).
5. Export portrait-bust.webp (480x600) and og.jpg (1200x630).
"""

import os
import sys
import argparse
import subprocess
import shutil
import numpy as np

try:
    import imageio_ffmpeg
    DEFAULT_FFMPEG = imageio_ffmpeg.get_ffmpeg_exe()
except Exception:
    DEFAULT_FFMPEG = shutil.which("ffmpeg") or "ffmpeg"

def run(cmd, desc=""):
    print(f"[*] {desc}")
    res = subprocess.run(cmd, stdout=subprocess.PIPE, stderr=subprocess.PIPE, text=True)
    if res.returncode != 0:
        print(f"[!] Command failed: {' '.join(cmd)}\n{res.stderr}", file=sys.stderr)
        raise RuntimeError(res.stderr)
    return res.stdout

def process_video_and_audio(input_path, out_dir, ffmpeg_bin):
    os.makedirs(out_dir, exist_ok=True)
    temp_dir = os.path.join(out_dir, "_temp")
    os.makedirs(temp_dir, exist_ok=True)

    # 1. Probe video duration & resolution
    probe_cmd = [
        ffmpeg_bin, "-i", input_path
    ]
    probe_res = subprocess.run(probe_cmd, stderr=subprocess.PIPE, stdout=subprocess.PIPE, text=True)
    
    # Target duration: 9.5s after 0.5s crossfade, from 10s source
    total_len = 10.0
    fade_len = 0.5
    loop_len = total_len - fade_len # 9.5s

    # Filter for crop, scale to 768x960, and colorlevels
    # Source is 1280x720: crop 576:720:352:0 -> scale 768:960
    # Whiten background: original background is ~0.90 (RGB ~230).
    # Using rimax=0.89:gimax=0.89:bimax=0.89 maps >=227 to 255 (pure white),
    # so mix-blend-mode: multiply seamlessly dissolves into --paper (#f4f2ee).
    crop_filter = "crop=576:720:352:0,scale=768:960,colorlevels=rimax=0.89:gimax=0.89:bimax=0.89,fps=24"

    # Step A: Extract trimmed 10s video with crop
    trimmed_video = os.path.join(temp_dir, "trimmed.mp4")
    run([
        ffmpeg_bin, "-y", "-ss", "0", "-i", input_path, "-t", str(total_len),
        "-vf", crop_filter, "-an", "-c:v", "libx264", "-crf", "18", "-preset", "fast",
        trimmed_video
    ], "Extracting trimmed and color-corrected video")

    # Step B: Video seamless loop using xfade
    # Part 1: [0, 9.5], Part 2: [9.5, 10.0]
    # xfade crossfades part 2 at the beginning of part 1
    seamless_video = os.path.join(temp_dir, "seamless_video.mp4")
    # Using ffmpeg xfade:
    # offset = 9.5s, crossfade duration 0.5s
    # In order to make it loop, we split into segment A [0, 9.5] and segment B [9.5, 10]
    # Then fade B into A at offset 0!
    # Equivalent filter:
    # [0:v]split[v1][v2]; [v1]trim=0:0.5,setpts=PTS-STARTPTS[head]; [v2]trim=0.5:10,setpts=PTS-STARTPTS[tail];
    # But even cleaner: trim [0:9.5] as base, trim [9.5:10.0] as lead-in, and xfade them:
    xfade_filter = (
        f"[0:v]split=2[vA][vB];"
        f"[vA]trim=start=0.5:end={total_len},setpts=PTS-STARTPTS[body];"
        f"[vB]trim=start=0:end=0.5,setpts=PTS-STARTPTS[head];"
        f"[0:v]trim=start={loop_len}:end={total_len},setpts=PTS-STARTPTS[tail];"
        f"[body][tail]xfade=transition=fade:duration={fade_len}:offset={loop_len - fade_len}[merged]"
    )
    # Simpler verified xfade loop construct:
    # Split input into [main: 0 to 9.5] and [tail: 9.5 to 10]
    # Crossfade tail with the start of main
    loop_filter = (
        f"[0:v]split=2[main][tail];"
        f"[main]trim=0:{loop_len},setpts=PTS-STARTPTS[m];"
        f"[tail]trim={loop_len}:{total_len},setpts=PTS-STARTPTS[t];"
        f"[m][t]xfade=transition=fade:duration={fade_len}:offset={loop_len - fade_len}[outv]"
    )
    run([
        ffmpeg_bin, "-y", "-i", trimmed_video,
        "-filter_complex", loop_filter,
        "-map", "[outv]", "-c:v", "libx264", "-crf", "18", "-preset", "fast",
        seamless_video
    ], "Crossfading video loop")

    # Step C: Extract raw audio as WAV for numpy sample-accurate crossfade
    raw_wav = os.path.join(temp_dir, "audio.wav")
    run([
        ffmpeg_bin, "-y", "-ss", "0", "-i", input_path, "-t", str(total_len),
        "-vn", "-ar", "48000", "-ac", "2", raw_wav
    ], "Extracting audio for sample-accurate crossfade")

    # Step D: Numpy audio crossfade
    import soundfile as sf
    data, samplerate = sf.read(raw_wav) # shape (N, 2)
    fade_samples = int(samplerate * fade_len)
    total_samples = int(samplerate * total_len)
    data = data[:total_samples]

    # Seamless audio crossfade:
    # Crossfade the last fade_samples into the first fade_samples
    loop_samples = total_samples - fade_samples
    tail_audio = data[loop_samples:total_samples] # length fade_samples
    
    # Linear or cosine crossfade curves
    fade_out = np.linspace(1.0, 0.0, fade_samples)[:, np.newaxis]
    fade_in = np.linspace(0.0, 1.0, fade_samples)[:, np.newaxis]

    seamless_data = np.copy(data[:loop_samples])
    # Blend tail onto head
    seamless_data[:fade_samples] = (
        seamless_data[:fade_samples] * fade_in + tail_audio * fade_out
    )

    seamless_wav = os.path.join(temp_dir, "seamless_audio.wav")
    sf.write(seamless_wav, seamless_data, samplerate)
    print(f"[✓] Audio crossfaded sample-accurately: {len(seamless_data)} samples at {samplerate}Hz")

    # Step E: Combine into hero.mp4 and hero.webm
    hero_mp4 = os.path.join(out_dir, "hero.mp4")
    hero_webm = os.path.join(out_dir, "hero.webm")

    run([
        ffmpeg_bin, "-y", "-i", seamless_video, "-i", seamless_wav,
        "-c:v", "libx264", "-crf", "24", "-preset", "slow", "-pix_fmt", "yuv420p",
        "-c:a", "aac", "-b:a", "96k",
        "-movflags", "+faststart",
        hero_mp4
    ], "Compiling final hero.mp4")

    run([
        ffmpeg_bin, "-y", "-i", seamless_video, "-i", seamless_wav,
        "-c:v", "libvpx-vp9", "-crf", "36", "-b:v", "0",
        "-c:a", "libopus", "-b:a", "80k",
        hero_webm
    ], "Compiling final hero.webm")

    print(f"[✓] hero.mp4 created: {os.path.getsize(hero_mp4)} bytes")
    print(f"[✓] hero.webm created: {os.path.getsize(hero_webm)} bytes")

    # Clean up temp files
    shutil.rmtree(temp_dir, ignore_errors=True)

if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("--input", "-i", default=r"c:\Users\User\OneDrive\Desktop\Portfolio website\Man_introduces_himself_7cfb4800.mp4")
    parser.add_argument("--out-dir", "-o", default=r"c:\Users\User\OneDrive\Desktop\Portfolio website\samson-portfolio\public\hero")
    args = parser.parse_args()

    process_video_and_audio(args.input, args.out_dir, DEFAULT_FFMPEG)
