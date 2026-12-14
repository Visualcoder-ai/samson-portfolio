# Samson Baraka — Personal Portfolio Website

A clean, quiet, Awwwards-inspired production-ready personal portfolio website built with **Next.js 15 (App Router)**, **React 19**, **TypeScript**, **Tailwind CSS v4**, and **Lenis** smooth scrolling.

All typography, biographical details, dates, credentials, and achievements are drawn strictly and verbatim from **Samson Baraka's verified résumé** (`resume.pdf`).

---

## 1. Quick Start

### Prerequisites
- Node.js 18+ (tested on Node v20/v22/v26)
- npm or pnpm
- Google Chrome (optional, for running Puppeteer audits)

### Run Commands
```bash
# 1. Navigate to the portfolio project
cd samson-portfolio

# 2. Install dependencies
npm install

# 3. Start local development server
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000) to view the live portfolio.

### Production Build & Launch
```bash
# Compile Tailwind CSS and build static production bundle
npm run build

# Start production server
npm run start
```

---

## 2. Page Architecture & Sections

The site reads as one continuous, calm surface following the exact specification order:

| Section Index | Section | Component File | Key Features & Animations |
| --- | --- | --- | --- |
| **00** | **Navigation** | `src/components/Navigation.tsx` | 360° hover-spinning initials mark; name fades out after 40px scroll; frosted glass pill (`backdrop-filter: blur(14px)`); sliding solid ink indicator tracked by IntersectionObserver; top 2px progress bar; mobile full-screen clip-path overlay. |
| **00** | **Hero** | `src/components/hero/Hero.tsx` | Large centered video (`mix-blend-mode: multiply` on `#f4f2ee`); giant outlined ghost word `SAMSON`; sound toggle button with soft ping ring; unmutes on first gesture; auto-pauses when < 35% visible. |
| **01** | **About** | `src/components/sections/About.tsx` | 3-column equal-height layout; realistic hanging lanyard ID card with damped pendulum swing physics + subtle idle sway; 3D card flip on hover/tap/keyboard; verified developer ID front and credentials back. |
| **02** | **Skills** | `src/components/sections/Skills.tsx` | "Periodic Table of My Stack" (8 cols desktop, 4 cols mobile); diagonal wave entrance `(row + col) * 40ms`; family filter chips; 320px sticky Inspector panel with 150px pop-in TechLogo, soft glow, and linked project applications. |
| **03** | **Work** | `src/components/sections/Work.tsx` | Horizontal accordion gallery (`flex: 8` active, `flex: 1` collapsed spines with rotating `+` icon); tech chips; illustrative mini-UIs in pure CSS/JSX with clip-path wipe reveal; mobile vertical accordion. |
| **04** | **Certifications** | `src/components/sections/Certifications.tsx` | Sticky header with verified credential count; white band with hairline borders; left-to-right ink-flood hover/focus transition (`scaleX 0 -> 1`) with sliding `↗` arrow. |
| **05** | **Experience** | `src/components/sections/Experience.tsx` | Unified chronological path combining academic milestones and leadership roles; dynamically drawing SVG/div spine that lights up stops as the user scrolls; ends with "Next — Your team?". |
| **06** | **Achievements** | `src/components/sections/Achievements.tsx` | Pinned horizontal gallery (`position: sticky; height: 100svh`); 72px brand logo tile with glow; count-up numeric animation via `easeOutQuart` over 1.4s; 12px center card lift with soft shadow; ends with "and counting →". |
| **07** | **Contact & Footer** | `src/components/sections/Contact.tsx` | Kinetic letter-hop heading with bouncing `translateY` on cursor hover; underlined email with 1-click Copy chip (`aria-live`); telephone link; spinning circular "say hello" badge; clean footer metadata. |

---

## 3. Design System & Typography

The palette is strictly white, black, and warm grays, with official colors permitted only on brand tech stack logos:

