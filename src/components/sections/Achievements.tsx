"use client";

import { useRef, useEffect, useState } from "react";
import { usePrefersReducedMotion } from "@/lib/hooks";

interface AchievementCardData {
  index: string;
  tag: string;
  title: string;
  detail: string;
  number: number;
  numberSuffix: string;
  brandColor: string;
  logoSrc?: string;
  logoAlt?: string;
  logoWide?: boolean;
  logoMultiply?: boolean;
  icon?: React.ReactNode;
}

export const DETAILED_ACHIEVEMENTS: AchievementCardData[] = [
  {
    index: "01",
    tag: "Aspire Institute",
    title: "Leadership Analysis & Collaboration",
    detail: "2026 Cohort award recognizing leadership analysis and collaboration.",
    number: 2026,
    numberSuffix: "",
    brandColor: "#9E1B32",
    logoSrc: "/logos/Aspire%20Logo.webp",
    logoAlt: "Aspire Institute — Aspire Leaders Program logo",
    logoWide: true,
    logoMultiply: true,
  },
  {
    index: "02",
    tag: "African Leadership Academy",
    title: "ALA Finalist",
    detail: "2023–2024 finalist demonstrating servant leadership, innovation & sustainability.",
    number: 2024,
    numberSuffix: "",
    brandColor: "#7A1C1C",
    logoSrc: "/logos/ALA%20Logo.png",
    logoAlt: "African Leadership Academy crest logo",
    logoWide: false,
    logoMultiply: false,
  },
  {
    index: "03",
    tag: "Young Scientists Kenya",
    title: "Exhibition Award",
    detail: "Brain Cancer DeepFocus System — 2024 National Science Fair.",
    number: 2024,
    numberSuffix: "",
    brandColor: "#C8232C",
    logoSrc: "/logos/YSK%20Logo.png",
    logoAlt: "Young Scientists Kenya logo",
    logoWide: true,
    logoMultiply: false,
  },
  {
    index: "04",
    tag: "CEMASTEA",
    title: "Participatory Excellence",
    detail: "IoT field recognition across 2022–2023 STEM initiatives.",
    number: 2023,
    numberSuffix: "",
    brandColor: "#15803D",
    icon: (
      <svg viewBox="0 0 24 24" width="32" height="32" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M5 12.55a11 11 0 0 1 14.08 0" />
        <path d="M1.42 9a16 16 0 0 1 21.16 0" />
        <path d="M8.53 16.11a6 6 0 0 1 6.95 0" />
        <circle cx="12" cy="19.5" r="1.4" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    index: "05",
    tag: "CodeJIKA & STEM Outreach",
    title: "Top Contributor Award",
    detail: "Supported over 50 students in coding bootcamp & club recruitment.",
    number: 50,
    numberSuffix: "+",
    brandColor: "#00B5B8",
    logoSrc: "/logos/CODEJIKA%20Logo.webp",
    logoAlt: "CODEJIKA logo",
    logoWide: false,
    logoMultiply: true,
  },
  {
    index: "06",
    tag: "ALX Pathway Foundations",
    title: "Foundation Distinction",
    detail: "Average score 87% out of 100% in university & tech preparation.",
    number: 87,
    numberSuffix: "%",
    brandColor: "#1E293B",
    logoSrc: "/logos/ALX%20Logo.png",
    logoAlt: "ALX logo",
    logoWide: true,
    logoMultiply: false,
  },
];

function AchievementCard({
  item,
  isCenter,
  reducedMotion,
}: {
  item: AchievementCardData;
  isCenter: boolean;
  reducedMotion: boolean;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [displayNumber, setDisplayNumber] = useState(reducedMotion ? item.number : 0);
  const animatedRef = useRef(false);

  // Count up the first time this card is actually visible in the viewport (easeOutQuart over 1.4s)
  useEffect(() => {
    if (reducedMotion) {
      setDisplayNumber(item.number);
      return;
    }
    const el = cardRef.current;
    if (!el) return;

    const triggerCountUp = () => {
      if (animatedRef.current) return;
      animatedRef.current = true;
      const start = performance.now();
      const duration = 1400;
      const target = item.number;
      const easeOutQuart = (t: number) => 1 - Math.pow(1 - t, 4);

      const frame = (now: number) => {
        const elapsed = now - start;
        const t = Math.min(elapsed / duration, 1);
        setDisplayNumber(Math.round(easeOutQuart(t) * target));
        if (t < 1) requestAnimationFrame(frame);
      };
      requestAnimationFrame(frame);
    };

    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          triggerCountUp();
          obs.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    obs.observe(el);
    return () => obs.disconnect();
  }, [item.number, reducedMotion]);

  return (
    <div
      ref={cardRef}
      style={{
        width: "clamp(340px, 40vw, 540px)",
        height: "clamp(260px, 36vh, 310px)",
        borderRadius: 28,
        transform: isCenter ? "translateY(-12px)" : "translateY(0px)",
        boxShadow: isCenter
          ? `inset 0 0 0 1px rgba(13,13,13,0.06), 0 30px 64px -14px rgba(13,13,13,0.14), 0 0 44px -8px ${item.brandColor}28`
          : "inset 0 0 0 1px var(--line), 0 10px 26px -10px rgba(13,13,13,0.04)",
      }}
      className="bg-[var(--card)] p-7 sm:p-8 flex flex-col justify-between shrink-0 relative transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] select-none"
    >
      {/* Top: 72px Logo Tile with Soft Brand-Tint Glow + Index ("01 / 06") */}
      <div className="flex items-center justify-between w-full gap-4">
        <div
          className={`h-[72px] rounded-2xl flex items-center justify-center relative overflow-hidden border border-[var(--line)]/60 ${
            item.logoWide ? "px-4 min-w-[72px] max-w-[196px]" : "w-[72px] p-2"
          }`}
          style={{
            backgroundColor: "var(--paper)",
            color: item.brandColor,
          }}
        >
          <div
            aria-hidden="true"
            className="absolute inset-0 rounded-2xl blur-xl transition-opacity duration-500 pointer-events-none"
            style={{
              backgroundColor: item.brandColor,
              opacity: isCenter ? 0.24 : 0.1,
            }}
          />
          {item.logoSrc ? (
            <img
              src={item.logoSrc}
              alt={item.logoAlt || `${item.tag} logo`}
              draggable={false}
              className="relative z-10 h-full w-auto max-h-[52px] max-w-full object-contain"
              style={item.logoMultiply ? { mixBlendMode: "multiply" } : undefined}
            />
          ) : (
            <span className="relative z-10">{item.icon}</span>
          )}
        </div>

        <span className="font-[family-name:var(--font-mono)] text-xs text-[var(--faint)] font-medium shrink-0">
          {item.index} / {DETAILED_ACHIEVEMENTS.length.toString().padStart(2, "0")}
        </span>
      </div>

      {/* Bottom: Left (label, caption, detail) + Right (huge count-up number) */}
      <div className="flex items-end justify-between gap-4 mt-4">
        <div className="max-w-[64%]">
          <span className="text-[10.5px] font-[family-name:var(--font-mono)] uppercase tracking-[0.1em] text-[var(--mute)] block mb-1">
            {item.tag}
          </span>
          <h3 className="font-[family-name:var(--font-display)] text-base sm:text-lg font-bold tracking-[-0.02em] text-[var(--ink)] leading-snug">
            {item.title}
          </h3>
          <p className="text-xs text-[var(--ink-2)] line-clamp-2 mt-1 leading-relaxed">
            {item.detail}
          </p>
        </div>

        <div className="text-right shrink-0">
          <span className="font-[family-name:var(--font-display)] font-bold text-4xl sm:text-[3.1rem] tracking-[-0.04em] leading-none text-[var(--ink)] tabular-nums">
            {displayNumber}
            {item.numberSuffix}
          </span>
        </div>
      </div>
    </div>
  );
}

export default function Achievements() {
  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const reducedMotion = usePrefersReducedMotion();
  const [scrollProgress, setScrollProgress] = useState(0);
  const [centerIdx, setCenterIdx] = useState(0);
  const [sectionHeight, setSectionHeight] = useState<string>("260vh");

  // Compute exact section height = viewport height + horizontal travel distance
  useEffect(() => {
    const measure = () => {
      const track = trackRef.current;
      if (!track) return;
      const travel = Math.max(0, track.scrollWidth - window.innerWidth + 96);
      setSectionHeight(`${window.innerHeight + travel}px`);
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const container = containerRef.current;
      const track = trackRef.current;
      if (!container || !track) return;

      const rect = container.getBoundingClientRect();
      const totalScrollable = rect.height - window.innerHeight;
      if (totalScrollable <= 0) return;

      const progress = Math.min(1, Math.max(0, -rect.top / totalScrollable));
      setScrollProgress(progress);

      const maxTranslate = Math.max(0, track.scrollWidth - window.innerWidth + 96);
      const currentTranslate = progress * maxTranslate;
      track.style.transform = `translate3d(-${currentTranslate}px, 0, 0)`;

      // Find card closest to viewport center
      const cards = track.querySelectorAll<HTMLDivElement>(".achievement-card");
      let closestIdx = 0;
      let minDistance = Infinity;
      const viewportCenter = window.innerWidth / 2;

      cards.forEach((card, idx) => {
        const cRect = card.getBoundingClientRect();
        const cardCenter = cRect.left + cRect.width / 2;
        const dist = Math.abs(viewportCenter - cardCenter);
        if (dist < minDistance) {
          minDistance = dist;
          closestIdx = idx;
        }
      });

      setCenterIdx(closestIdx);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, [sectionHeight]);

  return (
    <section
      ref={containerRef}
      id="achievements"
      className="relative bg-[var(--soft)]/35 border-y border-[var(--line)]"
      style={{ height: sectionHeight }}
    >
      <div className="sticky top-0 h-[100svh] w-full flex flex-col justify-between overflow-hidden pt-24 sm:pt-28 pb-8 sm:pb-10">
        {/* ── Pinned Header + Thin Progress Bar ───────────────────────── */}
        <div className="content-w w-full">
          <div className="flex items-end justify-between gap-4">
            <div>
              <div className="section-tag mb-2">06 — Achievements</div>
              <h2 className="section-heading mb-0">
                Honours &amp; <span className="italic-accent">milestones.</span>
              </h2>
            </div>

            <div className="text-right hidden sm:block pb-1">
              <span className="font-[family-name:var(--font-mono)] text-[11px] text-[var(--mute)] uppercase tracking-[0.1em]">
                {String(centerIdx + 1).padStart(2, "0")} / {String(DETAILED_ACHIEVEMENTS.length).padStart(2, "0")}
              </span>
            </div>
          </div>

          {/* Thin progress bar in header */}
          <div className="w-full h-[2px] bg-[var(--line)] rounded-full overflow-hidden mt-6">
            <div
              className="h-full bg-[var(--ink)] transition-transform duration-100 ease-out origin-left"
              style={{
                width: "100%",
                transform: `scaleX(${Math.max(0.06, scrollProgress)})`,
              }}
            />
          </div>
        </div>

        {/* ── Horizontal Card Track ──────────────────────────────────── */}
        <div className="w-full pl-[var(--gutter)] my-auto overflow-visible">
          <div
            ref={trackRef}
            className="flex items-center gap-7 sm:gap-8 will-change-transform pr-24 py-6"
          >
            {DETAILED_ACHIEVEMENTS.map((item, idx) => (
              <div key={item.index} className="achievement-card shrink-0">
                <AchievementCard
                  item={item}
                  isCenter={centerIdx === idx}
                  reducedMotion={reducedMotion}
                />
              </div>
            ))}

            {/* Track Ending: "and counting →" */}
            <div className="shrink-0 w-72 sm:w-80 flex flex-col items-start justify-center pl-4 pr-12 select-none">
              <span className="text-4xl sm:text-5xl font-[family-name:var(--font-serif)] italic text-[var(--mute)] leading-tight">
                and counting <span className="font-sans not-italic text-[0.75em]">→</span>
              </span>
              <p className="text-[11px] font-[family-name:var(--font-mono)] text-[var(--faint)] uppercase tracking-[0.1em] mt-3">
                Verified honours from résumé
              </p>
            </div>
          </div>
        </div>

        {/* ── Sticky Bottom Bar ──────────────────────────────────────── */}
        <div className="content-w w-full flex items-center justify-between text-[11px] font-[family-name:var(--font-mono)] text-[var(--mute)] tracking-[0.06em]">
          <span>{DETAILED_ACHIEVEMENTS.length} RECOGNITIONS</span>
          <span className="hidden sm:inline">SCROLL TO EXPLORE →</span>
        </div>
      </div>
    </section>
  );
}
