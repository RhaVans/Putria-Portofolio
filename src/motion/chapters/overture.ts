import type { PageMotion } from '../lifecycle';
import { stopScroll, startScroll } from '../scroll';

const SEEN_KEY = 'po-intro';

export default function initOverture(el: HTMLElement, page: PageMotion): void {
  const { gsap } = page;
  const enter = el.querySelector<HTMLButtonElement>('[data-overture-enter]');
  const root = document.documentElement;

  const done = () => {
    try {
      sessionStorage.setItem(SEEN_KEY, 'seen');
    } catch {
      /* storage can be blocked */
    }
  };

  if (page.reduced) {
    el.remove();
    root.classList.remove('overture-open');
    done();
    document.dispatchEvent(new CustomEvent('po:overture-exit'));
    return;
  }

  if (root.classList.contains('no-overture')) {
    el.remove();
    startScroll();
    document.dispatchEvent(new CustomEvent('po:overture-exit'));
    return;
  }

  root.classList.add('overture-open');
  stopScroll();

  const main = document.getElementById('main');
  const nav = document.querySelector<HTMLElement>('[data-nav]');
  const tabbar = document.querySelector<HTMLElement>('[data-tabbar]');
  const inertTargets = [main, nav, tabbar].filter((node): node is HTMLElement => Boolean(node));
  inertTargets.forEach((node) => {
    node.setAttribute('inert', '');
    node.style.visibility = 'hidden';
  });
  const revealPage = () => {
    inertTargets.forEach((node) => {
      node.style.visibility = '';
    });
  };

  enter?.focus({ preventScroll: true });

  let closing = false;

  const close = () => {
    if (closing) return;
    closing = true;
    done();
    Array.from(el.children).forEach((child) => {
      (child as HTMLElement).style.visibility = 'hidden';
    });
    revealPage();
    document.dispatchEvent(new CustomEvent('po:overture-exit'));

    gsap.to(el, {
      clipPath: 'inset(0 0 100% 0)',
      duration: 0.9,
      ease: 'power3.inOut',
      onComplete: () => {
        el.remove();
        root.classList.remove('overture-open');
        inertTargets.forEach((node) => node.removeAttribute('inert'));
        startScroll();
        main?.focus({ preventScroll: true });
      },
    });
  };

  page.on(enter ?? el, 'click', close);
  page.on(el, 'click', (event) => {
    if (event.target === el) close();
  });
  page.on(document, 'keydown', (event) => {
    if (event.key === 'Escape' || event.key === 'Enter' || event.key === ' ') {
      if (root.contains(document.activeElement) || event.key === 'Escape') {
        event.preventDefault();
        close();
      }
    }
  });
  page.on(window, 'wheel', close, { passive: true, once: true } as AddEventListenerOptions);
  page.on(window, 'touchstart', close, { passive: true, once: true });

  // Exit once the real paint is ready — never longer than 2.2s, never sooner than 0.9s.
  const start = performance.now();
  const ready: Promise<unknown>[] = [document.fonts?.ready ?? Promise.resolve()];
  const portrait = document.querySelector<HTMLImageElement>('[data-hero-portrait]');
  if (portrait?.decode) {
    ready.push(
      portrait.decode().catch(() => undefined),
    );
  }

  const minimum = new Promise((resolve) => window.setTimeout(resolve, 950));
  const maximum = new Promise((resolve) => window.setTimeout(resolve, 2300));

  Promise.race([Promise.all(ready).then(() => minimum), maximum]).then(() => {
    if (closing) return;
    const elapsed = performance.now() - start;
    if (elapsed < 900) {
      window.setTimeout(close, 900 - elapsed);
    } else {
      close();
    }
  });
}
