"use client";

import { useRef, useEffect, useState } from "react";
import { EXPERIENCE } from "@/lib/data";

export default function Experience() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;

      const start = rect.top - windowHeight * 0.65;
      const end = rect.bottom - windowHeight * 0.55;
      const total = end - start;

      if (total <= 0) return;
      const progress = Math.min(1, Math.max(0, -start / total));
      setScrollProgress(progress);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section id="experience" className="section-py content-w">
      <div className="section-tag rv" style={{ "--i": 0 } as React.CSSProperties}>
        05 — Experience &amp; Education
      </div>
      <h2
        className="section-heading rv"
        style={{ "--i": 1 } as React.CSSProperties}
      >
        The path so <span className="italic-accent">far.</span>
      </h2>

      {/* ── Unified Chronological Timeline ────────────────────────────── */}
      <div ref={containerRef} className="relative mt-14 pl-7 sm:pl-12">
        {/* Background Track Line */}
        <div
          aria-hidden="true"
          className="absolute left-[7px] sm:left-[11px] top-4 bottom-12 w-[2px] bg-[var(--line)]"
        />

        {/* Dynamic Foreground Spine scaled by scroll progress */}
        <div
          aria-hidden="true"
          style={{ transform: `scaleY(${scrollProgress})`, transformOrigin: "top" }}
          className="absolute left-[7px] sm:left-[11px] top-4 bottom-12 w-[2px] bg-[var(--ink)] will-change-transform transition-transform duration-150 ease-out"
        />

        {/* Chronological Stops */}
        <div className="space-y-8">
          {EXPERIENCE.map((item, idx) => {
            const isEducation = item.type === "education";
            const itemThreshold = idx / Math.max(1, EXPERIENCE.length);
            const isLit = scrollProgress >= itemThreshold;

            return (
              <article key={idx} className="relative group">
                {/* Milestone Node */}
                <div
                  aria-hidden="true"
                  className={`absolute -left-[27px] sm:-left-[43px] top-7 w-4 h-4 rounded-full border-2 border-[var(--paper)] transition-all duration-500 ring-2 ${
                    isLit
                      ? "bg-[var(--ink)] ring-[var(--ink)] scale-110"
                      : "bg-[var(--card)] ring-[var(--line)]"
                  }`}
                />

                {/* Stop Card */}
                <div
                  className={`rounded-[24px] p-6 sm:p-8 transition-all duration-500 ${
                    isLit
                      ? "bg-[var(--card)] shadow-[inset_0_0_0_1px_rgba(13,13,13,0.16),0_18px_40px_-14px_rgba(13,13,13,0.08)]"
                      : "bg-[var(--card)]/75 shadow-[inset_0_0_0_1px_var(--line)]"
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                    <div className="flex items-center gap-3">
                      <span
                        className={`font-[family-name:var(--font-mono)] text-xs font-semibold tracking-wider uppercase transition-colors duration-300 ${
                          isLit ? "text-[var(--ink)]" : "text-[var(--mute)]"
                        }`}
                      >
                        {item.period}
                      </span>
                      {item.score && (
                        <span className="font-[family-name:var(--font-mono)] text-[10.5px] px-2.5 py-0.5 rounded-full bg-[var(--paper)] border border-[var(--line)] text-[var(--ink)] font-medium">
                          {item.score}
                        </span>
                      )}
                    </div>

                    <span className="font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-full bg-[var(--soft)] text-[var(--ink-2)]">
                      {isEducation ? "Education" : "Experience"}
                    </span>
                  </div>

                  <h3 className="font-[family-name:var(--font-display)] text-xl sm:text-[1.45rem] font-bold tracking-[-0.025em] text-[var(--ink)]">
                    {item.title}
                  </h3>

                  <div className="text-sm font-medium text-[var(--mute)] mt-1">
                    {item.organization} · {item.location}
                  </div>

                  {item.details.length > 0 && (
                    <ul className="space-y-2 text-[13.5px] text-[var(--ink-2)] leading-relaxed border-t border-[var(--line)] pt-4 mt-4">
                      {item.details.map((detail, dIdx) => (
                        <li key={dIdx} className="flex items-start gap-2.5">
                          <span
                            className={`w-1.5 h-1.5 rounded-full mt-2 shrink-0 transition-colors duration-300 ${
                              isLit ? "bg-[var(--ink)]" : "bg-[var(--faint)]"
                            }`}
                          />
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </article>
            );
          })}

          {/* End Dashed Card: "Next — Your team?" */}
          <div className="relative">
            <div
              aria-hidden="true"
              className={`absolute -left-[27px] sm:-left-[43px] top-8 w-4 h-4 rounded-full border-2 border-dashed transition-all duration-500 ${
                scrollProgress >= 0.92
                  ? "border-[var(--ink)] bg-[var(--ink)] ring-2 ring-[var(--ink)]"
                  : "border-[var(--faint)] bg-[var(--paper)]"
              }`}
            />
            <div
              className={`rounded-[24px] border border-dashed p-8 text-center transition-all duration-500 ${
                scrollProgress >= 0.92
                  ? "border-[var(--ink)] bg-[var(--card)]"
                  : "border-[var(--faint)] bg-transparent"
              }`}
            >
              <span className="font-[family-name:var(--font-mono)] text-[10.5px] uppercase text-[var(--mute)] tracking-[0.14em] block mb-2">
                What&apos;s ahead
              </span>
              <p className="font-[family-name:var(--font-display)] text-xl sm:text-2xl font-bold tracking-[-0.03em] text-[var(--ink)]">
                Next —{" "}
                <span className="font-[family-name:var(--font-serif)] italic font-normal text-[var(--mute)] text-[1.12em]">
                  Your team?
                </span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
