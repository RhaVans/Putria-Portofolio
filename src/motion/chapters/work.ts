import type { PageMotion } from '../lifecycle';
import { EASE } from '../tokens';

export default function initWork(el: HTMLElement, page: PageMotion): void {
  const { gsap, ScrollTrigger } = page;
  const artifacts = Array.from(el.querySelectorAll<HTMLElement>('[data-work-art]'));

  if (page.reduced) return;

  ScrollTrigger.batch(artifacts, {
    start: 'top 88%',
    once: true,
    interval: 0.12,
    onEnter: (batch) =>
      gsap.fromTo(
        batch,
        { opacity: 0, scale: 0.94, y: 26 },
        {
          opacity: 1,
          scale: 1,
          y: 0,
          duration: 1.1,
          ease: EASE.out,
          stagger: 0.12,
          overwrite: true,
          clearProps: 'transform',
        },
      ),
  });

  if (!page.fine) return;

  artifacts.forEach((art) => {
    const move = (event: PointerEvent) => {
      const rect = art.getBoundingClientRect();
      const x = ((event.clientX - rect.left) / rect.width) * 100;
      const y = ((event.clientY - rect.top) / rect.height) * 100;
      art.style.setProperty('--mx', `${x.toFixed(1)}%`);
      art.style.setProperty('--my', `${y.toFixed(1)}%`);
    };
    page.on(art, 'pointermove', move as EventListener, { passive: true });
  });
}
