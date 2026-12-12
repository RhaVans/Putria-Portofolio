// Motion constants (§8.2). Every timing in the site resolves here.
export const DUR = {
  press: 0.12,
  hover: 0.22,
  reveal: 0.9,
  chapter: 1.2,
  page: 0.75,
  overture: 1.5,
} as const;

export const EASE = {
  out: 'expo.out',
  inOut: 'power3.inOut',
  soft: 'power2.out',
} as const;

export const SCRUB = 0.6;
export const STAGGER = {
  line: 0.08,
  word: 0.02,
  tile: 0.12,
  row: 0.06,
} as const;

// Route rank for directional transitions (T-1)
export const ROUTE_RANK: Record<string, number> = {
  '/': 0,
  '/about/': 1,
  '/work/': 2,
  '/contact/': 3,
};
