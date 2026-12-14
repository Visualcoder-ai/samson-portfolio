import React from "react";

export interface LogoProps {
  name: string;
  size?: number;
  className?: string;
  glow?: boolean;
}

export interface BrandMeta {
  src: string;
  color: string;
}

// ─── BRAND map: official Devicon / VS Code Icons / Google Workspace SVGs ────
export const BRAND: Record<string, BrandMeta> = {
  Python: { src: "/logos/python.svg", color: "#3776AB" },
  JavaScript: { src: "/logos/javascript.svg", color: "#F0DB4F" },
  C: { src: "/logos/c.png", color: "#3949AB" },
  HTML: { src: "/logos/html5.svg", color: "#E44D26" },
  CSS: { src: "/logos/css3.svg", color: "#1572B6" },
  React: { src: "/logos/react.svg", color: "#61DAFB" },
  Git: { src: "/logos/git.svg", color: "#F34F29" },
  GitHub: { src: "/logos/github.svg", color: "#181616" },
  Linux: { src: "/logos/linux.svg", color: "#FCC624" },
  Excel: { src: "/logos/excel.svg", color: "#217346" },
  "Google Sheets": { src: "/logos/googlesheets.svg", color: "#34A853" },
  Jupyter: { src: "/logos/jupyter.svg", color: "#F37626" },
  LinkedIn: { src: "/logos/linkedin.svg", color: "#0076B2" },
};

export const BRAND_COLORS: Record<string, string> = Object.fromEntries(
  Object.entries(BRAND).map(([k, v]) => [k, v.color])
);

// ─── CONCEPT map: refined custom thin-line SVG icons ────────────────────────
export const CONCEPT: Record<string, (size: number) => React.ReactNode> = {
  "Web App Dev": (size) => (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.35"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="2.5" y="3.5" width="19" height="14" rx="2.5" />
      <line x1="2.5" y1="8" x2="21.5" y2="8" />
      <circle cx="5.5" cy="5.75" r="0.6" fill="currentColor" stroke="none" />
      <circle cx="8" cy="5.75" r="0.6" fill="currentColor" stroke="none" />
      <polyline points="9.5 11.2 7.5 13 9.5 14.8" />
      <polyline points="14.5 11.2 16.5 13 14.5 14.8" />
      <line x1="12.7" y1="10.5" x2="11.3" y2="15.5" />
      <line x1="8" y1="20.5" x2="16" y2="20.5" />
      <line x1="12" y1="17.5" x2="12" y2="20.5" />
    </svg>
  ),
  Statistics: (size) => (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.35"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <line x1="3" y1="20" x2="21" y2="20" />
      <rect x="5" y="12" width="3" height="8" rx="0.75" />
      <rect x="10.5" y="5" width="3" height="15" rx="0.75" />
      <rect x="16" y="9" width="3" height="11" rx="0.75" />
    </svg>
  ),
  Probability: (size) => (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.35"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M3 19C7 19 8.5 5 12 5C15.5 5 17 19 21 19" />
      <line x1="2.5" y1="19" x2="21.5" y2="19" />
      <line x1="12" y1="5" x2="12" y2="19" strokeDasharray="2 2" />
    </svg>
  ),
  Regression: (size) => (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.35"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <polyline points="3.5 3.5 3.5 20.5 20.5 20.5" />
      <line x1="5.5" y1="17.5" x2="19.5" y2="6" />
      <circle cx="7.5" cy="14" r="1.2" fill="currentColor" stroke="none" />
      <circle cx="11" cy="14.5" r="1.2" fill="currentColor" stroke="none" />
      <circle cx="13.5" cy="9.5" r="1.2" fill="currentColor" stroke="none" />
      <circle cx="17.5" cy="9" r="1.2" fill="currentColor" stroke="none" />
    </svg>
  ),
  "Hypothesis Testing": (size) => (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.35"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M9 3h6" />
      <path d="M10 3v6.2L4.8 18a2 2 0 0 0 1.7 3h11a2 2 0 0 0 1.7-3L14 9.2V3" />
      <path d="M7.5 15h9" />
      <circle cx="10.5" cy="17.5" r="0.7" fill="currentColor" stroke="none" />
      <circle cx="14" cy="18" r="0.7" fill="currentColor" stroke="none" />
    </svg>
  ),
  "First Principles": (size) => (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.35"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <polygon points="12 3 21 8.2 21 15.8 12 21 3 15.8 3 8.2 12 3" />
      <line x1="12" y1="21" x2="12" y2="12" />
      <line x1="12" y1="12" x2="21" y2="8.2" />
      <line x1="12" y1="12" x2="3" y2="8.2" />
    </svg>
  ),
  Sustainability: (size) => (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.35"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 21c4.5-1.5 8-6 8-11.5V5.5L12 3 4 5.5v4C4 15 7.5 19.5 12 21z" />
      <path d="M9 14c1.5-3 4.5-4.5 6.5-5.5-0.5 3-2 6-5.5 6.5" />
      <path d="M9 14l-1 2.5" />
    </svg>
  ),
  "Engineering Problem-Solving": (size) => (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.35"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="12" r="3" />
      <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.6.85 1 1.51 1H21a2 2 0 1 1 0 4h-.09c-.66 0-1.25.4-1.51 1z" />
    </svg>
  ),
  "Project Management": (size) => (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.35"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <line x1="3" y1="9" x2="21" y2="9" />
      <line x1="9" y1="9" x2="9" y2="20" />
      <line x1="15" y1="9" x2="15" y2="20" />
      <line x1="6" y1="13" x2="6" y2="16" />
      <line x1="12" y1="12" x2="12" y2="14" />
      <line x1="18" y1="14" x2="18" y2="17" />
    </svg>
  ),
  "Task Coordination": (size) => (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.35"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M9 11l3 3L21 5" />
      <path d="M20 12v6.5a2 2 0 0 1-2 2H5.5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2H15" />
    </svg>
  ),
  "Timeline Mgmt": (size) => (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.35"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="12" r="9" />
      <polyline points="12 7 12 12 15.5 14" />
    </svg>
  ),
  IoT: (size) => (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.35"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M5 12.55a11 11 0 0 1 14.08 0" />
      <path d="M1.42 9a16 16 0 0 1 21.16 0" />
      <path d="M8.53 16.11a6 6 0 0 1 6.95 0" />
      <circle cx="12" cy="19.5" r="1.5" fill="currentColor" stroke="none" />
    </svg>
  ),
  AI: (size) => (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.35"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 3l2.2 5.8L20 11l-5.8 2.2L12 19l-2.2-5.8L4 11l5.8-2.2L12 3z" />
      <circle cx="19" cy="5" r="1" fill="currentColor" stroke="none" />
      <circle cx="5" cy="18" r="1" fill="currentColor" stroke="none" />
    </svg>
  ),
  "Machine Learning": (size) => (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.35"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="5" cy="7" r="2.2" />
      <circle cx="5" cy="17" r="2.2" />
      <circle cx="12" cy="12" r="2.5" />
      <circle cx="19" cy="7" r="2.2" />
      <circle cx="19" cy="17" r="2.2" />
      <line x1="7" y1="8" x2="9.8" y2="10.8" />
      <line x1="7" y1="16" x2="9.8" y2="13.2" />
      <line x1="14.2" y1="10.8" x2="17" y2="8" />
      <line x1="14.2" y1="13.2" x2="17" y2="16" />
    </svg>
  ),
};

