"use client";

import { useState } from "react";
import { PROJECTS } from "@/lib/data";
import { TechLogo } from "@/components/ui/TechLogo";

function IllustrativeUI({ projectId }: { projectId: string }) {
  if (projectId === "waste-intelligence") {
    return (
      <div className="w-full max-w-[340px] flex flex-col gap-3.5">
        {/* Top bar */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[var(--ink)] animate-pulse" />
            <span className="font-[family-name:var(--font-mono)] text-[10px] font-medium uppercase tracking-wider text-[var(--ink)]">
              IoT Bin Telemetry
            </span>
          </div>
          <span className="font-[family-name:var(--font-mono)] text-[9.5px] px-2 py-0.5 rounded-full bg-[var(--card)] border border-[var(--line)] text-[var(--mute)]">
            SDG 9 · SDG 11
          </span>
        </div>

        {/* Main Capacity Monitor Card */}
        <div className="p-4 rounded-2xl bg-[var(--card)] border border-[var(--line)] space-y-3">
          <div className="flex items-center justify-between text-[11px]">
            <span className="font-medium text-[var(--ink)]">Fill-Level Sensor Feed</span>
            <span className="font-[family-name:var(--font-mono)] text-[10px] text-[var(--mute)]">REAL-TIME</span>
          </div>

          {[
            { zone: "Node A — Civic Plaza", fill: "68%" },
            { zone: "Node B — Campus Hub", fill: "42%" },
            { zone: "Node C — Transit Bay", fill: "84%" },
          ].map((node) => (
            <div key={node.zone} className="space-y-1">
              <div className="flex justify-between font-[family-name:var(--font-mono)] text-[9.5px] text-[var(--mute)]">
                <span>{node.zone}</span>
                <span>{node.fill}</span>
              </div>
              <div className="h-2 rounded-full bg-[var(--paper)] overflow-hidden">
                <div
                  className="h-full rounded-full bg-[var(--ink)]"
                  style={{ width: node.fill, opacity: node.fill === "84%" ? 0.92 : 0.48 }}
                />
              </div>
            </div>
          ))}
        </div>

        {/* AI Dispatch Footer Row */}
        <div className="grid grid-cols-3 gap-2">
          {["Ultrasonic", "AI Routing", "Alerts"].map((chip, i) => (
            <div
              key={chip}
              className={`p-2.5 rounded-xl border text-center font-[family-name:var(--font-mono)] text-[9.5px] ${
                i === 1
                  ? "bg-[var(--ink)] text-[var(--paper)] border-[var(--ink)]"
                  : "bg-[var(--card)] text-[var(--ink-2)] border-[var(--line)]"
              }`}
            >
              {chip}
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (projectId === "health-advocate") {
    return (
      <div className="w-full max-w-[340px] flex flex-col gap-3">
        <div className="p-4 rounded-2xl bg-[var(--card)] border border-[var(--line)] space-y-3">
          <div className="flex items-center justify-between border-b border-[var(--line)] pb-2.5">
            <div className="flex items-center gap-2">
              <span className="w-5 h-5 rounded-md bg-[var(--ink)] text-[var(--paper)] flex items-center justify-center font-[family-name:var(--font-mono)] text-[10px] font-bold">
                H
              </span>
              <span className="text-xs font-semibold text-[var(--ink)]">HealthAdvocate</span>
            </div>
            <span className="font-[family-name:var(--font-mono)] text-[9.5px] text-[var(--mute)]">
              PYTHON · JUPYTER
            </span>
          </div>

          {/* Patient advocacy interaction schematic */}
          <div className="space-y-2.5 text-[11px]">
            <div className="p-3 rounded-xl bg-[var(--paper)] text-[var(--ink-2)] border border-[var(--line)]/60">
              <span className="font-[family-name:var(--font-mono)] text-[9px] uppercase text-[var(--mute)] block mb-1">
                Patient Query
              </span>
              Guided symptom context &amp; care navigation checklist
            </div>

            <div className="p-3 rounded-xl bg-[var(--ink)] text-[var(--paper)] ml-5">
              <span className="font-[family-name:var(--font-mono)] text-[9px] uppercase text-white/55 block mb-1">
                AI Advocacy Engine
              </span>
              Structured care summary &amp; actionable follow-up points prepared.
            </div>
          </div>

          <div className="flex items-center gap-2 pt-1">
            <div className="h-1.5 flex-1 rounded-full bg-[var(--soft)] overflow-hidden">
              <div className="h-full w-3/4 bg-[var(--ink)]/50 rounded-full" />
            </div>
            <span className="font-[family-name:var(--font-mono)] text-[9px] text-[var(--mute)]">
              PROTOTYPE
            </span>
          </div>
        </div>
      </div>
    );
  }

  // brain-cancer-deepfocus
  return (
    <div className="w-full max-w-[340px] flex flex-col items-center gap-4">
      <div className="w-full p-5 rounded-2xl bg-[var(--card)] border border-[var(--line)] flex flex-col items-center">
        <div className="w-full flex items-center justify-between mb-4">
          <span className="font-[family-name:var(--font-mono)] text-[9.5px] uppercase tracking-wider text-[var(--mute)]">
            DeepFocus ML Scan
          </span>
          <span className="font-[family-name:var(--font-mono)] text-[9.5px] px-2 py-0.5 rounded-full bg-[var(--paper)] text-[var(--ink)] border border-[var(--line)]">
            YSK 2024
          </span>
        </div>

        {/* Concentric Grayscale Radiology Reticle */}
        <div className="relative w-36 h-36 rounded-full border border-dashed border-[var(--ink)]/30 flex items-center justify-center bg-[var(--paper)]/60">
          <div className="w-24 h-24 rounded-full border border-[var(--ink)]/50 flex items-center justify-center">
            <div className="w-12 h-12 rounded-full border border-[var(--ink)] flex items-center justify-center">
              <div className="w-3 h-3 rounded-full bg-[var(--ink)] animate-pulse" />
            </div>
          </div>
          {/* Crosshairs */}
          <div className="absolute inset-x-3 top-1/2 h-[1px] bg-[var(--ink)]/15" />
          <div className="absolute inset-y-3 left-1/2 w-[1px] bg-[var(--ink)]/15" />
        </div>

        <div className="w-full mt-4 pt-3 border-t border-[var(--line)] flex items-center justify-between text-[10px] font-[family-name:var(--font-mono)] text-[var(--mute)]">
          <span>ROI ISOLATION</span>
          <span className="text-[var(--ink)] font-medium">RADIOLOGY ASSIST</span>
        </div>
      </div>
    </div>
  );
}

export default function Work() {
  const [activeIdx, setActiveIdx] = useState(0);

  return (
    <section id="work" className="section-py">
      <div className="content-w mb-10">
        <div className="section-tag rv" style={{ "--i": 0 } as React.CSSProperties}>
          03 — Selected work
        </div>
        <h2
          className="section-heading rv"
          style={{ "--i": 1 } as React.CSSProperties}
        >
          Things I&apos;ve <span className="italic-accent">built.</span>
        </h2>
      </div>

      <div className="content-w">
        {/* ── Desktop: Horizontal Expanding Accordion Gallery ──────────── */}
        <div className="hidden md:flex gap-3 h-[min(78svh,600px)] w-full">
          {PROJECTS.map((project, idx) => {
            const isActive = activeIdx === idx;

            return (
              <div
                key={project.id}
                onClick={() => setActiveIdx(idx)}
                onMouseEnter={() => setActiveIdx(idx)}
                tabIndex={0}
                role="button"
                aria-expanded={isActive}
                onFocus={() => setActiveIdx(idx)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setActiveIdx(idx);
                  }
                }}
                style={{
                  flex: isActive ? 8 : 1,
                  transition: "flex 0.65s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.45s cubic-bezier(0.16, 1, 0.3, 1)",
                }}
                className={`relative bg-[var(--card)] rounded-[28px] overflow-hidden cursor-pointer flex flex-col justify-between outline-hidden focus-visible:ring-2 focus-visible:ring-[var(--ink)] ${
                  isActive
                    ? "shadow-[inset_0_0_0_1px_var(--line),0_26px_54px_-14px_rgba(13,13,13,0.1)]"
                    : "shadow-[inset_0_0_0_1px_var(--line)] hover:bg-[var(--card)]/90"
                }`}
              >
                {/* ── Collapsed Slim Spine ─────────────────────────────── */}
                {!isActive && (
                  <div className="h-full w-full py-8 flex flex-col items-center justify-between select-none group">
                    <span className="font-[family-name:var(--font-mono)] text-xs text-[var(--faint)] font-medium">
                      {project.index}
                    </span>
                    <div
                      style={{ writingMode: "vertical-rl" }}
                      className="font-[family-name:var(--font-display)] text-sm font-semibold tracking-[-0.01em] text-[var(--ink)] rotate-180 truncate max-h-[360px]"
                    >
                      {project.title}
                    </div>
                    <div className="w-9 h-9 rounded-full border border-[var(--line)] flex items-center justify-center text-base font-mono text-[var(--mute)] transition-all duration-300 group-hover:rotate-45 group-hover:bg-[var(--ink)] group-hover:text-[var(--paper)] group-hover:border-[var(--ink)]">
                      +
                    </div>
                  </div>
                )}

                {/* ── Expanded Full Panel ──────────────────────────────── */}
                {isActive && (
                  <div className="p-8 lg:p-11 h-full flex flex-col lg:flex-row gap-8 lg:gap-10 justify-between overflow-y-auto">
                    {/* Left side: number + kicker, title, description, 2-col features, tech chips */}
                    <div className="flex-1 flex flex-col justify-between min-w-0">
                      <div>
                        <div className="flex items-center gap-3 mb-3">
                          <span className="font-[family-name:var(--font-mono)] text-xs font-semibold text-[var(--faint)]">
                            {project.index}
                          </span>
                          <span className="w-4 h-[1px] bg-[var(--line)]" />
                          <span className="font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-[0.08em] text-[var(--mute)]">
                            {project.kicker}
                          </span>
                        </div>

                        <h3 className="font-[family-name:var(--font-display)] text-2xl lg:text-[2.1rem] font-bold tracking-[-0.035em] leading-[1.08] text-[var(--ink)] mb-4">
                          {project.title}
                        </h3>

                        <p className="text-[14.5px] text-[var(--ink-2)] leading-[1.68] mb-7">
                          {project.description}
                        </p>

                        <div className="mb-6">
                          <div className="text-[10.5px] font-[family-name:var(--font-mono)] uppercase text-[var(--faint)] tracking-[0.12em] mb-3">
                            Key features
                          </div>
                          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-2.5 text-[13px] text-[var(--ink-2)]">
                            {project.features.map((feat, fIdx) => (
                              <li key={fIdx} className="flex items-start gap-2.5">
                                <span className="w-1.5 h-1.5 rounded-full bg-[var(--ink)] mt-1.5 shrink-0" />
                                <span>{feat}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      {/* Tech Chips with Tiny Logos */}
                      <div className="flex flex-wrap items-center gap-2 pt-5 border-t border-[var(--line)]">
                        {project.tech.map((t) => (
                          <span
                            key={t}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[var(--paper)] border border-[var(--line)] text-xs font-medium text-[var(--ink)]"
                          >
                            <TechLogo name={t} size={14} />
                            <span>{t}</span>
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Right side: Grayscale Illustrative Mini-UI with Clip-Path Wipe */}
                    <div className="flex-1 min-h-[260px] lg:min-h-full rounded-2xl bg-[var(--paper)] border border-[var(--line)] p-6 flex flex-col justify-between relative overflow-hidden">
                      <div className="flex items-center justify-between border-b border-[var(--line)] pb-3">
                        <div className="flex gap-1.5" aria-hidden="true">
                          <div className="w-2.5 h-2.5 rounded-full bg-[var(--faint)]/45" />
                          <div className="w-2.5 h-2.5 rounded-full bg-[var(--faint)]/45" />
                          <div className="w-2.5 h-2.5 rounded-full bg-[var(--faint)]/45" />
                        </div>
                        <span className="text-[10px] font-[family-name:var(--font-mono)] text-[var(--mute)] uppercase tracking-wider">
                          {project.id}
                        </span>
                      </div>

                      <div
                        key={project.id}
                        className="my-auto py-4 flex items-center justify-center work-clip-wipe"
                      >
                        <IllustrativeUI projectId={project.id} />
                      </div>

                      <div className="text-center text-[11px] font-[family-name:var(--font-serif)] italic text-[var(--mute)]">
                        Illustrative UI
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* ── Mobile: Vertical Accordion ───────────────────────────────── */}
        <div className="flex md:hidden flex-col gap-3.5">
          {PROJECTS.map((project, idx) => {
            const isActive = activeIdx === idx;

            return (
              <div
                key={project.id}
                className="card overflow-hidden"
              >
                <button
                  onClick={() => setActiveIdx(isActive ? -1 : idx)}
                  aria-expanded={isActive}
                  className="w-full p-5 text-left flex items-center justify-between gap-3 cursor-pointer"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="font-[family-name:var(--font-mono)] text-xs font-medium text-[var(--faint)]">
                      {project.index}
                    </span>
                    <span className="font-bold text-[15px] text-[var(--ink)] truncate">
                      {project.title}
                    </span>
                  </div>
                  <span className="w-7 h-7 rounded-full border border-[var(--line)] flex items-center justify-center text-sm font-mono text-[var(--mute)] shrink-0">
                    {isActive ? "−" : "+"}
                  </span>
                </button>

                {isActive && (
                  <div className="px-5 pb-6 pt-3 border-t border-[var(--line)] space-y-4">
                    <div className="font-[family-name:var(--font-mono)] text-[10.5px] uppercase tracking-wider text-[var(--mute)]">
                      {project.kicker}
                    </div>
                    <p className="text-xs text-[var(--ink-2)] leading-relaxed">
                      {project.description}
                    </p>

                    <ul className="space-y-1.5 text-xs text-[var(--ink-2)]">
                      {project.features.map((feat, fIdx) => (
                        <li key={fIdx} className="flex items-start gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-[var(--ink)] mt-1.5 shrink-0" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Illustrative UI on mobile too */}
                    <div className="rounded-xl bg-[var(--paper)] border border-[var(--line)] p-4 flex flex-col items-center gap-3">
                      <IllustrativeUI projectId={project.id} />
                      <span className="text-[10.5px] font-[family-name:var(--font-serif)] italic text-[var(--mute)]">
                        Illustrative UI
                      </span>
                    </div>

                    <div className="flex flex-wrap gap-1.5 pt-2 border-t border-[var(--line)]">
                      {project.tech.map((t) => (
                        <span
                          key={t}
                          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[var(--paper)] border border-[var(--line)] text-[11px] font-medium text-[var(--ink)]"
                        >
                          <TechLogo name={t} size={12} />
                          <span>{t}</span>
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      <style>{`
        .work-clip-wipe {
          animation: workClipWipe 0.72s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        @keyframes workClipWipe {
          0% {
            clip-path: inset(0 100% 0 0);
            opacity: 0.4;
          }
          100% {
            clip-path: inset(0 0 0 0);
            opacity: 1;
          }
        }
      `}</style>
    </section>
  );
}
