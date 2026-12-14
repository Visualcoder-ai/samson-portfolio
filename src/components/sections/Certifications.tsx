"use client";

import { CERTIFICATIONS } from "@/lib/data";

export default function Certifications() {
  return (
    <section
      id="certifications"
      className="bg-[var(--card)] border-y border-[var(--line)] section-py"
    >
      <div className="content-w grid grid-cols-1 lg:grid-cols-[320px_1fr] gap-12 items-start">
        {/* ── Left: Sticky Heading & Count Line ───────────────────────── */}
        <div className="lg:sticky lg:top-28">
          <div className="section-tag rv" style={{ "--i": 0 } as React.CSSProperties}>
            04 — Certifications
          </div>
          <h2
            className="section-heading mb-4 rv"
            style={{ "--i": 1 } as React.CSSProperties}
          >
            Always <span className="italic-accent">learning.</span>
          </h2>
          <p className="text-xs font-[family-name:var(--font-mono)] text-[var(--mute)] uppercase tracking-[0.08em] rv" style={{ "--i": 2 } as React.CSSProperties}>
            {CERTIFICATIONS.length.toString().padStart(2, "0")} verified credentials
          </p>
        </div>

        {/* ── Right: Numbered Ink-Flood Index ─────────────────────────── */}
        <div className="divide-y divide-[var(--line)] border-y border-[var(--line)]">
          {CERTIFICATIONS.map((cert, idx) => (
            <div
              key={cert.title}
              tabIndex={0}
              role="article"
              aria-label={`${cert.title} by ${cert.issuer}, ${cert.period}`}
              className="cert-row group relative px-6 py-7 sm:px-8 sm:py-8 overflow-hidden cursor-default outline-hidden focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--ink)]"
            >
              <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-baseline gap-6">
                  <span className="cert-index font-[family-name:var(--font-mono)] text-xs font-medium text-[var(--faint)] transition-colors duration-400">
                    {(idx + 1).toString().padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="cert-title font-[family-name:var(--font-display)] text-xl sm:text-[1.45rem] font-bold tracking-[-0.025em] text-[var(--ink)] transition-colors duration-400">
                      {cert.title}
                    </h3>
                    <p className="cert-issuer text-sm text-[var(--mute)] mt-1 transition-colors duration-400">
                      {cert.issuer}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-4 self-end sm:self-auto">
                  <span className="cert-period font-[family-name:var(--font-mono)] text-xs text-[var(--mute)] transition-colors duration-400">
                    {cert.period}
                  </span>
                  <span
                    aria-hidden="true"
                    className="cert-arrow text-base text-[var(--paper)] opacity-0 -translate-x-3 transition-all duration-400"
                  >
                    ↗
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .cert-row::before {
          content: "";
          position: absolute;
          inset: 0;
          background-color: var(--ink);
          transform: scaleX(0);
          transform-origin: left center;
          transition: transform 0.55s var(--ease);
          z-index: 0;
          pointer-events: none;
        }
        .cert-row:hover::before,
        .cert-row:focus::before,
        .cert-row:focus-visible::before {
          transform: scaleX(1);
        }
        .cert-row:hover .cert-title,
        .cert-row:focus .cert-title,
        .cert-row:hover .cert-period,
        .cert-row:focus .cert-period {
          color: var(--paper);
        }
        .cert-row:hover .cert-issuer,
        .cert-row:focus .cert-issuer {
          color: rgba(244, 242, 238, 0.72);
        }
        .cert-row:hover .cert-index,
        .cert-row:focus .cert-index {
          color: rgba(244, 242, 238, 0.5);
        }
        .cert-row:hover .cert-arrow,
        .cert-row:focus .cert-arrow {
          opacity: 1;
          transform: translateX(0);
        }
      `}</style>
    </section>
  );
}
