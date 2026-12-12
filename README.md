# Putria Octavianty — Portfolio

The personal site of **Putria Octavianty**, an event coordinator, editor and student leader from Kebumen, Indonesia. Four projects, one short story, one contact page.

Built fresh for v3: **Astro 5** static output, **GSAP + ScrollTrigger** for scroll-linked chapters, **Lenis** for smooth scrolling on pointer devices, and a hand-written **WebGL shader** for the night sky. Two themes — a warm paper one for reading, a starry night one for the hero and closing chapters.

## What is in it

| Route | What it is |
| --- | --- |
| `/` | Hero (portrait in front of the moon disc), a statement chapter, the work bento, "How I work", the outro |
| `/about` | Intro, the four facts, languages, what she is learning |
| `/work` | All four projects grouped by year |
| `/work/[slug]` | One page per project: cover artifact, role, what she did, outcome |
| `/contact` | Direct email, location, back to top |
| `/404` | A calm not-found page with a way home |

## Stack

- **Astro 5** (`output: 'static'`, directory format) — no client framework, no hydration cost.
- **GSAP + ScrollTrigger** — pins and scrubs the hero, reveals text, drives the chapter progress.
- **Lenis** — smooth scrolling on fine pointers only; touch devices keep native scrolling.
- **WebGL** sky shader with a static CSS fallback and a device-capability tier check.
- **TypeScript** throughout, self-hosted Inter variable font, AVIF/WebP portrait sets.

## Run it

```bash
pnpm install
pnpm dev        # http://localhost:3000
pnpm build      # static site in dist/
pnpm preview    # serve the built site
```

## Project structure

```text
src/
├── components/     # Hero, Statement, WorkBento, HowPanel, Outro, nav, tab bar, Crescent, WorkArtifact
├── content/        # site.json, experience.json, capabilities.json, strings.en.json
├── layouts/        # Base.astro — document shell, SEO, view transitions
├── motion/
│   ├── chapters/   # one module per page/section: overture, hero, statement, work, how, about, detail, contact, notfound
│   ├── sky/        # shader source and the WebGL runner with its fallback
│   ├── reveal.ts   # data-reveal batches (fade, mask, rise)
│   ├── scroll.ts   # Lenis + ScrollTrigger wiring
│   └── transitions.ts
├── pages/          # index, about, work/index, work/[slug], contact, 404
└── styles/         # tokens.css, themes.css (paper/night), global.css, glass.css
```

## Motion and accessibility

- Everything animated degrades to a static, fully readable page:
  - `prefers-reduced-motion: reduce` — no pins, no scrubs, no reveals; content is visible immediately.
  - No JavaScript — the page still renders in full; only the decorative motion is missing.
- Text never drops below 4.5:1 on paper or night; word-by-word reveals dim to a colour that still passes, never to invisible.
- Skip link, focus-visible rings, one `h1` per page, labelled controls, `aria-hidden` decorative shapes.

## QA scripts

All checks live in `scripts/` and write into `test-artifacts/v3/`:

```bash
node scripts/v3-audit-axe.mjs        # axe-core over six routes, built site
node scripts/v3-audit-a11y.mjs       # same, against the dev server
node scripts/v3-audit-overflow.mjs   # horizontal overflow, 320–1440 px
node scripts/v3-audit-contrast.mjs   # token pair contrast table
node scripts/v3-audit-privacy.mjs    # no private data in the build
node scripts/v3-audit-assets.mjs     # asset weight budget
node scripts/v3-audit-lighthouse.mjs # Core Web Vitals on a 390×844 viewport
node scripts/v3-test-m4-responsive.mjs # responsive + tap-target sweep with screenshots
```

Reports and screenshots from the last run are in `test-artifacts/v3/`.

## Notes

- The CV at `public/cv.pdf` is the sanitised version — no phone number, no address beyond the city.
- Content is edited in `src/content/*.json`; copy is first person and taken from the PRD.
- Design decisions and deviations from the brief are recorded in `DESIGN-NOTES.md`.
