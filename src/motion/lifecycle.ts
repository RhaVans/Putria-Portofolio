import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import type Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true });

export { gsap, ScrollTrigger };

type Handler = EventListenerOrEventListenerObject;

const cleanups: Array<() => void> = [];

/** Listen and remember, so astro:before-swap can remove it. */
export function on(
  target: EventTarget,
  type: string,
  handler: Handler,
  options?: AddEventListenerOptions | boolean,
): void {
  target.addEventListener(type, handler, options);
  cleanups.push(() => target.removeEventListener(type, handler, options));
}

export function addCleanup(fn: () => void): void {
  cleanups.push(fn);
}

export function runCleanups(): void {
  while (cleanups.length) cleanups.pop()?.();
}

export interface PageMotion {
  root: HTMLElement;
  gsap: typeof gsap;
  ScrollTrigger: typeof ScrollTrigger;
  on: typeof on;
  addCleanup: typeof addCleanup;
  lenis: Lenis | null;
  reduced: boolean;
  fine: boolean;
  mobile: boolean;
  short: boolean;
  /** Fires page-scoped callbacks after images/fonts settle. */
  settle: (fn: () => void) => void;
}

export function makePage(root: HTMLElement, lenis: Lenis | null): PageMotion {
  return {
    root,
    gsap,
    ScrollTrigger,
    on,
    addCleanup,
    lenis,
    reduced: window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    fine: window.matchMedia('(hover: hover) and (pointer: fine)').matches,
    mobile: window.matchMedia('(max-width: 767px)').matches,
    short: window.matchMedia('(max-height: 520px)').matches,
    settle: (fn) => {
      requestAnimationFrame(() => {
        document.fonts?.ready.then(fn).catch(fn);
      });
    },
  };
}
