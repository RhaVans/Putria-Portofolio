// Route choreography (§8.3): T-1 direction, T-2 shared work artifact,
// T-3 detail→detail, T-5 404 fade, T-7 reduced motion.

type Direction = 'forward' | 'backward' | 'morph' | 'detail' | 'fade' | 'none';

const rank = (pathname: string): number => {
  const p = pathname.endsWith('/') ? pathname : `${pathname}/`;
  switch (p) {
    case '/':
      return 0;
    case '/about/':
      return 1;
    case '/work/':
      return 2;
    case '/contact/':
      return 3;
    default:
      return p.startsWith('/work/') ? 2 : 4;
  }
};

const isWorkDetail = (pathname: string) =>
  pathname.startsWith('/work/') && pathname !== '/work/' && pathname !== '/work';

let originX = 0;
let originY = 0;
let originSet = false;

function setOrigin(x: number, y: number): void {
  originX = x;
  originY = y;
  originSet = true;
  document.documentElement.style.setProperty('--vt-x', `${Math.round(x)}px`);
  document.documentElement.style.setProperty('--vt-y', `${Math.round(y)}px`);
}

function centerOnActive(): void {
  const active = document.querySelector<HTMLElement>('[data-nav-active="true"]');
  const rect = active?.getBoundingClientRect();
  if (rect) {
    setOrigin(rect.left + rect.width / 2, rect.top + rect.height / 2);
  } else {
    setOrigin(window.innerWidth / 2, window.innerHeight * 0.35);
  }
}

function decide(from: string, to: string): Direction {
  if (to.includes('404')) return 'fade';
  const fromDetail = isWorkDetail(from);
  const toDetail = isWorkDetail(to);
  if (fromDetail && toDetail) return 'detail';
  if (toDetail && !fromDetail) return 'morph';
  if (fromDetail && !toDetail) return 'morph';
  const a = rank(from);
  const b = rank(to);
  if (a === b) return 'fade';
  return b > a ? 'forward' : 'backward';
}

let started = false;

export function initTransitions(): void {
  if (started) return;
  started = true;

  document.addEventListener(
    'pointerdown',
    (event) => {
      if (event.button !== 0) return;
      setOrigin(event.clientX, event.clientY);
    },
    { capture: true, passive: true },
  );

  document.addEventListener(
    'keydown',
    (event) => {
      if (event.key === 'Enter' && (event.target as HTMLElement | null)?.closest('a')) {
        centerOnActive();
      }
    },
    { capture: true },
  );

  document.addEventListener('astro:before-swap', (event) => {
    const swap = event as CustomEvent & { from?: URL; to?: URL };
    const from = new URL(swap.from?.href ?? location.href).pathname;
    const to = new URL(swap.to?.href ?? location.href).pathname;
    if (!originSet) centerOnActive();
    const direction = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      ? 'none'
      : decide(from, to);
    document.documentElement.dataset.vt = direction;
  });

  document.addEventListener('astro:after-swap', () => {
    // Route change announcement + focus (SPA nav is silent otherwise).
    const main = document.querySelector<HTMLElement>('#main');
    main?.focus({ preventScroll: true });
    const announcer = document.getElementById('route-announcer');
    if (announcer) {
      const page = document.body.dataset.page ?? 'page';
      announcer.textContent = `Navigated to ${page}. ${document.title}`;
    }
    originSet = false;
  });
}

initTransitions.done = false;
