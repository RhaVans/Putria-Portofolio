import type { PageMotion } from '../lifecycle';
import { SCRUB } from '../tokens';

export default function initHow(el: HTMLElement, page: PageMotion): void {
  const { gsap, ScrollTrigger } = page;
  const panel = el.querySelector<HTMLElement>('[data-how-panel]');
  const lines = Array.from(el.querySelectorAll<HTMLElement>('[data-how-line]'));
  const progress = el.querySelector<HTMLElement>('[data-how-progress]');
  const current = el.querySelector<HTMLElement>('[data-how-current]');
  if (!panel || !lines.length) return;

  if (page.reduced || page.short) {
    gsap.set(lines, { opacity: 1, x: 0 });
    return;
  }

  gsap.fromTo(
    panel,
    {
      top: window.innerWidth < 900 ? 12 : 24,
      right: window.innerWidth < 900 ? 12 : 24,
      bottom: window.innerWidth < 900 ? 12 : 24,
      left: window.innerWidth < 900 ? 12 : 24,
      borderRadius: window.innerWidth < 900 ? 28 : 44,
    },
    {
      top: 0,
      right: 0,
      bottom: 0,
      left: 0,
      borderRadius: 0,
      ease: 'none',
      scrollTrigger: {
        trigger: el,
        start: 'top 85%',
        end: 'top top',
        scrub: SCRUB,
      },
    },
  );

  gsap.set(lines, { opacity: 0.2, x: 0 });
  gsap.set(progress ?? [], { scaleX: 0 });

  let active = -1;
  const focusLine = (index: number) => {
    if (index === active) return;
    active = index;
    lines.forEach((line, i) => {
      gsap.to(line, {
        opacity: i === index ? 1 : i < index ? 0.4 : 0.18,
        x: i === index ? 10 : 0,
        duration: 0.45,
        ease: 'power2.out',
        overwrite: true,
      });
    });
    if (current) current.textContent = String(index + 1).padStart(2, '0');
  };

  focusLine(0);

  ScrollTrigger.create({
    trigger: el,
    start: 'top top',
    end: 'bottom bottom',
    onUpdate: (self) => {
      const p = self.progress;
      const scaled = Math.min(0.999, Math.max(0, (p - 0.08) / 0.86));
      const index = Math.min(lines.length - 1, Math.floor(scaled * lines.length));
      focusLine(index);
      if (progress) gsap.set(progress, { scaleX: p });
    },
  });
}
