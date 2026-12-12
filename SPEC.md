# v3 Product Spec — Putria Octavianty Portfolio

Derived from the client brief in the uploaded PRD.md (v3 rebuild, milestones M0–M6). This is the working spec the build was accepted against.

## Who it is for

One person: **Putria Octavianty**, 18, a student leader and event coordinator in Kebumen applying to university and to her first internships. Her readers are a recruiter, an admissions tutor, a teacher writing a reference, and a friend she sends the link to — almost all on a phone, often on a slow connection.

What she does today: sends a WhatsApp message with a Google Drive link to a Canva CV. What goes wrong: the CV shows tasks, not judgement; the link is easy to lose; nothing shows how she works.

## Goal

A single link that, in under ninety seconds on a phone, answers three questions: who is she, what has she actually run, and how does she work. It must feel like a finished thing, not a template.

## Non-goals (v3)

- No CMS, login or admin. Content is edited in JSON.
- No blog, second language or downloadable case-study PDFs.
- No contact form with a back end — email is the channel.
- No analytics dashboards; PostHog/GA are not wired in this release.
- No CMS-driven images; all artwork is generated in-repo.

## User stories and acceptance criteria

**US-1 — A recruiter opens the link on a phone.** Given a 390 px viewport, the hero names her, shows her portrait in front of the moon disc, and gives one primary action (View work). Accept when: no horizontal scroll 320–1440 px; the first screen needs no tap to become readable; the H1 is one element holding "Putria Octavianty".

**US-2 — The reader wants proof, not adjectives.** Given the work chapter, four projects appear grouped by year with a one-line outcome each. Accept when: every card links to a detail page; each detail page names the role, what she did and what changed; the four projects match `src/content/experience.json`.

**US-3 — The reader wants to know how she works.** Given the "How I work" chapter, four numbered steps are legible at a glance. Accept when: the steps are real text (not canvas), reachable by keyboard scroll, and readable with JavaScript disabled.

**US-4 — The reader wants to write to her.** Given any page, the footer and the contact page expose the email as a `mailto:` link. Accept when: the address is selectable text; the link is at least 24 × 24 px on touch; no phone number or street address appears anywhere in the build.

**US-5 — She opens it with reduced motion or an old phone.** Given `prefers-reduced-motion: reduce`, accept when no scroll pins or scrubs run and all content is visible at rest. Given JavaScript disabled, accept when the hero, statement, work cards and footer still render.

**US-6 — The link travels.** Given a URL `/work/leadership-camp-coordinator` shared in chat, accept when it returns a shareable page with its own title, description and Open Graph image; an unknown path returns the 404 page with a way home.

**US-7 — Accessibility.** Accept when axe-core reports zero critical or serious violations on `/`, `/about`, `/work`, one detail page, `/contact` and `/404`, at 390 px and 1440 px; body text meets 4.5:1 on both themes; every control has an accessible name and a visible focus ring.

## Edge cases

- 320 px wide phone and 768 px tablet: no overflow, no clipped headings.
- Slow connection: the hero uses a static portrait before the shader starts; LCP stays under 2.5 s on a throttled mobile profile.
- No WebGL (old browser, reduced motion): the CSS sky fallback carries the look.
- Long copy: the statement is one paragraph that wraps; it must not overflow its column at any width.
- Email clients stripping styles: the `mailto:` remains plain text.

## Success measures (first release)

- **Task success:** a first-time reader can name two of her four projects after one scroll-through. Measured by five hallway reads.
- **Reach:** the shared link loads in under 1 s LCP on 4G; zero horizontal scroll on every device in the responsive sweep.
- **Quality gates:** 0 axe critical/serious; 100% contrast pairs; first-load transfer under 500 KB; CLS under 0.05.
- **Maintenance:** a content edit needs only `src/content/*.json` and a rebuild.

## First-release scope (shipped)

Hero and overture, statement chapter, work bento, "How I work", outro; `/about`, `/work`, `/work/[slug]`, `/contact`, `/404`; paper and night themes; the WebGL sky with its fallback; the motion system with reduced-motion and no-JS paths; the QA scripts and evidence in `test-artifacts/v3/`.

## Later, in order

1. A fifth project once she has one, and a "now" line on the about page.
2. Bahasa Indonesia copy, with the same layout.
3. A short letter of recommendation PDF, linked from the about page.
4. Analytics on outbound email clicks only, with consent.

## What is out until asked for

Testimonials, a blog, a contact form, a downloadable portfolio PDF, dark/light user toggle (the theme follows the section, not a switch).
