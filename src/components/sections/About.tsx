"use client";

import { useRef, useEffect, useState, useCallback } from "react";
import { PROFILE } from "@/lib/data";
import { usePointerVelocity, usePrefersReducedMotion } from "@/lib/hooks";

/* ── Realistic Hanging Lanyard ID Card ──────────────────────────────────── */

function IDCard() {
  const velocity = usePointerVelocity();
  const reducedMotion = usePrefersReducedMotion();
  const swingRef = useRef<HTMLDivElement>(null);
  const angleRef = useRef(0);
  const angVelRef = useRef(0);
  const rafRef = useRef(0);

  const [hovered, setHovered] = useState(false);
  const [tapped, setTapped] = useState(false);
  const isFlipped = hovered || tapped;

  // Damped harmonic pendulum reacting to pointer velocity + subtle idle sway
  useEffect(() => {
    if (reducedMotion) return;
    let lastTime = performance.now();

    const animate = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const vx = velocity.current.x;
      // Inject gentle torque from horizontal pointer movement
      const impulse = Math.max(-14, Math.min(14, vx * 5.5));
      const idleTarget = Math.sin(now * 0.0014) * 1.8;

      const target = Math.abs(vx) > 0.06 ? impulse : idleTarget;
      const stiffness = 28;
      const damping = 5.2;
      const accel = (target - angleRef.current) * stiffness - angVelRef.current * damping;

      angVelRef.current += accel * dt;
      angleRef.current += angVelRef.current * dt;

      // Decay velocity ref smoothly so brief swipes swing and settle
      velocity.current.x *= 0.92;

      if (swingRef.current) {
        swingRef.current.style.transform = `rotateZ(${angleRef.current.toFixed(2)}deg)`;
      }

      rafRef.current = requestAnimationFrame(animate);
    };

    rafRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafRef.current);
  }, [velocity, reducedMotion]);

  const handleKeyDown = useCallback((e: React.KeyboardEvent) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      setTapped((prev) => !prev);
    }
  }, []);

  return (
    <div className="relative h-full w-full flex flex-col items-center justify-start select-none">
      {/* ── Top Anchor Pin + Lanyard Strap (30×56 px) ──────────────────── */}
      <div className="w-12 h-1.5 rounded-full bg-[var(--line)] mb-0" aria-hidden="true" />
      <div
        className="relative overflow-hidden flex items-center justify-center z-10 shrink-0"
        style={{
          width: 30,
          height: 56,
          backgroundColor: "var(--ink)",
          borderRadius: "2px 2px 0 0",
          boxShadow: "0 4px 10px rgba(13,13,13,0.18)",
        }}
      >
        <div
          className="absolute font-[family-name:var(--font-mono)] tracking-[0.14em]"
          style={{
            writingMode: "vertical-rl",
            fontSize: 7,
            color: "rgba(255,255,255,0.48)",
            whiteSpace: "nowrap",
            animation: reducedMotion ? "none" : "lanyardScroll 11s linear infinite",
            textTransform: "uppercase",
          }}
        >
          {PROFILE.name} · {PROFILE.role} · {PROFILE.name} · {PROFILE.role} ·{" "}
          {PROFILE.name} · {PROFILE.role}
        </div>
      </div>

      {/* ── Brushed Metal Clasp / Clip ─────────────────────────────────── */}
      <div className="relative z-20 flex flex-col items-center shrink-0">
        <div
          style={{
            width: 24,
            height: 11,
            borderRadius: "2px 2px 3px 3px",
            background: "linear-gradient(180deg, #e5e5e5 0%, #b3b3b3 52%, #7d7d7d 100%)",
            border: "1px solid rgba(13,13,13,0.2)",
          }}
        />
        <div
          style={{
            width: 10,
            height: 12,
            marginTop: -2,
            borderRadius: "0 0 5px 5px",
            background: "linear-gradient(90deg, #9a9a9a 0%, #e0e0e0 50%, #8a8a8a 100%)",
            border: "1px solid rgba(13,13,13,0.22)",
          }}
        />
      </div>

      {/* ── Swinging 3D Card (300×404 px) ──────────────────────────────── */}
      <div
        style={{
          perspective: 1200,
          width: 300,
          height: 404,
          marginTop: -5,
        }}
        className="relative"
      >
        <div
          ref={swingRef}
          style={{
            width: 300,
            height: 404,
            transformOrigin: "top center",
          }}
          className="relative will-change-transform"
        >
          <div
            tabIndex={0}
            role="button"
            aria-pressed={isFlipped}
            aria-label="Flip developer ID card. Hover, tap, or press Enter or Space."
            onClick={() => setTapped((prev) => !prev)}
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            onKeyDown={handleKeyDown}
            style={{
              width: "100%",
              height: "100%",
              transformStyle: "preserve-3d",
              transform: isFlipped ? "rotateY(180deg)" : "rotateY(0deg)",
              transition: "transform 0.72s cubic-bezier(0.16, 1, 0.3, 1)",
              cursor: "pointer",
            }}
            className="relative outline-hidden focus-visible:ring-2 focus-visible:ring-[var(--ink)] focus-visible:ring-offset-4 rounded-[26px]"
          >
            {/* ═══════════ FRONT FACE ═══════════ */}
            <div
              className="absolute inset-0 rounded-[26px] overflow-hidden bg-[var(--card)] flex flex-col justify-between"
              style={{
                backfaceVisibility: "hidden",
                WebkitBackfaceVisibility: "hidden",
                boxShadow:
                  "inset 0 0 0 1px var(--line), 0 22px 46px -14px rgba(13,13,13,0.14)",
              }}
            >
              {/* Black top band with punched lanyard slot */}
              <div className="bg-[var(--ink)] text-[var(--paper)] pt-2.5 pb-3 px-5 flex flex-col items-center">
                <div
                  className="w-10 h-1.5 rounded-full bg-[var(--paper)]/25 mb-2"
                  aria-hidden="true"
                />
                <div className="w-full flex items-center justify-between">
                  <span className="font-[family-name:var(--font-mono)] text-[10px] font-semibold tracking-[0.18em] uppercase">
                    DEVELOPER ID
                  </span>
                  <span className="font-[family-name:var(--font-mono)] text-[9px] text-[var(--faint)]">
                    NBO · 00200
                  </span>
                </div>
              </div>

              {/* Centered highlighted portrait: 128×156 with gray gradient ring, soft halo, hover zoom */}
              <div className="flex flex-col items-center pt-3.5 pb-1">
                <div className="relative group">
                  {/* Soft halo behind frame */}
                  <div
                    aria-hidden="true"
                    className="absolute -inset-2.5 rounded-2xl bg-black/[0.06] blur-xl pointer-events-none"
                  />
                  {/* Gray gradient ring */}
                  <div
                    className="relative rounded-2xl p-[2.5px] overflow-hidden"
                    style={{
                      width: 128,
                      height: 156,
                      background:
                        "linear-gradient(155deg, #e2e0dc 0%, #9b9892 48%, #3c3a37 100%)",
                      boxShadow: "0 10px 24px -8px rgba(13,13,13,0.22)",
                    }}
                  >
                    <div className="w-full h-full rounded-[13.5px] overflow-hidden bg-white relative">
                      <img
                        src="/portrait-bust.webp"
                        alt={PROFILE.portraitAlt}
                        width={128}
                        height={156}
                        className="w-full h-full object-cover object-top transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-108"
                      />
                    </div>
                  </div>
                </div>

                {/* Name & Role */}
                <h3 className="font-[family-name:var(--font-display)] font-bold text-[1.05rem] text-[var(--ink)] mt-3 tracking-[-0.02em] leading-tight">
                  {PROFILE.name}
                </h3>
                <p className="text-[10.5px] font-[family-name:var(--font-mono)] text-[var(--mute)] uppercase tracking-[0.06em] mt-0.5">
                  Civil Eng. &amp; Tech Leader
                </p>
              </div>

              {/* Info rows: ID No., Dept., Valid till */}
              <div className="px-6 py-1.5 space-y-1 text-[11px] font-[family-name:var(--font-mono)] text-[var(--ink-2)]">
                <div className="flex justify-between py-1 border-b border-[var(--line)]">
                  <span className="text-[var(--mute)]">ID No.</span>
                  <span className="font-medium text-[var(--ink)]">SB-2026-001</span>
                </div>
                <div className="flex justify-between py-1 border-b border-[var(--line)]">
                  <span className="text-[var(--mute)]">Dept.</span>
                  <span className="font-medium text-[var(--ink)]">Civil &amp; Software</span>
                </div>
                <div className="flex justify-between py-1">
                  <span className="text-[var(--mute)]">Valid till</span>
                  <span className="font-medium text-[var(--ink)]">2029</span>
                </div>
              </div>

              {/* Bottom: Grayscale barcode + Holographic sticker */}
              <div className="px-6 pb-4 pt-1 flex items-center justify-between">
                <div className="flex items-end gap-[2px] h-7" aria-hidden="true">
                  {[2, 1, 3, 1, 2, 4, 1, 2, 1, 3, 2, 1, 4, 1, 2, 3, 1, 2, 1, 3].map(
                    (w, i) => (
                      <div
                        key={i}
                        style={{
                          width: w,
                          height: i % 4 === 0 ? 26 : 21,
                          backgroundColor: i % 3 === 0 ? "#1f1f1f" : "#6f6d68",
                          borderRadius: 0.5,
                        }}
                      />
                    )
                  )}
                </div>

                {/* Holographic sticker in grays */}
                <div
                  aria-hidden="true"
                  className="w-8 h-8 rounded-full relative flex items-center justify-center border border-black/10 overflow-hidden"
                  style={{
                    background:
                      "conic-gradient(from 45deg, #f0efec, #b5b3ae, #73716c, #dcdad5, #9a9893, #f0efec)",
                  }}
                >
                  <div className="w-5 h-5 rounded-full border border-white/55" />
                  <span className="absolute text-[7.5px] font-[family-name:var(--font-mono)] font-bold text-black/65">
                    SB
                  </span>
                </div>
              </div>
            </div>

            {/* ═══════════ BACK FACE ═══════════ */}
            <div
              className="absolute inset-0 rounded-[26px] overflow-hidden bg-[var(--card)] p-6 flex flex-col justify-between text-left"
              style={{
                backfaceVisibility: "hidden",
                WebkitBackfaceVisibility: "hidden",
                transform: "rotateY(180deg)",
                boxShadow:
                  "inset 0 0 0 1px var(--line), 0 22px 46px -14px rgba(13,13,13,0.14)",
              }}
            >
              <div>
                <div className="flex items-center justify-between border-b border-[var(--line)] pb-2.5 mb-3.5">
                  <span className="font-[family-name:var(--font-mono)] text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--ink)]">
                    What I am
                  </span>
                  <span className="font-[family-name:var(--font-mono)] text-[9px] text-[var(--faint)]">
                    RÉSUMÉ VERIFIED
                  </span>
                </div>

                {/* 5 concise lines drawn strictly from the résumé */}
                <ul className="space-y-2.5 text-[12px] text-[var(--ink-2)] leading-snug">
                  <li className="flex items-start gap-2">
                    <span className="text-[var(--faint)] font-mono text-[10px] mt-0.5">01</span>
                    <span>
                      <strong className="text-[var(--ink)]">Role:</strong> Civil Engineering student &amp; technology project leader.
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[var(--faint)] font-mono text-[10px] mt-0.5">02</span>
                    <span>
                      <strong className="text-[var(--ink)]">Degrees:</strong> B.Eng Civil Eng (TU Kenya) &amp; B.Sc Software Eng (Frontier).
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[var(--faint)] font-mono text-[10px] mt-0.5">03</span>
                    <span>
                      <strong className="text-[var(--ink)]">Scores:</strong> KCSE Grade A- · ALX Pathway 87% average.
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[var(--faint)] font-mono text-[10px] mt-0.5">04</span>
                    <span>
                      <strong className="text-[var(--ink)]">Projects:</strong> Brain Cancer DeepFocus, HealthAdvocate, Waste Intelligence.
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[var(--faint)] font-mono text-[10px] mt-0.5">05</span>
                    <span>
                      <strong className="text-[var(--ink)]">Honours:</strong> Millennium Fellow (UN AI) · ALA Finalist · Aspire Leaders.
                    </span>
                  </li>
                </ul>

                {/* Signature */}
                <div className="mt-5 pt-3 border-t border-[var(--line)]">
                  <span className="text-[9px] font-[family-name:var(--font-mono)] text-[var(--faint)] uppercase tracking-wider block">
                    Signature
                  </span>
                  <div className="font-[family-name:var(--font-serif)] italic text-2xl text-[var(--ink)] mt-0.5 leading-none">
                    {PROFILE.name}
                  </div>
                </div>
              </div>

              <div className="pt-3 border-t border-[var(--line)] text-center text-[10px] font-[family-name:var(--font-mono)] text-[var(--mute)]">
                If found, say hello ·{" "}
                <span className="text-[var(--ink)] font-medium">
                  {PROFILE.email}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <span className="mt-4 font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-[0.12em] text-[var(--faint)]">
        Hover or tap card to flip
      </span>

      <style>{`
        @keyframes lanyardScroll {
          0% { transform: translateY(0); }
          100% { transform: translateY(-50%); }
        }
      `}</style>
    </div>
  );
}

