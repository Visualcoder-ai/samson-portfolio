"use client";

import { useState } from "react";
import { PROFILE } from "@/lib/data";
import { scrollToTarget } from "@/lib/scroll";

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const copyEmail = () => {
    navigator.clipboard.writeText(PROFILE.email).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 2400);
  };

  const line1 = Array.from("Let's build");
  const line2Prefix = Array.from("something\u00A0");
  const line2Accent = Array.from("together.");

  return (
    <footer
      id="contact"
      className="section-py content-w relative overflow-hidden"
    >
      <div className="section-tag rv" style={{ "--i": 0 } as React.CSSProperties}>
        07 — Contact
      </div>

      {/* ── Kinetic Letter-Hop Heading: "Let's build / something together." ── */}
      <div className="mb-14 rv" style={{ "--i": 1 } as React.CSSProperties}>
        <h2 className="font-[family-name:var(--font-display)] text-[clamp(2.5rem,7.2vw,5.75rem)] font-bold tracking-[-0.045em] text-[var(--ink)] leading-[0.98] select-none">
          <span className="flex flex-wrap">
            {line1.map((char, idx) => (
              <span key={`l1-${idx}`} className="hop-char">
                {char === " " ? "\u00A0" : char}
              </span>
            ))}
          </span>
          <span className="flex flex-wrap mt-1">
            {line2Prefix.map((char, idx) => (
              <span key={`l2p-${idx}`} className="hop-char">
                {char}
              </span>
            ))}
            <span className="inline-flex font-[family-name:var(--font-serif)] italic font-normal text-[var(--mute)] tracking-[-0.01em] text-[1.06em]">
              {line2Accent.map((char, idx) => (
                <span key={`l2a-${idx}`} className="hop-char">
                  {char}
                </span>
              ))}
            </span>
          </span>
        </h2>
      </div>

      {/* ── Contact Channels + Spinning Circular "Say Hello" Badge ───────── */}
      <div
        className="flex flex-col lg:flex-row lg:items-center justify-between gap-10 pb-16 border-b border-[var(--line)] relative rv"
        style={{ "--i": 2 } as React.CSSProperties}
      >
        <div className="max-w-xl">
          <span className="text-[11px] font-[family-name:var(--font-mono)] uppercase text-[var(--mute)] tracking-[0.12em] block mb-3">
            Direct email
          </span>
          <div className="flex items-center gap-4 flex-wrap">
            <a
              href={`mailto:${PROFILE.email}`}
              className="font-[family-name:var(--font-display)] text-2xl sm:text-3xl font-bold tracking-[-0.025em] underline underline-offset-[10px] decoration-1 decoration-[var(--faint)] hover:decoration-[var(--ink)] text-[var(--ink)] transition-colors"
            >
              {PROFILE.email}
            </a>

            <button
              onClick={copyEmail}
              aria-live="polite"
              className={`px-4 py-1.5 rounded-full text-xs font-[family-name:var(--font-mono)] font-medium border transition-all duration-300 cursor-pointer ${
                copied
                  ? "bg-[var(--ink)] text-[var(--paper)] border-[var(--ink)]"
                  : "bg-[var(--card)] text-[var(--ink)] border-[var(--line)] hover:border-[var(--ink)] hover:-translate-y-0.5"
              }`}
            >
              {copied ? "Copied ✓" : "Copy"}
            </button>
          </div>
        </div>

        {/* Circular Spinning "Say Hello" Badge + Phone & LinkedIn */}
        <div className="flex flex-wrap items-center gap-6">
          <a
            href={`mailto:${PROFILE.email}`}
            aria-label="Send email to say hello"
            className="group relative w-28 h-28 flex items-center justify-center shrink-0 rounded-full focus-visible:ring-2 focus-visible:ring-[var(--ink)]"
          >
            <svg
              viewBox="0 0 120 120"
              className="w-full h-full contact-badge-spin"
              aria-hidden="true"
            >
              <defs>
                <path
                  id="sayHelloRing"
                  d="M 60, 60 m -43, 0 a 43,43 0 1,1 86,0 a 43,43 0 1,1 -86,0"
                />
              </defs>
              <text
                fontSize="9.2"
                fontFamily="var(--font-mono)"
                letterSpacing="3.4"
                fill="var(--mute)"
                fontWeight="500"
              >
                <textPath href="#sayHelloRing" startOffset="0%" textLength="264">
                  SAY HELLO • SAY HELLO • SAY HELLO •
                </textPath>
              </text>
            </svg>
            <div className="absolute w-10 h-10 rounded-full bg-[var(--ink)] text-[var(--paper)] flex items-center justify-center text-sm transition-transform duration-300 group-hover:scale-110">
              ↗
            </div>
          </a>

          <div className="flex flex-wrap items-center gap-3">
            <a href={PROFILE.phoneHref} className="btn btn-secondary text-xs">
              <span>{PROFILE.phone}</span>
            </a>

            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary text-xs"
            >
              <img
                src="/logos/linkedin.svg"
                alt=""
                width={14}
                height={14}
                aria-hidden="true"
                className="w-3.5 h-3.5 object-contain"
              />
              <span>LinkedIn ↗</span>
            </a>

            <a
              href={PROFILE.resumePath}
              download
              className="btn btn-primary text-xs"
            >
              <span>Résumé ↓</span>
            </a>
          </div>
        </div>
      </div>

      {/* ── Footer Metadata ───────────────────────────────────────────── */}
      <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-[family-name:var(--font-mono)] text-[var(--mute)]">
        <div>
          © {new Date().getFullYear()} {PROFILE.name}
        </div>

        <div className="flex items-center gap-5">
          <button
            onClick={() => scrollToTarget("#hero")}
            className="hover:text-[var(--ink)] transition-colors cursor-pointer"
          >
            Back to top ↑
          </button>
          <span aria-hidden="true">·</span>
          <span>Built with Next.js</span>
        </div>
      </div>

      <style>{`
        .hop-char {
          display: inline-block;
          transition: transform 0.28s cubic-bezier(0.22, 1.4, 0.36, 1), color 0.25s ease;
          cursor: default;
        }
        .hop-char:hover {
          transform: translateY(-0.22em);
        }
        .contact-badge-spin {
          animation: contactSpin 16s linear infinite;
        }
        @keyframes contactSpin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </footer>
  );
}
