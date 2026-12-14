"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { PROFILE } from "@/lib/data";
import { scrollToTarget } from "@/lib/scroll";

export default function Hero() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const [isMuted, setIsMuted] = useState(true);
  const [autoplayBlocked, setAutoplayBlocked] = useState(true);
  const hasInteracted = useRef(false);

  /* ── 1. Try play() with sound on load; fallback muted if blocked ──────── */
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.muted = false;
    const playPromise = video.play();

    if (playPromise !== undefined) {
      playPromise
        .then(() => {
          setIsMuted(false);
          setAutoplayBlocked(false);
        })
        .catch(() => {
          video.muted = true;
          setIsMuted(true);
          setAutoplayBlocked(true);
          video.play().catch(() => {});
        });
    }
  }, []);

  /* ── 2. Unlock sound on first pointerdown, keydown or touchend ────────── */
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const unlockSound = () => {
      if (hasInteracted.current) return;
      hasInteracted.current = true;

      video.muted = false;
      setIsMuted(false);
      setAutoplayBlocked(false);
      video.play().catch(() => {});

      window.removeEventListener("pointerdown", unlockSound);
      window.removeEventListener("keydown", unlockSound);
      window.removeEventListener("touchend", unlockSound);
    };

    window.addEventListener("pointerdown", unlockSound, { passive: true });
    window.addEventListener("keydown", unlockSound, { passive: true });
    window.addEventListener("touchend", unlockSound, { passive: true });

    return () => {
      window.removeEventListener("pointerdown", unlockSound);
      window.removeEventListener("keydown", unlockSound);
      window.removeEventListener("touchend", unlockSound);
    };
  }, []);

  /* ── 3. Pause video when < 35% of hero is visible; resume when back ───── */
  useEffect(() => {
    const section = sectionRef.current;
    const video = videoRef.current;
    if (!section || !video) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.intersectionRatio >= 0.35) {
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { threshold: [0, 0.35] }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  /* ── 4. Icon-only sound toggle ────────────────────────────────────────── */
  const toggleMute = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;
    hasInteracted.current = true;
    const nextMuted = !isMuted;
    video.muted = nextMuted;
    setIsMuted(nextMuted);
    if (!nextMuted) {
      setAutoplayBlocked(false);
      video.play().catch(() => {});
    }
  }, [isMuted]);

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative min-h-[100svh] w-full flex flex-col justify-between overflow-hidden pt-20 pb-8 md:pb-12"
    >
      {/* ── Giant Outlined Ghost Word Behind the Person ──────────────────── */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-x-0 top-[36%] md:top-[44%] -translate-y-1/2 flex items-center justify-center overflow-hidden"
      >
        <span className="hero-ghost-word">{PROFILE.firstName.toUpperCase()}</span>
      </div>

      {/* ── Centered Tall Video Stage (no z-index stacking isolation so multiply melts white into --paper) ─ */}
      <div
        className="relative md:absolute md:inset-0 flex items-end md:items-center justify-center pointer-events-none"
        style={{ mixBlendMode: "multiply" }}
      >
        <div className="relative w-auto h-[54svh] sm:h-[62svh] md:h-[min(94svh,1020px)] aspect-[768/960] mx-auto flex items-center justify-center">
          <video
            ref={videoRef}
            muted
            loop
            playsInline
            preload="auto"
            aria-label={`Self-introduction video of ${PROFILE.name}`}
            className="w-full h-full object-contain md:object-cover"
          >
            <source src="/hero/hero.webm" type="video/webm" />
            <source src="/hero/hero.mp4" type="video/mp4" />
          </video>
        </div>
      </div>

      {/* Mobile sound button outside the multiply wrapper so solid ink button stays crisp */}
      <div className="md:hidden absolute top-[calc(54svh+18px)] sm:top-[calc(62svh+18px)] right-5 z-30">
        <button
          onClick={toggleMute}
          aria-label={isMuted ? "Unmute introduction audio" : "Mute introduction audio"}
          className="hero-sound-btn"
        >
          {autoplayBlocked && <span aria-hidden="true" className="hero-ping" />}
          {isMuted ? (
            <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="translate-x-0.5">
              <polygon points="6,4 20,12 6,20" />
            </svg>
          ) : (
            <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <rect x="5" y="4" width="4" height="16" rx="1" />
              <rect x="15" y="4" width="4" height="16" rx="1" />
            </svg>
          )}
        </button>
      </div>

      {/* Top spacer for desktop vertical alignment */}
      <div className="hidden md:block flex-1" aria-hidden="true" />

      {/* ── Foreground Editorial Overlay: Role Heading + CTAs + Sound Button ─ */}
      <div className="content-w relative z-20 mt-4 md:mt-0">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          {/* Bottom-Left: Mono location tag + Role Heading */}
          <div className="text-center md:text-left max-w-md lg:max-w-lg">
            <div className="font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-[0.12em] text-[var(--mute)] mb-2.5">
              {PROFILE.location}
            </div>
            <h1 className="hero-title">
              Civil Engineer &amp;
              <br />
              Technology <span className="italic-accent">Leader.</span>
            </h1>
          </div>

          {/* Bottom-Right: CTAs + Desktop 46px Icon-Only Sound Toggle */}
          <div className="flex flex-col items-center md:items-end gap-4">
            {/* Desktop sound control button (46px, solid ink, ▶ / ❚❚, soft ping ring when blocked) */}
            <div className="hidden md:flex items-center justify-end">
              <button
                onClick={toggleMute}
                aria-label={isMuted ? "Unmute introduction audio" : "Mute introduction audio"}
                className="hero-sound-btn"
              >
                {autoplayBlocked && <span aria-hidden="true" className="hero-ping" />}
                {isMuted ? (
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="translate-x-0.5">
                    <polygon points="6,4 20,12 6,20" />
                  </svg>
                ) : (
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <rect x="5" y="4" width="4" height="16" rx="1" />
                    <rect x="15" y="4" width="4" height="16" rx="1" />
                  </svg>
                )}
              </button>
            </div>

            {/* CTAs: Explore work, Let's talk, Résumé ↓ */}
            <div className="flex flex-wrap items-center justify-center md:justify-end gap-2.5 sm:gap-3">
              <button
                onClick={() => scrollToTarget("#work")}
                className="btn btn-primary"
              >
                Explore work
              </button>

              <button
                onClick={() => scrollToTarget("#contact")}
                className="btn btn-secondary"
              >
                Let&apos;s talk
              </button>

              <a
                href={PROFILE.resumePath}
                download
                className="btn btn-secondary"
              >
                Résumé ↓
              </a>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .hero-ghost-word {
          font-family: var(--font-display);
          font-weight: 700;
          font-size: clamp(5.2rem, 19.5vw, 18rem);
          line-height: 0.88;
          letter-spacing: -0.04em;
          color: transparent;
          -webkit-text-fill-color: transparent;
          -webkit-text-stroke: 1.4px rgba(13, 13, 13, 0.13);
          white-space: nowrap;
        }

        .hero-title {
          font-family: var(--font-display);
          font-weight: 700;
          font-size: clamp(2.1rem, 4.1vw, 3.6rem);
          letter-spacing: -0.045em;
          line-height: 1;
          color: var(--ink);
          margin: 0;
        }

        .hero-title .italic-accent {
          font-family: var(--font-serif);
          font-style: italic;
          font-weight: 400;
          color: var(--mute);
          letter-spacing: -0.01em;
          font-size: 1.08em;
        }

        .hero-sound-btn {
          position: relative;
          width: 46px;
          height: 46px;
          border-radius: 9999px;
          background-color: var(--ink);
          color: var(--paper);
          display: inline-flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          box-shadow: 0 10px 28px -6px rgba(13, 13, 13, 0.28);
          transition: transform 0.35s var(--ease), background-color 0.35s var(--ease);
        }

        .hero-sound-btn:hover {
          transform: scale(1.07);
          background-color: var(--ink-2);
        }

        .hero-ping {
          position: absolute;
          inset: -2px;
          border-radius: 9999px;
          border: 1.5px solid var(--ink);
          pointer-events: none;
          animation: heroPing 1.9s cubic-bezier(0, 0, 0.2, 1) infinite;
        }

        @keyframes heroPing {
          0% {
            transform: scale(1);
            opacity: 0.6;
          }
          80%, 100% {
            transform: scale(1.65);
            opacity: 0;
          }
        }
      `}</style>
    </section>
  );
}
