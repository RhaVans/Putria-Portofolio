import { gsap, ScrollTrigger } from './lifecycle';
import { DUR, EASE } from './tokens';

export function initReveals(
  root: HTMLElement,
  reduced: boolean,
  addCleanup: (fn: () => void) => void,
): ScrollTrigger[] {
  const els = Array.from(root.querySelectorAll<HTMLElement>('[data-reveal]'));
  if (!els.length) return [];

  if (reduced) {
    els.forEach((el) => {
      el.style.opacity = '';
      el.style.transform = '';
      el.style.clipPath = '';
    });
    return [];
  }

  const reveal = (batch: HTMLElement[]) => {
    gsap.to(batch, {
      opacity: 1,
      y: 0,
      scale: 1,
      duration: DUR.reveal,
      ease: EASE.out,
      stagger: 0.09,
      overwrite: true,
      clearProps: 'transform',
      onStart: () => {
        batch.forEach((el) => {
          if (el.dataset.reveal === 'mask') el.style.clipPath = 'inset(0px 0px 0px 0px)';
        });
      },
    });
  };

  const triggers = ScrollTrigger.batch(els, {
    start: 'top 90%',
    once: true,
    interval: 0.08,
    batchMax: 6,
    onEnter: reveal,
  });

  addCleanup(() => triggers.forEach((trigger) => trigger.kill()));

  // If motion init raced the paint, nothing above the fold stays hidden.
  requestAnimationFrame(() => {
    els.forEach((el) => {
      if (el.getBoundingClientRect().top < window.innerHeight * 0.9) reveal([el]);
    });
  });

  return triggers;
}
