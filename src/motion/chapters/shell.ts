import type { PageMotion } from '../lifecycle';

const PAGE_FOR_PATH: Record<string, string> = {
  '/': 'home',
  '/about/': 'about',
  '/about': 'about',
  '/work/': 'work',
  '/work': 'work',
  '/contact/': 'contact',
  '/contact': 'contact',
};

function pageLabel(pathname: string): string {
  if (PAGE_FOR_PATH[pathname]) return PAGE_FOR_PATH[pathname];
  if (pathname.startsWith('/work/')) return 'work detail';
  return 'page';
}

function navActive(link: string, pathname: string): boolean {
  if (link === '/') return pathname === '/';
  return pathname === link || pathname === link.replace(/\/$/, '') || pathname.startsWith(link);
}

function updateNav(): void {
  const pathname = location.pathname;
  document.querySelectorAll<HTMLAnchorElement>('a[href]').forEach((link) => {
    const href = link.getAttribute('href') ?? '';
    if (!['/', '/about/', '/work/', '/contact/'].includes(href)) return;
    if (navActive(href, pathname)) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });

  const nav = document.querySelector<HTMLElement>('[data-nav]');
  const pill = document.querySelector<HTMLElement>('[data-nav-pill]');
  const active = document.querySelector<HTMLAnchorElement>('.nav__link[aria-current="page"]');
  if (!nav || !pill) return;

  if (!active || window.innerWidth < 768) {
    nav.classList.remove('is-ready');
    return;
  }

  const navRect = nav.getBoundingClientRect();
  const linkRect = active.getBoundingClientRect();
  pill.style.width = `${Math.round(linkRect.width)}px`;
  pill.style.transform = `translateX(${Math.round(linkRect.left - navRect.left)}px)`;
  nav.classList.add('is-ready');
}

function announcePage(): void {
  const announcer = document.getElementById('route-announcer');
  if (!announcer) return;
  const label = pageLabel(location.pathname);
  announcer.textContent = `${label}. ${document.title}`;
}

async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const field = document.createElement('textarea');
    field.value = text;
    field.setAttribute('readonly', '');
    field.style.position = 'fixed';
    field.style.opacity = '0';
    document.body.appendChild(field);
    field.select();
    let ok = false;
    try {
      ok = document.execCommand('copy');
    } catch {
      ok = false;
    }
    field.remove();
    return ok;
  }
}

function wireCopyButtons(page: PageMotion): void {
  page.on(document, 'click', (event) => {
    const target = event.target as HTMLElement | null;
    const button = target?.closest<HTMLButtonElement>('[data-copy-email]');
    if (!button) return;
    event.preventDefault();

    const email = button.dataset.copyEmail ?? '';
    const label = button.querySelector<HTMLElement>('[data-copy-label]');
    const original = label?.dataset.idle ?? label?.textContent ?? '';
    if (label) label.dataset.idle = original;

    void copyText(email).then((ok) => {
      if (!ok) {
        window.location.href = `mailto:${email}`;
        return;
      }
      button.classList.add('is-copied');
      if (label) label.textContent = button.dataset.copiedLabel ?? 'Copied';
      window.setTimeout(() => {
        button.classList.remove('is-copied');
        if (label) label.textContent = original;
      }, 1800);
    });
  });
}

export function initShell(page: PageMotion): void {
  updateNav();
  announcePage();
  wireCopyButtons(page);

  const navEl = document.querySelector<HTMLElement>('[data-nav]');
  const syncScrolled = () => {
    navEl?.classList.toggle('is-scrolled', window.scrollY > 40);
  };
  syncScrolled();
  page.on(window, 'scroll', syncScrolled, { passive: true });

  const relayout = () => updateNav();
  page.on(window, 'resize', relayout);
  page.on(window, 'pageshow', relayout);
  document.fonts?.ready.then(relayout).catch(() => undefined);
  window.setTimeout(relayout, 400);
}
