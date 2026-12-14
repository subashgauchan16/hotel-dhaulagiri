import type { Provenance } from '../types.ts';
import { MENU } from './menu.ts';

/** Build your own thali: a confirmed thali as the base, plus extras. */
export interface ThaliExtra {
  id: string; name: string; nameNe: string; gloss: string;
  priceNpr: number; priceStatus: Provenance; listing: Provenance;
  /** Colour of the little bowl drawn for it. */
  tint: string; max: number;
}

/** The three thalis and their prices are confirmed. */
export const THALI_BASES = MENU.filter(m => m.category === 'thali');

/** Every extra and its price is a proposal for the kitchen to confirm, change or remove. */
export const THALI_EXTRAS: ThaliExtra[] = [
  { id: 'ghee', name: 'Ghee on the rice', nameNe: 'घिउ', gloss: 'A spoon of clarified butter, melted over hot rice', priceNpr: 40, priceStatus: 'sample', listing: 'sample', tint: '#e8c35a', max: 2 },
  { id: 'dhindo', name: 'Dhindo instead of rice', nameNe: 'ढिँडो', gloss: 'Buckwheat or millet, stirred thick, the old Thak Khola staple', priceNpr: 50, priceStatus: 'sample', listing: 'sample', tint: '#7a5a43', max: 1 },
  { id: 'gundruk', name: 'Gundruk', nameNe: 'गुन्द्रुक', gloss: 'Fermented greens, sour and sharp', priceNpr: 40, priceStatus: 'sample', listing: 'sample', tint: '#5d6b2f', max: 2 },
  { id: 'timur-achar', name: 'Timur achar', nameNe: 'टिमुरको अचार', gloss: 'Tomato pickle with Himalayan pepper', priceNpr: 30, priceStatus: 'sample', listing: 'sample', tint: '#b8402e', max: 2 },
  { id: 'dahi', name: 'Extra curd', nameNe: 'दही', gloss: 'A second bowl of dahi', priceNpr: 40, priceStatus: 'sample', listing: 'sample', tint: '#f4efe4', max: 2 },
  { id: 'papad', name: 'Extra papad', nameNe: 'पापड', gloss: 'One more crisp lentil wafer', priceNpr: 20, priceStatus: 'sample', listing: 'sample', tint: '#d9a94e', max: 3 },
];

export type ExtraPicks = Record<string, number>;

export function thaliTotal(baseSlug: string, picks: ExtraPicks, plates = 1): number {
  const base = THALI_BASES.find(b => b.slug === baseSlug);
  if (!base) return 0;
  const extras = THALI_EXTRAS.reduce((sum, e) => sum + e.priceNpr * Math.min(Math.max(picks[e.id] ?? 0, 0), e.max), 0);
  return (base.priceNpr + extras) * Math.max(plates, 1);
}

/** A note the guest can show or send to staff. It is never sent by the app or the site. */
export function thaliNote(baseSlug: string, picks: ExtraPicks, plates = 1): string {
  const base = THALI_BASES.find(b => b.slug === baseSlug);
  if (!base) return '';
  const extras = THALI_EXTRAS.filter(e => (picks[e.id] ?? 0) > 0).map(e => `  + ${e.name}${picks[e.id]! > 1 ? ` x${Math.min(picks[e.id]!, e.max)}` : ''} (Rs ${e.priceNpr}, sample price)`);
  return [
    'My thali at Hotel Dhaulagiri',
    `${plates} x ${base.name} (Rs ${base.priceNpr})`,
    ...extras,
    `Estimated total: Rs ${thaliTotal(baseSlug, picks, plates).toLocaleString('en')}`,
  ].join('\n');
}
