import type { PageMotion } from '../lifecycle';
import { splitWords } from '../split';
import { EASE, SCRUB } from '../tokens';

export default function initAbout(el: HTMLElement, page: PageMotion): void {
  const { gsap } = page;
  const title = el.querySelector<HTMLElement>('[data-about-title]');
  const arch = el.querySelector<HTMLElement>('[data-about-arch]');
  const rim = el.querySelector<HTMLElement>('.about-intro__rim');
  const bio = el.querySelector<HTMLElement>('[data-about-bio]');
  const langBlock = page.root.querySelector<HTMLElement>('.fact--languages');

  if (page.reduced) return;

  const titleLines = title ? (Array.from(title.children) as HTMLElement[]) : [];
  if (titleLines.length) {
    gsap.set(titleLines, { clipPath: 'inset(0 0 100% 0)' });
    gsap.to(titleLines, {
      clipPath: 'inset(0 0 0% 0)',
      duration: 1.1,
      stagger: 0.09,
      ease: EASE.out,
    });
  }

  if (arch) {
    gsap.from(arch, {
      clipPath: 'inset(0 0 100% 0)',
      y: 26,
      duration: 1.3,
      ease: EASE.out,
    });
  }

  if (rim) {
    gsap.from(rim, {
      opacity: 0,
      x: -18,
      duration: 1.1,
      delay: 0.18,
      ease: EASE.out,
    });
  }

  let bioSplit = null;
  if (bio) {
    bioSplit = splitWords(bio);
    const words = bioSplit?.words ?? [];
    if (words.length) {
      const dim = getComputedStyle(bio).getPropertyValue('--word-dim').trim() || '#696776';
      const ink = getComputedStyle(bio).color;
      gsap.set(words, { opacity: 1, color: dim });
      gsap.to(words, {
        color: ink,
        ease: 'none',
        stagger: 0.02,
        scrollTrigger: {
          trigger: bio,
          start: 'top 84%',
          end: 'bottom 58%',
          scrub: SCRUB,
        },
      });
    }
  }

  if (langBlock) {
    const steps = Array.from(langBlock.querySelectorAll<HTMLElement>('.meter__step.is-on'));
    if (steps.length) {
      gsap.fromTo(
        steps,
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 0.55,
          stagger: 0.04,
          ease: 'power2.out',
          scrollTrigger: { trigger: langBlock, start: 'top 88%', once: true },
        },
      );
    }
  }

  page.addCleanup(() => {
    gsap.set(titleLines, { clearProps: 'clipPath' });
    bioSplit?.revert();
  });
}
