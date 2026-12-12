// Runtime capability flags (§8.1). Read through getters so a route swap
// never acts on a stale media-query result.

const mq = (query: string) => window.matchMedia(query);

const reducedMq = mq('(prefers-reduced-motion: reduce)');
const fineMq = mq('(hover: hover) and (pointer: fine)');
const mobileMq = mq('(max-width: 767px)');
const shortMq = mq('(max-height: 520px)');

type NetworkInformation = { saveData?: boolean; effectiveType?: string };

export const env = {
  get reduced() {
    return reducedMq.matches;
  },
  get fine() {
    return fineMq.matches;
  },
  get mobile() {
    return mobileMq.matches;
  },
  get short() {
    return shortMq.matches;
  },
  get saveData() {
    const conn = (navigator as Navigator & { connection?: NetworkInformation }).connection;
    return conn?.saveData === true;
  },
  get sky() {
    return import.meta.env.PUBLIC_SKY !== 'off';
  },
  get overture() {
    return import.meta.env.PUBLIC_OVERTURE !== 'off';
  },
  // Anything that would start a pin or a scrub is off here.
  get still() {
    return this.reduced || this.saveData;
  },
};