/* ── About Section ──────────────────────────────────────────────────────── */

export default function About() {
  return (
    <section id="about" className="section-py content-w">
      <div className="section-tag rv" style={{ "--i": 0 } as React.CSSProperties}>
        01 — About
      </div>
      <h2
        className="section-heading rv"
        style={{ "--i": 1 } as React.CSSProperties}
      >
        A bit about <span className="italic-accent">me.</span>
      </h2>

      {/* Three-column equal-height grid: minmax(0,1fr) 320px minmax(0,1fr) */}
      <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_320px_minmax(0,1fr)] gap-8 items-stretch mt-8">
        {/* ── Left Column ──────────────────────────────────────────────── */}
        <div
          className="card p-8 sm:p-10 flex flex-col justify-between rv"
          style={{ "--i": 2 } as React.CSSProperties}
        >
          <div>
            <h3 className="font-[family-name:var(--font-display)] text-2xl sm:text-[1.75rem] font-bold tracking-[-0.03em] text-[var(--ink)] mb-5">
              Hi, I&apos;m {PROFILE.firstName}.
            </h3>

            {/* Résumé summary verbatim */}
            <p className="text-[15px] text-[var(--ink-2)] leading-[1.7] mb-5">
              {PROFILE.resumeSummary}
            </p>

            {/* One more short line from the résumé */}
            <p className="text-[13.5px] text-[var(--mute)] leading-[1.65] border-l border-[var(--line)] pl-4">
              Selected as a Millennium Fellow (MCN &amp; UN Academic Impact) to advance SDG 9 and SDG 11 through IoT and AI-assisted waste management.
            </p>
          </div>

          {/* Only links present in résumé: Résumé & LinkedIn */}
          <div className="flex flex-wrap items-center gap-3 pt-6 mt-6 border-t border-[var(--line)]">
            <a href={PROFILE.resumePath} download className="btn btn-primary">
              Résumé ↓
            </a>

            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary"
            >
              <img
                src="/logos/linkedin.svg"
                alt=""
                width={15}
                height={15}
                aria-hidden="true"
                className="w-[15px] h-[15px] object-contain"
              />
              <span>LinkedIn ↗</span>
            </a>
          </div>
        </div>

        {/* ── Centre Column: Hanging Lanyard ID Card ───────────────────── */}
        <div
          className="flex justify-center items-start rv"
          style={{ "--i": 3 } as React.CSSProperties}
        >
          <IDCard />
        </div>

        {/* ── Right Column: Quick Facts + Résumé-Paraphrased Quote ─────── */}
        <div
          className="card p-8 sm:p-10 flex flex-col justify-between rv"
          style={{ "--i": 4 } as React.CSSProperties}
        >
          <div>
            <span className="font-[family-name:var(--font-mono)] text-[11px] font-medium uppercase tracking-[0.12em] text-[var(--mute)] block mb-5">
              Quick facts
            </span>

            <dl className="space-y-1 text-[12.5px]">
              {[
                { label: "Location", value: PROFILE.location },
                { label: "Education", value: "B.Eng Civil Eng — TU Kenya" },
                { label: "Also studying", value: "B.Sc Software Eng — Frontier" },
                { label: "Current role", value: "Millennium Fellow (UN AI)" },
                { label: "Email", value: PROFILE.email },
              ].map((row) => (
                <div
                  key={row.label}
                  className="flex justify-between items-baseline gap-4 py-3 border-b border-[var(--line)]"
                >
                  <dt className="font-[family-name:var(--font-mono)] text-[11px] text-[var(--mute)] shrink-0">
                    {row.label}
                  </dt>
                  <dd className="font-medium text-[var(--ink)] text-right truncate">
                    {row.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <blockquote className="mt-8 pt-6 border-t border-[var(--line)] font-[family-name:var(--font-serif)] italic text-[1.22rem] text-[var(--mute)] leading-[1.45]">
            &ldquo;Coordinating teams, supporting web application development, and helping students explore responsible AI through STEM.&rdquo;
          </blockquote>
        </div>
      </div>
    </section>
  );
}
