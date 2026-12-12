import type { PageMotion } from '../lifecycle';
import { splitWords } from '../split';
import { SCRUB, STAGGER } from '../tokens';

export default function initStatement(el: HTMLElement, page: PageMotion): void {
  const text = el.querySelector<HTMLElement>('[data-statement-text]');
  if (!text || page.reduced) return;

  const { gsap } = page;
  const split = splitWords(text);
  const words = split?.words ?? [];
  if (!words.length) return;

  const DIM = getComputedStyle(text).getPropertyValue('--word-dim').trim() || '#696776';
  const INK = getComputedStyle(text).color;
  gsap.set(words, { opacity: 1, color: DIM });
  gsap.to(words, {
    color: INK,
    ease: 'none',
    stagger: STAGGER.word,
    scrollTrigger: {
      trigger: text,
      start: 'top 82%',
      end: 'bottom 62%',
      scrub: SCRUB,
    },
  });

  page.addCleanup(() => split?.revert());
}
