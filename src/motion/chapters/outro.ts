import type { PageMotion } from '../lifecycle';
import { SCRUB } from '../tokens';

export default function initOutro(el: HTMLElement, page: PageMotion): void {
  const { gsap, ScrollTrigger } = page;
  const title = el.querySelector<HTMLElement>('[data-outro-title]');
  const crescent = el.querySelector<HTMLElement>('.crescent');

  if (page.reduced) return;

  if (title) {
    gsap.fromTo(
      title,
      { xPercent: -2 },
      {
        xPercent: 2,
        ease: 'none',
        scrollTrigger: {
          trigger: el,
          start: 'top bottom',
          end: 'bottom top',
          scrub: SCRUB,
        },
      },
    );
  }

  if (!crescent) return;

  const state = { value: 20 };
  const apply = () => {
    crescent.style.setProperty('--crescent-offset', `${state.value.toFixed(2)}%`);
  };
  let target = 20;

  const tick = () => {
    state.value += (target - state.value) * 0.08;
    apply();
  };

  apply();
  gsap.ticker.add(tick);
  page.addCleanup(() => gsap.ticker.remove(tick));

  ScrollTrigger.create({
    trigger: el,
    start: 'top bottom',
    end: 'bottom top',
    onUpdate: (self) => {
      const speed = Math.min(1, Math.abs(self.getVelocity()) / 3200);
      target = 9 + speed * 26;
    },
  });
}
