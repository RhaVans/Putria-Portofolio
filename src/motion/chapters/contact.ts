import type { PageMotion } from '../lifecycle';
import { splitLines } from '../split';
import { EASE, SCRUB } from '../tokens';

export default function initContact(el: HTMLElement, page: PageMotion): void {
  const { gsap } = page;
  const title = el.querySelector<HTMLElement>('[data-contact-title]');
  const drift = el.querySelector<HTMLElement>('[data-contact-drift]');
  const crescent = el.querySelector<HTMLElement>('.crescent');

  if (page.reduced) return;

  let split = null;
  if (title) {
    split = splitLines(title);
    gsap.from(split.lines, {
      yPercent: 112,
      duration: 1.15,
      stagger: 0.08,
      ease: EASE.out,
    });
  }

  if (drift) {
    gsap.fromTo(
      drift,
      { xPercent: -4 },
      {
        xPercent: 4,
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

  if (crescent) {
    const state = { value: 20 };
    const apply = () => crescent.style.setProperty('--crescent-offset', `${state.value.toFixed(2)}%`);
    let target = 20;
    const tick = () => {
      state.value += (target - state.value) * 0.08;
      apply();
    };
    apply();
    gsap.ticker.add(tick);
    page.addCleanup(() => gsap.ticker.remove(tick));

    const onScroll = (self: { getVelocity: () => number }) => {
      const speed = Math.min(1, Math.abs(self.getVelocity()) / 3200);
      target = 9 + speed * 26;
    };

    page.ScrollTrigger.create({
      trigger: el,
      start: 'top bottom',
      end: 'bottom top',
      onUpdate: onScroll,
    });
  }

  page.addCleanup(() => split?.revert());
}
