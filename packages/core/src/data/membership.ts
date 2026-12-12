import type { Member, Reward, Tier } from '../types.ts';

/** Tiers move with visits, not with money spent: recognition, not pressure. */
export const TIERS: Tier[] = [
  { id: 'pahuna', name: 'Pahuna', nameNe: 'पाहुना', meaning: 'Guest', fromVisits: 0 },
  { id: 'saathi', name: 'Saathi', nameNe: 'साथी', meaning: 'Friend', fromVisits: 5 },
  { id: 'pariwar', name: 'Pariwar', nameNe: 'परिवार', meaning: 'Family', fromVisits: 15 },
];
/** Sample rewards for the prototype. The hotel decides the real ones. */
export const REWARDS: Reward[] = [
  { id: 'tea', title: 'Chiya on the house', detail: 'A cup of milk tea with any thali.', stamps: 3 },
  { id: 'thali', title: 'A thali, our treat', detail: 'Any thali, after ten visits.', stamps: 10 },
  { id: 'late', title: 'Late check-out', detail: 'Keep the room until 2 pm, when the room is free.', stamps: 6 },
];
export function tierFor(visits: number): Tier { return [...TIERS].reverse().find(t => visits >= t.fromVisits)!; }
export function nextTier(visits: number): { tier: Tier; visitsToGo: number } | null {
  const n = TIERS.find(t => t.fromVisits > visits); return n ? { tier: n, visitsToGo: n.fromVisits - visits } : null;
}
/** Demonstration member. Not a real customer. */
export const DEMO_MEMBER: Member = {
  id: 'HD-0001', name: 'Demo Guest', since: '2026-03', visits: 7, stamps: 7, tier: 'saathi',
  history: [
    { date: '2026-12-02', kind: 'dining', note: 'Mutton thali for two' },
    { date: '2026-11-14', kind: 'stay', note: 'Twin room, 2 nights' },
    { date: '2026-10-21', kind: 'dining', note: 'Veg thali' },
  ],
};
