import type { PageMotion } from '../lifecycle';
import { EASE, SCRUB } from '../tokens';

export default function initHero(el: HTMLElement, page: PageMotion): void {
  const { gsap } = page;
  const items = Array.from(el.querySelectorAll<HTMLElement>('[data-hero-item]'));
  const title = el.querySelector<HTMLElement>('[data-hero-title]');
  const portrait = el.querySelector<HTMLElement>('[data-hero-portrait]');
  const disc = el.querySelector<HTMLElement>('[data-hero-disc]');
  const copy = el.querySelector<HTMLElement>('.hero__copy');
  const glow = el.querySelector<HTMLElement>('.hero__glow');
  const moon = el.querySelector<HTMLElement>('[data-moon]');
  const viewport = el.querySelector<HTMLElement>('.hero__viewport');

  if (page.reduced) {
    gsap.set(items, { opacity: 1, y: 0 });
    return;
  }

  const lines = title ? [title] : [];

  gsap.set(items, { opacity: 0, y: 18 });
  if (lines.length) gsap.set(lines, { clipPath: 'inset(0 0 100% 0)' });

  const entrance = gsap.timeline({ paused: true, defaults: { ease: EASE.out } });
  if (lines.length) {
    entrance.to(lines, { clipPath: 'inset(0 0 0% 0)', duration: 1.2 }, 0);
  }
  entrance
    .to(items, { opacity: 1, y: 0, duration: 0.9, stagger: 0.08 }, 0.08)
    .from(portrait, { opacity: 0, scale: 1.04, duration: 1.5 }, 0.05)
    .from(disc, { opacity: 0, scale: 0.94, duration: 1.5 }, 0.05);
  entrance.progress(0);

  let started = false;
  const start = () => {
    if (started) return;
    started = true;
    entrance.play(0);
  };

  const overture = document.querySelector('[data-overture]');
  if (overture) {
    const onExit = () => start();
    document.addEventListener('po:overture-exit', onExit, { once: true });
    page.addCleanup(() => document.removeEventListener('po:overture-exit', onExit));
    const failsafe = window.setTimeout(start, 4200);
    page.addCleanup(() => window.clearTimeout(failsafe));
  } else {
    requestAnimationFrame(start);
  }

  if (!moon || !disc || !copy) return;

  const state = { p: 0 };
  let cx = 0;
  let cy = 0;
  let r0 = 0;
  let rMax = 0;

  const paint = () => {
    const eased = state.p * state.p * (3 - 2 * state.p);
    const radius = r0 + (rMax - r0) * eased;
    moon.style.clipPath = `circle(${radius.toFixed(1)}px at ${cx.toFixed(1)}px ${cy.toFixed(1)}px)`;
  };

  const measure = () => {
    const discRect = disc.getBoundingClientRect();
    const viewRect = viewport?.getBoundingClientRect();
    const baseX = viewRect ? viewRect.left : 0;
    const baseY = viewRect ? viewRect.top : 0;
    const width = discRect.width;
    if (!width) return;
    cx = discRect.left + width / 2;
    cy = discRect.top + width / 2;
    r0 = width / 2;
    rMax =
      Math.hypot(
        Math.max(cx - baseX, baseX + (viewRect?.width ?? window.innerWidth) - cx),
        Math.max(cy - baseY, baseY + (viewRect?.height ?? window.innerHeight) - cy),
      ) + 90;
    paint();
  };

  measure();

  const timeline = gsap.timeline({
    scrollTrigger: {
      trigger: el,
      start: 'top top',
      end: 'bottom bottom',
      scrub: SCRUB,
      invalidateOnRefresh: true,
      onRefresh: measure,
      onUpdate: (self) => el.classList.toggle('hero--sealed', self.progress > 0.94),
    },
  });

  timeline
    .to(copy, { opacity: 0, y: -22, duration: 0.3 }, 0)
    .to(glow, { opacity: 0, duration: 0.3 }, 0)
    .to(portrait, { opacity: 0, duration: 0.42 }, 0.5)
    .to(state, { p: 1, duration: 0.7, ease: 'none', onUpdate: paint }, 0.3)
    .set(moon, { opacity: 0 }, 1.001);

  if (title) page.addCleanup(() => gsap.set(lines, { yPercent: 0 }));
}
