import type { Provenance } from '../types.ts';
import { MENU } from './menu.ts';

/**
 * Meal deals: a few things bought together for less than they cost apart.
 *
 * Selling rules built into this file, so a page cannot break them by accident:
 *  - The "bought separately" figure is never typed in. It is added up from the menu prices at the moment the page
 *    is shown, so it can never be an inflated "was" price.
 *  - A deal is defined by its saving in rupees. The deal price is that true total minus the saving.
 *  - A deal may only use items whose prices the hotel has confirmed.
 *  - Every deal carries a status. 'sample' means proposed by the builder of the site and not yet agreed by the
 *    hotel; pages must say so wherever the deal is shown.
 *  - No deal has a deadline, a countdown or a stock count. Add one only if it is real.
 */
export interface OfferChoice { label: string; options: string[] }
export interface Offer {
  id: string; name: string; nameNe: string;
  /** One plain line saying what you get. */
  line: string;
  /** One item is picked from each choice. A choice with a single option is simply part of the deal. */
  choices: OfferChoice[];
  /** Rupees off the true total of the items picked. */
  savingNpr: number;
  status: Provenance;
}
const COLD = ['cola', 'fanta', 'sprite'];
export const OFFERS: Offer[] = [
  { id: 'thali-drink', name: 'Thali and a cold drink', nameNe: 'थाली र चिसो पेय', line: 'Any thali with a bottle of cola, Fanta or Sprite.',
    choices: [{ label: 'Thali', options: ['chicken-thali', 'mutton-thali', 'veg-thali'] }, { label: 'Drink', options: COLD }], savingNpr: 31, status: 'sample' },
  { id: 'momo-drink', name: 'Momo and a cold drink', nameNe: 'मःमः र चिसो पेय', line: 'A plate of momo with a bottle of cola, Fanta or Sprite.',
    choices: [{ label: 'Momo', options: ['chicken-momo', 'veg-momo'] }, { label: 'Drink', options: COLD }], savingNpr: 21, status: 'sample' },
  { id: 'share-two', name: 'Plates to share, for two', nameNe: 'दुई जनाका लागि', line: 'Fried chicken, french fries and two cold drinks.',
    choices: [{ label: 'Chicken', options: ['fried-chicken'] }, { label: 'Fries', options: ['french-fries'] }, { label: 'First drink', options: COLD }, { label: 'Second drink', options: COLD }], savingNpr: 81, status: 'sample' },
];
export interface OfferQuote { regularNpr: number; dealNpr: number; savingNpr: number }
const price = (slug: string) => MENU.find(m => m.slug === slug);
/** The first option of every choice. */
export const offerDefaults = (o: Offer): string[] => o.choices.map(c => c.options[0]!);
/**
 * What a deal costs for these picks (one per choice, in order), against the same things bought separately.
 * Returns null if a pick is not one of the options, an item is missing, or its price is not confirmed.
 */
export function offerQuote(o: Offer, picks: string[]): OfferQuote | null {
  if (picks.length !== o.choices.length) return null;
  let regularNpr = 0;
  for (let i = 0; i < picks.length; i++) {
    const item = price(picks[i]!);
    if (!o.choices[i]!.options.includes(picks[i]!) || !item || item.priceStatus !== 'confirmed') return null;
    regularNpr += item.priceNpr;
  }
  const savingNpr = Math.min(o.savingNpr, regularNpr);
  return { regularNpr, dealNpr: regularNpr - savingNpr, savingNpr };
}
/** The lowest price the deal can come to, for "from Rs …". */
export function offerFrom(o: Offer): number | null {
  const lows = o.choices.map(c => Math.min(...c.options.map(s => price(s)?.priceNpr ?? Infinity)));
  const regular = lows.reduce((a, b) => a + b, 0);
  return Number.isFinite(regular) ? regular - Math.min(o.savingNpr, regular) : null;
}
