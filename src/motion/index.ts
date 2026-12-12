import { gsap, ScrollTrigger, makePage, runCleanups } from './lifecycle';
import type { PageMotion } from './lifecycle';
import { initScroll, getLenis, startScroll, stopScroll } from './scroll';
import { initTransitions } from './transitions';
import { initReveals } from './reveal';
import { initSky } from './sky/sky';
import { initShell } from './chapters/shell';

import hero from './chapters/hero';
import overture from './chapters/overture';
import statement from './chapters/statement';
import work from './chapters/work';
import how from './chapters/how';
import outro from './chapters/outro';
import about from './chapters/about';
import contact from './chapters/contact';
import detail from './chapters/detail';
import notfound from './chapters/notfound';

export type ChapterInit = (el: HTMLElement, page: PageMotion) => void;

const chapters: Record<string, ChapterInit> = {
  hero,
  overture,
  statement,
  work,
  how,
  outro,
  about,
  contact,
  detail,
  notfound,
};

let contexts: gsap.Context[] = [];
let booted = false;
let lastPath = '';

function mountPage(): void {
  const root = document.body;
  document.documentElement.classList.toggle(
    'reduced',
    window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );

  const lenis = initScroll();
  startScroll();
  if (lenis) {
    lenis.resize();
    lenis.scrollTo(window.scrollY, { immediate: true, force: true });
  }

  const page = makePage(root, lenis);

  document.querySelectorAll<HTMLElement>('[data-chapter]').forEach((el) => {
    const init = chapters[el.dataset.chapter ?? ''];
    if (!init) return;
    contexts.push(gsap.context(() => init(el, page), el));
  });

  initShell(page);

  const triggers = initReveals(root, page.reduced, page.addCleanup);
  page.addCleanup(() => triggers.forEach((trigger) => trigger.kill()));

  initSky();

  ScrollTrigger.refresh();

  // Late layout shifts (fonts, image decode) move pin starts.
  const late = window.setTimeout(() => ScrollTrigger.refresh(), 900);
  page.addCleanup(() => window.clearTimeout(late));

  requestAnimationFrame(() => {
    if (window.scrollY === 0) ScrollTrigger.refresh();
  });

  lastPath = location.pathname;
}

function boot(): void {
  if (booted) return;
  booted = true;

  initTransitions();

  document.addEventListener('astro:before-swap', () => {
    stopScroll();
    contexts.forEach((context) => context.revert());
    contexts = [];
    runCleanups();
  });

  document.addEventListener('astro:after-swap', () => {
    // Keep smooth scroll in sync with the position the router restored.
    getLenis()?.resize();
    getLenis()?.scrollTo(window.scrollY, { immediate: true, force: true });
  });

  document.addEventListener('astro:page-load', () => {
    mountPage();
  });

  window.addEventListener('load', () => ScrollTrigger.refresh());
}

boot();
