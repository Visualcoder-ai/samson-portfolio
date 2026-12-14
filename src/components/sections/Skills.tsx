"use client";

import { useState, useRef, useEffect } from "react";
import { ALL_SKILLS, SKILL_FAMILIES, Skill, PROJECTS } from "@/lib/data";
import { TechLogo, isBrand } from "@/components/ui/TechLogo";

export default function Skills() {
  const [activeFamily, setActiveFamily] = useState<string | null>(null);
  const [selectedSkill, setSelectedSkill] = useState<Skill>(ALL_SKILLS[0]);
  const [gridInView, setGridInView] = useState(false);
  const gridRef = useRef<HTMLDivElement>(null);

  // Diagonal wave reveal observer (animates once)
  useEffect(() => {
    const el = gridRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setGridInView(true);
          obs.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const matchingProjects = PROJECTS.filter((p) =>
    p.tech.some(
      (t) =>
        t.toLowerCase() === selectedSkill.name.toLowerCase() ||
        selectedSkill.name.toLowerCase().includes(t.toLowerCase()) ||
        t.toLowerCase().includes(selectedSkill.name.toLowerCase())
    )
  );

  return (
    <section id="skills" className="section-py content-w">
      <div className="section-tag rv" style={{ "--i": 0 } as React.CSSProperties}>
        02 — Skills
      </div>
      <h2
        className="section-heading rv"
        style={{ "--i": 1 } as React.CSSProperties}
      >
        The periodic table of my <span className="italic-accent">stack.</span>
      </h2>

      {/* Family Filter Chips */}
      <div
        className="flex items-center gap-2 overflow-x-auto pb-4 mb-8 no-scrollbar rv"
        style={{ "--i": 2 } as React.CSSProperties}
      >
        <button
          onClick={() => setActiveFamily(null)}
          className={`px-4 py-2 rounded-full text-xs font-medium transition-all duration-300 whitespace-nowrap cursor-pointer ${activeFamily === null
            ? "bg-[var(--ink)] text-[var(--paper)] shadow-xs"
            : "bg-[var(--card)]/70 border border-[var(--line)] hover:border-[var(--ink)] text-[var(--ink)]"
            }`}
        >
          All ({ALL_SKILLS.length})
        </button>
        {SKILL_FAMILIES.map((family) => {
          const count = ALL_SKILLS.filter((s) => s.family === family).length;
          const active = activeFamily === family;
          return (
            <button
              key={family}
              onClick={() => setActiveFamily(active ? null : family)}
              className={`px-4 py-2 rounded-full text-xs font-medium transition-all duration-300 whitespace-nowrap cursor-pointer ${active
                ? "bg-[var(--ink)] text-[var(--paper)] shadow-xs"
                : "bg-[var(--card)]/70 border border-[var(--line)] hover:border-[var(--ink)] text-[var(--ink)]"
                }`}
            >
              {family} ({count})
            </button>
          );
        })}
      </div>

      {/* Grid (8 cols desktop / 4 cols mobile) + Sticky 320px Inspector Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_320px] gap-8 items-start">
        <div
          ref={gridRef}
          className="grid grid-cols-4 sm:grid-cols-6 lg:grid-cols-8 gap-2.5"
        >
          {ALL_SKILLS.map((skill, index) => {
            const isMatch =
              activeFamily === null || skill.family === activeFamily;
            const isSelected = selectedSkill.name === skill.name;
            const row = Math.floor(index / 8);
            const col = index % 8;
            const waveDelay = (row + col) * 40;

            return (
              <button
                key={skill.name}
                onClick={() => setSelectedSkill(skill)}
                onMouseEnter={() => setSelectedSkill(skill)}
                onFocus={() => setSelectedSkill(skill)}
                tabIndex={0}
                aria-label={`${skill.name}, atomic number ${skill.number}, family ${skill.family}`}
                style={{
                  transitionDelay: gridInView ? `${waveDelay}ms` : "0ms",
                }}
                className={`skill-tile aspect-square p-2.5 rounded-2xl flex flex-col justify-between text-left relative cursor-pointer outline-hidden focus-visible:ring-2 focus-visible:ring-[var(--ink)] ${gridInView ? "tile-in" : "tile-wait"
                  } ${isSelected
                    ? "tile-selected z-10"
                    : isMatch
                      ? "tile-match"
                      : "tile-dim"
                  }`}
              >
                <div className="flex items-center justify-between w-full">
                  <span className="skill-num font-[family-name:var(--font-mono)] text-[9.5px] text-[var(--faint)] transition-colors duration-200">
                    {skill.number.toString().padStart(2, "0")}
                  </span>
                  {isBrand(skill.name) && (
                    <span
                      className="skill-dot w-1.5 h-1.5 rounded-full bg-[var(--ink)]/35 transition-colors duration-200"
                      aria-hidden="true"
                    />
                  )}
                </div>

                <div className="skill-symbol font-[family-name:var(--font-display)] text-xl sm:text-[1.45rem] font-bold tracking-[-0.04em] text-[var(--ink)] leading-none transition-colors duration-200">
                  {skill.symbol}
                </div>

                <div className="skill-name text-[10px] text-[var(--mute)] font-medium truncate w-full leading-tight transition-colors duration-200">
                  {skill.name}
                </div>
              </button>
            );
          })}
        </div>

        {/* Sticky 320px Inspector Panel */}
        <aside className="card w-full lg:w-[320px] lg:sticky lg:top-24 p-7">
          <div className="flex flex-col items-center text-center">
            {/* 150px Real Official Brand Logo / Concept Icon with Pop Animation */}
            <div className="relative w-[176px] h-[176px] flex items-center justify-center my-2">
              <TechLogo
                key={selectedSkill.name}
                name={selectedSkill.name}
                size={150}
                glow={true}
                className="skill-logo-pop"
              />
            </div>

            <div className="w-full border-t border-[var(--line)] pt-5 mt-3">
              <div className="flex items-center justify-between text-xs mb-2">
                <span className="font-[family-name:var(--font-mono)] text-[10.5px] text-[var(--faint)] tracking-wider">
                  NO. {selectedSkill.number.toString().padStart(2, "0")}
                </span>
                <span className="font-[family-name:var(--font-mono)] px-2.5 py-0.5 rounded-full bg-[var(--soft)] text-[var(--ink-2)] text-[11px] font-medium">
                  {selectedSkill.symbol}
                </span>
              </div>

              <h3 className="font-[family-name:var(--font-display)] text-2xl font-bold tracking-[-0.03em] text-[var(--ink)]">
                {selectedSkill.name}
              </h3>
              <div className="font-[family-name:var(--font-mono)] text-[11px] text-[var(--mute)] uppercase tracking-[0.08em] mt-1">
                {selectedSkill.family}
              </div>
            </div>

            {/* Linked Projects */}
            <div className="w-full mt-5 text-left border-t border-[var(--line)] pt-4">
              <span className="text-[10px] font-[family-name:var(--font-mono)] uppercase text-[var(--faint)] tracking-[0.12em] block mb-2.5">
                Used in projects
              </span>
              {matchingProjects.length === 0 ? (
                <p className="text-xs text-[var(--mute)] leading-relaxed">
                  Core technical proficiency listed in résumé and applied across coursework &amp; STEM leadership.
                </p>
              ) : (
                <div className="flex flex-col gap-2">
                  {matchingProjects.map((p) => (
                    <div
                      key={p.id}
                      className="p-3 rounded-xl bg-[var(--paper)] border border-[var(--line)] text-xs flex items-center justify-between gap-2"
                    >
                      <div className="min-w-0">
                        <div className="font-semibold text-[var(--ink)] truncate">
                          {p.title}
                        </div>
                        <div className="text-[10.5px] text-[var(--mute)] truncate">
                          {p.kicker}
                        </div>
                      </div>
                      <span className="font-[family-name:var(--font-mono)] text-[10px] text-[var(--faint)] shrink-0">
                        {p.index}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </aside>
      </div>

      <style>{`
        .skill-tile {
          background: var(--card);
          box-shadow: inset 0 0 0 1px var(--line);
          transition: opacity 0.45s var(--ease), transform 0.3s var(--ease),
            box-shadow 0.25s var(--ease), background-color 0.25s var(--ease),
            color 0.25s var(--ease);
        }
        .skill-tile.tile-wait {
          opacity: 0;
          transform: translateY(14px) scale(0.95);
        }
        .skill-tile.tile-in.tile-match {
          opacity: 1;
          transform: translateY(0) scale(1);
        }
        .skill-tile.tile-in.tile-selected {
          opacity: 1;
          transform: translateY(-2px) scale(1.03);
          box-shadow: inset 0 0 0 1.5px var(--ink), 0 14px 30px -10px rgba(13,13,13,0.14);
        }
        .skill-tile.tile-in:not(.tile-dim):hover,
        .skill-tile.tile-in:not(.tile-dim):focus-visible {
          transition-delay: 0ms !important;
          background-color: #051b5aff;
          transform: translateY(-3px) scale(1.04);
          box-shadow: inset 0 0 0 1px #081641ff, 0 14px 30px -8px rgba(5, 16, 49, 0.48);
          z-index: 20;
        }
        .skill-tile.tile-in:not(.tile-dim):hover .skill-num,
        .skill-tile.tile-in:not(.tile-dim):hover .skill-symbol,
        .skill-tile.tile-in:not(.tile-dim):hover .skill-name,
        .skill-tile.tile-in:not(.tile-dim):focus-visible .skill-num,
        .skill-tile.tile-in:not(.tile-dim):focus-visible .skill-symbol,
        .skill-tile.tile-in:not(.tile-dim):focus-visible .skill-name {
          color: #ffffff;
        }
        .skill-tile.tile-in:not(.tile-dim):hover .skill-dot,
        .skill-tile.tile-in:not(.tile-dim):focus-visible .skill-dot {
          background-color: rgba(255, 255, 255, 0.9);
        }
        .skill-tile.tile-in.tile-dim {
          opacity: 0.22;
          transform: scale(0.95);
          pointer-events: none;
        }
        .skill-logo-pop {
          animation: skillPop 0.42s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        @keyframes skillPop {
          0% {
            opacity: 0;
            transform: scale(0.76) translateY(8px);
          }
          100% {
            opacity: 1;
            transform: scale(1) translateY(0);
          }
        }
      `}</style>
    </section>
  );
}
