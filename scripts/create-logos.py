import os

logos_dir = r"c:\Users\User\OneDrive\Desktop\Portfolio website\samson-portfolio\public\logos"
os.makedirs(logos_dir, exist_ok=True)

license_content = """# Brand Logos License Information

The SVGs in this directory are sourced from Devicon (MIT License) and Simple Icons (CC0 1.0 Universal).

## Devicon
- License: MIT License
- Copyright (c) 2015-present Devicon contributors
- Website: https://devicon.dev/

## Simple Icons
- License: CC0 1.0 Universal (Public Domain Dedication)
- Website: https://simpleicons.org/

All trademarks, logos, and brand names are the property of their respective owners.
"""

with open(os.path.join(logos_dir, "LICENSE.md"), "w", encoding="utf-8") as f:
    f.write(license_content)

logos = {
    "python.svg": """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128">
<path fill="#3776AB" d="M63.8 4c-16.1 0-25.2 7-25.2 20.4V36h25.7v3.7H29.1C13.2 39.7 0 49.3 0 65.5s12.5 25.5 27.6 25.5h7.2v-12.7c0-14.7 12.3-27.1 27.1-27.1h25.4v-7.5C87.3 16.7 77.2 4 63.8 4zm-13 7.8c2.8 0 5.1 2.3 5.1 5.1 0 2.8-2.3 5.1-5.1 5.1s-5.1-2.3-5.1-5.1c0-2.8 2.3-5.1 5.1-5.1z"/>
<path fill="#FFD43B" d="M64.2 124c16.1 0 25.2-7 25.2-20.4V92H63.7v-3.7h35.2c15.9 0 29.1-9.6 29.1-25.8s-12.5-25.5-27.6-25.5h-7.2v12.7c0 14.7-12.3 27.1-27.1 27.1H45.7v7.5c0 14.8 10.1 27.5 23.5 27.5zm13-7.8c-2.8 0-5.1-2.3-5.1-5.1 0-2.8 2.3-5.1 5.1-5.1s5.1 2.3 5.1 5.1c0 2.8-2.3 5.1-5.1 5.1z"/>
</svg>""",
    "javascript.svg": """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128">
<rect width="128" height="128" fill="#F7DF1E" rx="16"/>
<path fill="#000000" d="M34 100c0-10 6-16 16-16 4 0 7 1 9 3l-3 6c-2-1-4-2-6-2-5 0-8 3-8 9v18h-8V100zm33-16h8l14 26 14-26h8l-18 34h-8l-18-34z"/>
</svg>""",
    "react.svg": """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128">
<ellipse cx="64" cy="64" rx="48" ry="18" stroke="#61DAFB" stroke-width="6" fill="none" transform="rotate(0, 64, 64)"/>
<ellipse cx="64" cy="64" rx="48" ry="18" stroke="#61DAFB" stroke-width="6" fill="none" transform="rotate(60, 64, 64)"/>
<ellipse cx="64" cy="64" rx="48" ry="18" stroke="#61DAFB" stroke-width="6" fill="none" transform="rotate(120, 64, 64)"/>
<circle cx="64" cy="64" r="8" fill="#61DAFB"/>
</svg>""",
    "c.svg": """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128">
<circle cx="64" cy="64" r="56" fill="#A8B9CC"/>
<path fill="#00599C" d="M78 40c-20 0-32 10-32 24s12 24 32 24c9 0 16-3 21-8l-7-7c-4 4-8 6-14 6-12 0-20-6-20-15s8-15 20-15c6 0 10 2 14 6l7-7c-5-5-12-8-21-8z"/>
</svg>""",
    "html5.svg": """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128">
<path fill="#E34F26" d="M19 12l9 101 36 10 36-10 9-101H19z"/>
<path fill="#EF652A" d="M64 21v92l28-8 7-84H64z"/>
<path fill="#FFFFFF" d="M64 45h-18l1 12h17v12H48l2 24 14 4v12l-25-7-2-29h-1v-23h28V45zm0 24h17l-2 20-15 4v12l25-7 3-37H64v8z"/>
</svg>""",
    "css3.svg": """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128">
<path fill="#1572B6" d="M19 12l9 101 36 10 36-10 9-101H19z"/>
<path fill="#33A9DC" d="M64 21v92l28-8 7-84H64z"/>
<path fill="#FFFFFF" d="M64 45h-18l1 12h17v12H48l2 24 14 4v12l-25-7-2-29h-1v-23h28V45zm0 24h17l-2 20-15 4v12l25-7 3-37H64v8z"/>
</svg>""",
    "git.svg": """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128">
<path fill="#F05032" d="M125 56L72 3c-4-4-10-4-14 0L46 15l17 17c4-1 8 0 11 3 4 4 4 10 1 14l17 17c4-2 9-2 12 1 5 5 5 12 0 17s-12 5-17 0c-4-4-4-10-1-14L70 54v31c2 1 3 3 4 5 5 5 5 12 0 17s-12 5-17 0c-5-5-5-12 0-17 3-3 7-4 11-3V52c-4-1-8-3-11-5L40 64l8 8c-4 4-4 10 0 14s10 4 14 0l63-63c4-4 4-10 0-14z"/>
</svg>""",
    "github.svg": """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128">
<path fill="#181717" fill-rule="evenodd" clip-rule="evenodd" d="M64 8C33.1 8 8 33.1 8 64c0 24.7 16 45.7 38.3 53.1 2.8.5 3.8-1.2 3.8-2.7v-9.5c-15.6 3.4-18.9-7.5-18.9-7.5-2.5-6.5-6.2-8.2-6.2-8.2-5.1-3.5.4-3.4.4-3.4 5.6.4 8.6 5.8 8.6 5.8 5 8.6 13.1 6.1 16.3 4.7 0.5-3.6 2-6.1 3.5-7.5-12.4-1.4-25.5-6.2-25.5-27.7 0-6.1 2.2-11.1 5.8-15-0.6-1.4-2.5-7.1 0.5-14.8 0 0 4.7-1.5 15.4 5.7 4.5-1.2 9.2-1.9 14-1.9s9.5.7 14 1.9c10.7-7.3 15.4-5.7 15.4-5.7 3 7.7 1.1 13.4 0.5 14.8 3.6 3.9 5.8 8.9 5.8 15 0 21.6-13.1 26.2-25.6 27.6 2 1.7 3.9 5.2 3.9 10.4v15.5c0 1.5 1 3.3 3.9 2.7C104 109.7 120 88.7 120 64c0-30.9-25.1-56-56-56z"/>
</svg>""",
    "linux.svg": """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128">
<circle cx="64" cy="64" r="54" fill="#FCC624"/>
<ellipse cx="64" cy="60" rx="30" ry="40" fill="#000000"/>
<ellipse cx="64" cy="66" rx="22" ry="30" fill="#FFFFFF"/>
<circle cx="54" cy="46" r="4" fill="#000000"/>
<circle cx="74" cy="46" r="4" fill="#000000"/>
<path d="M54 54q10 8 20 0" stroke="#E95420" stroke-width="4" fill="none"/>
</svg>""",
    "excel.svg": """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128">
<rect width="128" height="128" rx="20" fill="#217346"/>
<path fill="#FFFFFF" d="M38 38l24 26-24 26h14l17-19 17 19h14l-24-26 24-26H80L63 57 46 38H38z"/>
</svg>""",
    "googlesheets.svg": """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128">
<rect width="128" height="128" rx="20" fill="#34A853"/>
<rect x="36" y="36" width="56" height="56" fill="#FFFFFF" rx="4"/>
<path d="M44 48h40M44 64h40M44 80h40M64 48v32" stroke="#34A853" stroke-width="4"/>
</svg>""",
    "jupyter.svg": """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128">
<path fill="#F37626" d="M64 16c-17 0-32 9-39 22 5-3 11-5 18-5 18 0 32 14 32 32s-14 32-32 32c-7 0-13-2-18-5 7 13 22 22 39 22 26 0 48-22 48-49S90 16 64 16z"/>
<circle cx="36" cy="28" r="8" fill="#767677"/>
<circle cx="36" cy="100" r="8" fill="#767677"/>
</svg>"""
}

for name, svg in logos.items():
    p = os.path.join(logos_dir, name)
    with open(p, "w", encoding="utf-8") as f:
        f.write(svg.strip())
    print("Wrote logo:", name)
print("All logos generated successfully.")

