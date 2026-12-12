# Design Notes: Putria Octavianty Portfolio Redesign (v2)

Apple-grade refinement replacing template tells with calm, content-led precision.

---

## 1. Core Visual Tokens & Materials

### Palette (Starry Night, Disciplined)
- `--night-950`: `#0F0F26` (base foundation, deep shadow)
- `--night-900`: `#191939` (page base, theme-color)
- `--night-700`: `#1B3A68` (glass base, restrained glow source)
- `--sky-400`: `#6FB8E6` (interactive links, cool accent)
- `--moon-400`: `#ECB44D` (**Single action token**: exactly one primary action per viewport)
- `--starlight-200`: `#F2E199` (rare micro-specular hairline highlight only)
- `--text-1`: `#F7F3E3` (15.2:1 contrast against `#191939`; crisp, confident typography)
- `--text-2`: `rgb(247 243 227 / 0.72)` (8.4:1 contrast; descriptions, secondary details)
- `--text-3`: `rgb(247 243 227 / 0.52)` (5.0:1 contrast; captions ≥ 14px only on night-900/950)
- `--hairline`: `rgb(247 243 227 / 0.12)` (row borders)

### Typography (Single Family: Inter Variable)
- Family: `Inter` variable (`opsz` 14–32, `wght` 400, 500, 600) with `font-optical-sizing: auto`
- Fallback: `-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`
- Size scale:
  - Hero H1: `clamp(2.5rem, 13vw, 7rem)` (600 weight, -0.035em tracking, 1.02 line-height)
  - Page H1 / Section H2: `clamp(2rem, 6.5vw, 3.5rem)` (600 weight, -0.03em tracking, 1.06 line-height)
  - Row Title: `clamp(1.375rem, 3vw, 1.75rem)` (600 weight, -0.015em tracking, 1.2 line-height)
  - Statement Lines: `clamp(1.75rem, 6vw, 3.5rem)` (600 weight, -0.025em tracking, 1.1 line-height)
  - Body: `1.0625rem` (17px, 400 weight, 1.5 line-height, max 62ch)
  - UI Label: `0.9375rem` (15px, 500 weight, 1.3 line-height)
  - Caption: `0.875rem` (14px, 400 weight, 1.4 line-height)

### Surfaces & Materials
- **Glass controls**: Navigation bar (desktop), floating capsule tab bar (mobile), secondary buttons, detail sheets.
  - Recipe: `background: linear-gradient(180deg, rgb(255 255 255 / .10), rgb(255 255 255 / .03)), rgb(27 58 104 / .30);`
  - Blur: `backdrop-filter: blur(var(--glass-blur, 24px)) saturate(170%);` (16px on mobile)
  - Edge: `inset 0 0 0 1px rgb(255 255 255 / .10), inset 0 1px 0 rgb(255 255 255 / .22)`
- **Surface**: Flat translucent grouped container (`rgb(247 243 227 / 0.05)` with `28px` radius and hairlines) for About/Detail lists.
- **Content canvas**: Paragraphs, section headings, and statement lines sit directly on the night sky.

---

## 2. Wireframes & Layout Composition

### Mobile Hero (360×640 to 430×932)
```text
┌──────────────────────────────────────┐
│ [gutter: 20px]                       │
│ Putria                               │  H1 (Inter 600, text-1)
│ Octavianty                           │  Never overlaps portrait
│                                      │
│ Event coordinator, editor and        │  Role line (Inter 400, text-2)
│ student leader.                      │
│                                      │
│ [ View work ]  [ Download CV ]       │  1 Moon primary + 1 glass secondary
│                                      │
│            ╭──────────╮              │  Glow + crescent arc behind head
│            │          │              │  Portrait bottom-anchored
│            │  (face)  │              │  Scarf silhouetted against glow
│            │          │              │  Runs behind tab bar
│ ╭──────────────────────────────────╮ │
│ │  Home    About    Work   Contact │ │  Floating glass tab bar
│ ╰──────────────────────────────────╯ │
└──────────────────────────────────────┘
```

