import { GREETING } from './i18n.ts';

/** The family advert (assets/media/ad.mp4): timed captions shared by the website and the app. */
export interface AdvertCaption { at: number; ne: string; en: string }
export const ADVERT_CAPTIONS: AdvertCaption[] = [
  { at: 0, ne: GREETING.devanagari, en: `${GREETING.latin}. Welcome, from our family.` },
  { at: 4, ne: 'खाना तयार छ', en: 'Your plate is ready.' },
  { at: 8, ne: 'सबैलाई स्वागत छ', en: 'Everyone is welcome at our table.' },
  { at: 12, ne: 'शुद्ध थकाली खाना', en: 'Pure Thakali food, cooked by us.' },
  { at: 14.2, ne: 'एक्लै नआउनुहोस्', en: "Don't come alone." },
];
export const ADVERT_DESCRIPTION = 'Hotel Dhaulagiri advert: our family greets you at the door, serves a thali, pours for a table of relatives, then a close view of the plate.';
/** Index of the caption showing at a given time in seconds. */
export function captionAt(seconds: number): number {
  let i = 0;
  ADVERT_CAPTIONS.forEach((c, k) => { if (seconds >= c.at) i = k; });
  return i;
}