```css
--paper: #f4f2ee;   /* Page background (warm off-white) */
--card: #ffffff;    /* Card background */
--ink: #0d0d0d;     /* Primary text, buttons, active states */
--ink-2: #3a3a3a;   /* Body text */
--mute: #77756f;    /* Secondary text, italic accent words */
--faint: #a9a6a0;   /* Borders, numbering, subtle watermarks */
--line: rgba(13, 13, 13, 0.1); /* Hairline borders */
--soft: #e9e6e0;    /* Muted pill backgrounds */
--ease: cubic-bezier(0.16, 1, 0.3, 1); /* Universal transition curve */
--gutter: clamp(18px, 4vw, 64px);
--max-w: 1320px;
```

### Self-Hosted Local Fonts (`src/fonts/`)
Loaded via `next/font/local` in `src/app/layout.tsx` without runtime CDNs or external requests:
1. **Google Sans (Variable, Normal & Italic)**: Primary display and body font (`font-weight: 400..700`).
2. **Instrument Serif (Regular & Italic)**: One italic accent word per heading in `--mute`.
3. **JetBrains Mono (Variable)**: Indices, tags, timestamps, and numbers (`font-weight: 100..800`).

---

## 4. Single Source of Truth

All copy is strictly centralized in:
```
src/lib/data.ts
```
Contains typed structures: `PROFILE`, `NAV`, `SKILL_GROUPS`, `PROJECTS`, `EXPERIENCE`, `CERTIFICATIONS`, `ACHIEVEMENTS`, and `QUICK_FACTS`.

Per Rule §0.1, **no data is fabricated**:
- Every title, organization, date range, score, and credential corresponds to `resume.pdf`.
- Non-existent links (e.g. GitHub profile or unlinked repositories) are omitted cleanly rather than invented.
- The original résumé is placed in `public/Samson_Baraka_Resume.pdf` and directly downloadable from the "Résumé ↓" buttons.

---

## 5. Hero Video Pipeline (`scripts/build-hero-assets.py`)

A Python pipeline combining `imageio_ffmpeg` and `numpy` converts the raw self-introduction video into an optimized looping hero asset:

```bash
python scripts/build-hero-assets.py --input ../Man_introduces_himself_7cfb4800.mp4 --out-dir public/hero
```

**Pipeline Steps:**
1. **Centered Crop**: Subject centered head-to-toe and scaled to 768px wide.
2. **Background Whitening**: Applies `colorlevels=rimax=0.89:gimax=0.89:bimax=0.89` mapping off-white studio backdrops to pure white (`#ffffff`).
3. **Seamless Loop**: 0.5s picture cross-fade and sample-accurate audio cross-fade in `numpy` so the voice and video loop continuously without clicks or jumps.
4. **Dual Encodings**: Exports `public/hero/hero.webm` (VP9/Opus) and `public/hero/hero.mp4` (H.264/AAC) with `+faststart`.
5. **Portrait & Social Media**: Generates `public/portrait-bust.webp` (480×600) and `public/og.jpg` (1200×630).

---

## 6. Logo Licences & Credits (`public/logos/`)

All brand SVG icons in `public/logos/` are official vector marks:
- **Devicon**: MIT License (`python.svg`, `javascript.svg`, `html5.svg`, `css3.svg`, `react.svg`, `git.svg`, `github.svg`, `linux.svg`, `jupyter.svg`, `linkedin.svg` — full MIT license in `public/logos/LICENSE-devicon.txt`).
- **VS Code Icons**: MIT License (`c.svg`, `excel.svg`).
- **Google Workspace Brand Assets**: Official Google Sheets logo (`googlesheets.svg`).
- Full details available in `public/logos/LICENSE.md`.

---

## 7. Quality & Verification Checks

Run the automated Puppeteer audit script:
```bash
node scripts/test-and-screenshot.mjs
```
- **Desktop (1440×900) Zero-Overflow**: `PASS` (`scrollWidth === innerWidth === 1440`).
- **Mobile (390×844) Zero-Overflow**: `PASS` (`scrollWidth === innerWidth === 390`).
- **Console Runtime Errors**: `NONE (PASS)`.
- **Pre-rendered Static Output**: All routes prerender statically with 0 TypeScript/lint warnings.