### Desktop Hero (≥ 1024px)
```text
┌────────────────────────────────────────────────────────────────────────┐
│               ╭────────────────────────────────────────╮               │
│               │   Home     About     Work     Contact  │               │
│               ╰────────────────────────────────────────╯               │
│                                                                        │
│  Putria Octavianty                   │        ╭──────────────╮         │
│                                      │        │ (warm halo)  │         │
│  Event coordinator, editor and       │        │  (crescent)  │         │
│  student leader.                     │        │   portrait   │         │
│                                      │        │  max 80vh    │         │
│  [ View work ]   [ Download CV ]     │        │ bottom-align │         │
│                                      │                                 │
└────────────────────────────────────────────────────────────────────────┘
```

---

## 3. Self-Critique & Slop Eviction

| Old Slop Element | Critique | Replacement in v2 |
|---|---|---|
| Name behind portrait | Illegible gimmick: user only sees chopped fragments of her name. | Name placed above (mobile) or left (desktop). Clear, confident typography with zero overlap. |
| 6-card capability grid | Generic AI template filler repeating CV bullets with icons in boxes. | Deleted. Content is conveyed naturally in the Work rows and About grouped list. |
| 4-step process cards (01–04) | Artificial numbers on non-linear achievements. | Replaced by fluid, scroll-linked typography statements ("How I work") without boxes or numbers. |
| Stat bar | Tiny numbers (4 roles, 2 orgs) inflated into a dashboard widget. | Deleted. Quality and real descriptions speak for themselves. |
| Dual fonts (Bodoni + Sans) | Ornamental serif clashed with technical student leadership and editorial clarity. | Unified under self-hosted Inter variable font with optical sizing. |
| Floating sparkle stars | Decorative visual noise carrying zero information. | Deleted completely. Pure astronomical radial depth and clear silhouette glow only. |
| Mobile top bar collision | Covered hero portrait on mobile devices. | Removed top bar on mobile; clean floating bottom capsule tab bar only. |
| Multiple yellow buttons | Accent color diluted across multiple blocks. | Exactly one Crescent Moon primary action button per viewport. |

---

# v3 (PRD rebuild, M0–M6)

The site was rebuilt as v3 against the PRD: Astro 5 static output, GSAP + ScrollTrigger chapters, Lenis on pointer devices, a WebGL sky shader, and two themes (paper for reading, night for the hero and closing chapters). The v2 notes above are kept for history; the site is no longer the v2 layout.

## Deviations from the brief, and why

| Decision | Why |
| --- | --- |
| Word-by-word reveals dim by **colour** (`#696776` on paper, `#9a98ad` on night), not opacity | Dimming to `opacity: .2` gave 1.4:1 for unread text; axe flagged it as serious. Colour dimming keeps the effect and passes 4.5:1. |
| Outro crescent moved clear of the email and back-to-top, and hidden below 768 px | It sat behind the email in the same paper tint, so half the address was invisible. On phones there is no empty corner left once the tab bar and meta row are in place. |
| The outro paints its own gradient (`#191939` → `#1b1b3c`) instead of staying transparent | With a transparent section the sky canvas showed through only above the section, and that sliver read as a hard black band at maximum scroll. |
| Sky shader clamps its output to `--night-950` (`col = max(col, deep)`) | Guarantees the canvas can never paint pure black, whatever the scroll uniforms do. |
| Outro glow rebuilt without `filter: blur()` and without `transparent` stops | `transparent` interpolates through transparent black; with the blur it rendered as a dark disc with a blue fringe and visible rings on mobile. |
| Text on paper raised to ink alpha `.64`–`.72` | Anything at `.52`–`.60` measured 3.2–4.4:1 on `#f7f3e3`; `.72` measures 6.4:1. |
| `SplitText` runs with `aria: 'none'` | `aria-label` on a `<p>` is a prohibited attribute (axe serious); the split spans keep reading order intact. |
| Detail cover is 21:9 from 1024 px up | A 4:3 cover pushed the title below the fold on laptops; 21:9 crops a little of the artifact's side columns. |
| Hero portrait bleeds past the stage on desktop | Matches the reference composition (portrait in front of the disc); on ≤1023 px it is contained so the face stays visible. |

## Evidence from the last run

`test-artifacts/v3/` holds `axe-report.txt`, `a11y-report.txt`, `overflow-report.txt`, `contrast-report.txt`, `privacy-report.txt`, `assets-report.txt`, `lighthouse-report.txt`, `responsive-report.txt`, plus screenshots of every route plus `reduced-motion-*.png` and `no-js-*.png`.