export function isBrand(name: string): boolean {
  return name in BRAND;
}

export function TechLogo({
  name,
  size = 24,
  className = "",
  glow = false,
}: LogoProps) {
  const brand = BRAND[name];
  const glowColor = brand ? brand.color : "#77756f";

  return (
    <div
      className={`inline-flex items-center justify-center relative shrink-0 select-none ${className}`}
      style={{ width: size, height: size }}
    >
      {glow && (
        <div
          aria-hidden="true"
          className="absolute inset-0 rounded-full pointer-events-none"
          style={{
            background: `radial-gradient(circle, ${glowColor} 0%, transparent 70%)`,
            opacity: brand ? 0.22 : 0.12,
            transform: "scale(1.55)",
            filter: "blur(18px)",
          }}
        />
      )}

      {brand ? (
        <img
          src={brand.src}
          alt={`${name} logo`}
          width={size}
          height={size}
          draggable={false}
          className="relative z-10 w-full h-full object-contain"
        />
      ) : CONCEPT[name] ? (
        <span className="relative z-10 text-[var(--ink)] flex items-center justify-center">
          {CONCEPT[name](Math.round(size * 0.72))}
        </span>
      ) : (
        <svg
          viewBox="0 0 24 24"
          width={Math.round(size * 0.72)}
          height={Math.round(size * 0.72)}
          fill="none"
          stroke="currentColor"
          strokeWidth="1.35"
          className="relative z-10 text-[var(--ink)]"
        >
          <circle cx="12" cy="12" r="9" />
          <path d="M12 3v18M3 12h18" opacity="0.5" />
        </svg>
      )}
    </div>
  );
}
