import type { Lang } from './types.ts';

/** The Thakali greeting. Devanagari spelling still to be confirmed by the family. */
export const GREETING = { latin: 'Chajyalo', devanagari: 'छ्याजालो' } as const;

const STRINGS = {
  welcome: { en: 'Welcome', ne: 'स्वागत छ' },
  eaten: { en: 'Have you eaten?', ne: 'खाना खानुभयो?' },
  home: { en: 'Home', ne: 'गृह' }, dining: { en: 'Dining', ne: 'खाना' }, stay: { en: 'Stay', ne: 'बास' },
  rewards: { en: 'Rewards', ne: 'उपहार' }, profile: { en: 'Profile', ne: 'प्रोफाइल' },
  menu: { en: 'Menu', ne: 'मेनु' }, visit: { en: 'Find us', ne: 'ठेगाना' },
  likeHome: { en: 'Just like your own home.', ne: 'आफ्नै घर जस्तो।' },
  dontComeAlone: { en: "Don't come alone.", ne: 'एक्लै नआउनुहोस्।' },
  seeYou: { en: 'See you again.', ne: 'फेरि भेटौंला।' },
} as const;
export type StringKey = keyof typeof STRINGS;
export const t = (key: StringKey, lang: Lang = 'en'): string => STRINGS[key][lang];
