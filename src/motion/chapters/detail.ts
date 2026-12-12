import type { PageMotion } from '../lifecycle';
import { splitLines } from '../split';
import { EASE } from '../tokens';

export default function initDetail(el: HTMLElement, page: PageMotion): void {
  const { gsap } = page;
  const hero = el.querySelector<HTMLElement>('.detail__hero');
  const title = el.querySelector<HTMLElement>('[data-detail-title]');

  if (page.reduced) return;

  if (hero) {
    gsap.fromTo(
      hero,
      { opacity: 0, scale: 1.03 },
      { opacity: 1, scale: 1, duration: 1.1, ease: EASE.out, clearProps: 'transform' },
    );
  }

  if (!title) return;

  const split = splitLines(title);
  gsap.from(split.lines, {
    yPercent: 112,
    duration: 1,
    stagger: 0.08,
    ease: EASE.out,
    delay: 0.08,
  });

  page.addCleanup(() => split.revert());
}
