import type { PageMotion } from '../lifecycle';
import { splitLines } from '../split';
import { EASE } from '../tokens';

export default function initNotFound(el: HTMLElement, page: PageMotion): void {
  const { gsap } = page;
  const title = el.querySelector<HTMLElement>('[data-nf-title]');
  const crescent = el.querySelector<HTMLElement>('.crescent');

  if (page.reduced) return;

  let split = null;
  if (title) {
    split = splitLines(title);
    gsap.from(split.lines, {
      yPercent: 112,
      duration: 1.1,
      stagger: 0.08,
      ease: EASE.out,
      delay: 0.1,
    });
  }

  if (crescent) {
    gsap.fromTo(
      crescent,
      { opacity: 0, scale: 0.9, rotate: -6 },
      { opacity: 0.55, scale: 1, rotate: 0, duration: 1.6, ease: EASE.out },
    );
    gsap.to(crescent, {
      yPercent: -8,
      ease: 'none',
      scrollTrigger: {
        trigger: el,
        start: 'top top',
        end: 'bottom top',
        scrub: 0.6,
      },
    });
  }

  page.addCleanup(() => split?.revert());
}
