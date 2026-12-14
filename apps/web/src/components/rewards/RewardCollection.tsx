'use client';
import { rewardState, type Member, type Reward } from '@dhaulagiri/core';
import { Ornament } from './HeritagePattern';
import { RewardCard } from './RewardCard';
import { useReveal } from './useReveal';

const ORDER = { available: 0, locked: 1, redeemed: 2 } as const;

/** Every reward: what is ready first, then what is coming, then what has been enjoyed. */
export function RewardCollection({ rewards, member }: { rewards: Reward[]; member: Member }) {
  const ref = useReveal<HTMLElement>();
  const rows = rewards.map(r => ({ r, s: rewardState(r, member) })).sort((a, b) => ORDER[a.s.state] - ORDER[b.s.state] || a.r.stamps - b.r.stamps);
  return (
    <section ref={ref} className="rc rv" aria-labelledby="rc-h">
      <div className="rc-head"><Ornament /><h2 id="rc-h">Your rewards</h2><p>Small thanks for coming back. Nothing to buy and no points to chase.</p></div>
      {rows.length === 0
        ? <p className="rw-empty-line">No rewards are set yet. They will appear here when the hotel adds them.</p>
        : <ul className="rc-list">{rows.map(({ r, s }, i) => <RewardCard key={r.id} reward={r} state={s} stamps={member.stamps} index={i} />)}</ul>}
      <p className="rw-fine">These rewards are samples until the hotel confirms them.</p>
    </section>
  );
}
