import type { Member, Reward, Tier } from '../types.ts';

/** Tiers move with visits, not with money spent: recognition, not pressure. */
export const TIERS: Tier[] = [
  { id: 'pahuna', name: 'Pahuna', nameNe: 'पाहुना', meaning: 'Guest', fromVisits: 0 },
  { id: 'saathi', name: 'Saathi', nameNe: 'साथी', meaning: 'Friend', fromVisits: 5 },
  { id: 'pariwar', name: 'Pariwar', nameNe: 'परिवार', meaning: 'Family', fromVisits: 15 },
];
/** Sample rewards for the prototype. The hotel decides the real ones. */
export const REWARDS: Reward[] = [
  { id: 'tea', title: 'Chiya on the house', detail: 'A cup of milk tea with any thali.', stamps: 3, image: 'chiya.jpg', imageAlt: 'A brass cup of milk tea steaming on a wooden table.' },
  { id: 'thali', title: 'A thali, our treat', detail: 'Any thali, after ten visits.', stamps: 10, image: 'thali-chicken.jpg', imageAlt: 'A Thakali thali: rice ringed by dal, curries, greens and pickles on a metal plate.' },
  { id: 'late', title: 'Late check-out', detail: 'Keep the room until 2 pm, when the room is free.', stamps: 6, image: 'room-2.jpg', imageAlt: 'A twin room with two made beds and pale blue walls.' },
];
export function tierFor(visits: number): Tier { return [...TIERS].reverse().find(t => visits >= t.fromVisits)!; }
export function nextTier(visits: number): { tier: Tier; visitsToGo: number } | null {
  const n = TIERS.find(t => t.fromVisits > visits); return n ? { tier: n, visitsToGo: n.fromVisits - visits } : null;
}
/** Demonstration member. Not a real customer. */
export const DEMO_MEMBER: Member = {
  id: 'HD-0001', name: 'Demo Guest', since: '2026-03', visits: 7, stamps: 7, tier: 'saathi', redeemed: ['tea'],
  history: [
    { date: '2026-12-02', kind: 'dining', note: 'Mutton thali for two' },
    { date: '2026-11-14', kind: 'stay', note: 'Twin room, 2 nights' },
    { date: '2026-10-21', kind: 'dining', note: 'Veg thali' },
  ],
};

export type RewardState = { state: 'redeemed' } | { state: 'available' } | { state: 'locked'; remaining: number };
/** Where a member stands with one reward: already used, ready to use, or how many visits short. */
export function rewardState(r: Reward, m: Pick<Member, 'stamps' | 'redeemed'>): RewardState {
  if (m.redeemed?.includes(r.id)) return { state: 'redeemed' };
  return m.stamps >= r.stamps ? { state: 'available' } : { state: 'locked', remaining: r.stamps - m.stamps };
}
/** How far along the journey a member is, 0 to 1, with the tiers spaced evenly along it. */
export function journeyFraction(visits: number): number {
  const v = Math.max(0, visits), last = TIERS.length - 1;
  for (let i = 0; i < last; i++) {
    const a = TIERS[i]!.fromVisits, b = TIERS[i + 1]!.fromVisits;
    if (v < b) return (i + (v - a) / (b - a)) / last;
  }
  return 1;
}
/** A line for the member about where they are with the hotel. */
export function journeyMessage(visits: number): string {
  const t = tierFor(visits), n = nextTier(visits);
  const more = n ? `${n.visitsToGo} more visit${n.visitsToGo === 1 ? '' : 's'}` : '';
  if (t.id === 'pahuna') return visits === 0 ? `Welcome. Your first visit starts the card, and ${more} make you a friend of the house.` : `Good to see you again. ${more} and you are Saathi, a friend of the house.`;
  if (t.id === 'saathi') return `You are a friend of the house now. ${more} and you are Pariwar: family.`;
  return 'You are family. There is always a place for you at our table.';
}
/** The same member after a different number of visits. Each visit also earns a stamp. For previews and tests. */
export function withVisits(m: Member, visits: number): Member {
  const v = Math.max(0, Math.round(visits));
  return { ...m, visits: v, stamps: Math.max(0, m.stamps + (v - m.visits)), tier: tierFor(v).id };
}
