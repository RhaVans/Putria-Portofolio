import { SplitText } from 'gsap/SplitText';
import { gsap } from './lifecycle';

gsap.registerPlugin(SplitText);

export type Split = SplitText;

/** Masked line split. Returns null when the text is a single line anyway. */
export function splitLines(el: HTMLElement): SplitText | null {
  return new SplitText(el, {
    type: 'lines',
    linesClass: 'split-line',
    mask: 'lines',
    aria: 'none',
    autoSplit: true,
  });
}

/** Word split used by the statement scrub (M-05). */
export function splitWords(el: HTMLElement): SplitText | null {
  return new SplitText(el, {
    type: 'words',
    wordsClass: 'split-word',
    aria: 'none',
    autoSplit: true,
  });
}
