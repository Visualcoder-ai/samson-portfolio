"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { PROFILE, NAV } from "@/lib/data";
import { scrollToTarget } from "@/lib/scroll";
import { useActiveSection, useGlobalScrollProgress } from "@/lib/hooks";

export default function Navigation() {
  const active = useActiveSection([
    "hero",
    "about",
    "skills",
    "work",
    "certifications",
    "experience",
    "achievements",
    "contact",
  ]);
  const progress = useGlobalScrollProgress();

  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pillRef = useRef<HTMLDivElement>(null);
  const linkRefs = useRef<Map<string, HTMLButtonElement | null>>(new Map());
  const [indicator, setIndicator] = useState({ left: 0, width: 0, opacity: 0 });

  /* ── 1. Scroll listener (> 40px) ───────────────────────────────────────── */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* ── 2. Body scroll lock during mobile menu open ───────────────────────── */
  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  /* ── 3. Esc key closes mobile menu ─────────────────────────────────────── */
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  /* ── 4. Sliding active indicator pill position ─────────────────────────── */
  const updateIndicator = useCallback(() => {
    const href = `#${active}`;
    const btn = linkRefs.current.get(href);
    const pill = pillRef.current;

    if (btn && pill) {
      const pillRect = pill.getBoundingClientRect();
      const btnRect = btn.getBoundingClientRect();
      setIndicator({
        left: btnRect.left - pillRect.left,
        width: btnRect.width,
        opacity: 1,
      });
    } else {
      // In Hero or unlinked section -> hide indicator pill
      setIndicator((prev) => ({ ...prev, opacity: 0 }));
    }
  }, [active]);

  useEffect(() => {
    updateIndicator();
    window.addEventListener("resize", updateIndicator);
    return () => window.removeEventListener("resize", updateIndicator);
  }, [updateIndicator]);

  const handleLinkClick = (href: string) => {
    scrollToTarget(href);
    setMenuOpen(false);
  };

  return (
    <>
      {/* 2px ink scroll-progress bar along the very top */}
      <div
        className="scroll-progress"
        style={{ width: "100%", transform: `scaleX(${progress})` }}
        aria-hidden="true"
      />

      {/* ── Main Nav Bar ──────────────────────────────────────────────── */}
      <nav
        style={{
          padding: "16px var(--gutter)",
        }}
        className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between pointer-events-none"
      >
        {/* ── Left: Initials Mark + Full Name ───────────────────────── */}
        <div className="flex items-center gap-3 pointer-events-auto">
          {/* Round initials mark: outlined -> turns solid ink after scrolling 40px; spins 360° on hover */}
          <button
            onClick={() => scrollToTarget("#hero")}
            aria-label="Scroll to top"
            className="group relative w-10 h-10 rounded-full flex items-center justify-center font-[family-name:var(--font-display)] font-bold text-xs tracking-wider cursor-pointer transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] shrink-0"
            style={{
              backgroundColor: scrolled ? "var(--ink)" : "transparent",
              color: scrolled ? "var(--paper)" : "var(--ink)",
              border: scrolled
                ? "1.5px solid var(--ink)"
                : "1.5px solid var(--ink)",
            }}
          >
            <span className="inline-block transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:rotate-[360deg]">
              {PROFILE.initials}
            </span>
          </button>

          {/* Full name: fades out after scrolling 40px */}
          <span
            className="font-[family-name:var(--font-display)] font-semibold text-sm tracking-tight text-[var(--ink)] transition-all duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] whitespace-nowrap"
            style={{
              opacity: scrolled ? 0 : 1,
              transform: scrolled ? "translateX(-10px)" : "translateX(0)",
              pointerEvents: scrolled ? "none" : "auto",
            }}
          >
            {PROFILE.name}
          </span>
        </div>

        {/* ── Centre/Right: Frosted Glass Pill on Desktop ────────────── */}
        <div
          ref={pillRef}
          style={{
            padding: scrolled ? "4px" : "2px",
            backgroundColor: scrolled
              ? "rgba(255, 255, 255, 0.82)"
              : "transparent",
            backdropFilter: scrolled ? "blur(14px)" : "none",
            WebkitBackdropFilter: scrolled ? "blur(14px)" : "none",
            border: scrolled
              ? "1px solid var(--line)"
              : "1px solid transparent",
            boxShadow: scrolled ? "0 8px 30px rgba(0,0,0,0.06)" : "none",
          }}
          className="hidden md:flex items-center gap-1 relative rounded-full pointer-events-auto transition-all duration-400 ease-[cubic-bezier(0.16,1,0.3,1)]"
        >
          {/* Solid ink indicator pill sliding under active link */}
          <div
            style={{
              left: indicator.left,
              width: indicator.width,
              opacity: indicator.opacity,
              transition:
                "left 0.4s cubic-bezier(0.16, 1, 0.3, 1), width 0.4s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.3s ease",
            }}
            className="absolute top-1 bottom-1 rounded-full bg-[var(--ink)] pointer-events-none z-0"
          />

          {NAV.map((item) => {
            const isActive = `#${active}` === item.href;
            return (
              <button
                key={item.href}
                ref={(el) => {
                  linkRefs.current.set(item.href, el);
                }}
                onClick={() => handleLinkClick(item.href)}
                aria-current={isActive ? "page" : undefined}
                className="relative z-10 px-4 py-2 text-xs font-medium rounded-full cursor-pointer transition-colors duration-300 whitespace-nowrap outline-hidden focus-visible:ring-2 focus-visible:ring-[var(--ink)]"
                style={{
                  color: isActive ? "var(--paper)" : "var(--ink)",
                }}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        {/* ── Mobile: "Menu" Pill ────────────────────────────────────── */}
        <button
          onClick={() => setMenuOpen(true)}
          aria-label="Open navigation menu"
          className="md:hidden pointer-events-auto px-5 py-2 rounded-full bg-[var(--ink)] text-[var(--paper)] text-xs font-semibold cursor-pointer shadow-md hover:scale-105 transition-all duration-300"
        >
          Menu
        </button>
      </nav>

      {/* ── Mobile Full-Screen Paper Overlay with clip-path reveal ──── */}
      <div
        style={{
          clipPath: menuOpen
            ? "circle(160% at calc(100% - 40px) 32px)"
            : "circle(0% at calc(100% - 40px) 32px)",
          transition: "clip-path 0.55s cubic-bezier(0.16, 1, 0.3, 1)",
          backgroundColor: "var(--paper)",
          padding: "0 var(--gutter)",
        }}
        className={`fixed inset-0 z-60 flex flex-col justify-between py-12 ${
          menuOpen ? "pointer-events-auto" : "pointer-events-none"
        }`}
      >
        {/* Top Bar with Close Button */}
        <div className="flex items-center justify-between w-full">
          <div className="flex items-center gap-3">
            <span className="w-8 h-8 rounded-full bg-[var(--ink)] text-[var(--paper)] flex items-center justify-center text-xs font-bold font-[family-name:var(--font-display)]">
              {PROFILE.initials}
            </span>
            <span className="font-[family-name:var(--font-display)] font-bold text-sm text-[var(--ink)]">
              {PROFILE.name}
            </span>
          </div>

          <button
            onClick={() => setMenuOpen(false)}
            aria-label="Close menu"
            className="w-10 h-10 rounded-full border border-[var(--line)] bg-[var(--card)] flex items-center justify-center text-base text-[var(--ink)] cursor-pointer hover:bg-[var(--ink)] hover:text-[var(--paper)] transition-colors duration-300"
          >
            ✕
          </button>
        </div>

        {/* Big Numbered Links Staggering In */}
        <nav className="flex flex-col gap-6 my-auto">
          {NAV.map((item, i) => (
            <button
              key={item.href}
              onClick={() => handleLinkClick(item.href)}
              style={{
                opacity: menuOpen ? 1 : 0,
                transform: menuOpen ? "translateY(0)" : "translateY(24px)",
                transition:
                  "opacity 0.45s cubic-bezier(0.16, 1, 0.3, 1), transform 0.45s cubic-bezier(0.16, 1, 0.3, 1)",
                transitionDelay: menuOpen ? `${i * 65}ms` : "0ms",
              }}
              className="text-left font-[family-name:var(--font-display)] text-3xl sm:text-4xl font-bold tracking-tight text-[var(--ink)] flex items-baseline gap-4 hover:translate-x-2 transition-transform duration-300 cursor-pointer"
            >
              <span className="font-[family-name:var(--font-mono)] text-sm font-normal text-[var(--faint)]">
                0{i + 1}
              </span>
              <span>{item.label}</span>
            </button>
          ))}
        </nav>

        {/* Footer info in overlay */}
        <div className="text-xs font-[family-name:var(--font-mono)] text-[var(--mute)] flex justify-between items-center border-t border-[var(--line)] pt-4">
          <span>{PROFILE.location}</span>
          <span>{PROFILE.email}</span>
        </div>
      </div>
    </>
  );
}
