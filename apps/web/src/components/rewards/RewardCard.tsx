'use client';
import { useId, useState } from 'react';
import { services, type Reward, type RewardState } from '@dhaulagiri/core';
import { RewardDetails } from './RewardDetails';
import { pic } from '@/lib/pic';

const STATUS = { redeemed: 'Enjoyed', available: 'Ready for you', locked: '' } as const;

/** One reward, led by its picture. It can be ready, still locked, or already enjoyed. */
export function RewardCard({ reward, state, stamps, index }: { reward: Reward; state: RewardState; stamps: number; index: number }) {
  const [open, setOpen] = useState(false);
  const [answer, setAnswer] = useState('');
  const [busy, setBusy] = useState(false);
  const id = useId();
  const pct = Math.min(100, Math.round((stamps / reward.stamps) * 100));
  async function use() {
    setBusy(true);
    const res = await services.loyalty.redeem(reward.id);
    setBusy(false);
    setAnswer(res.ok ? `Your code is ${res.data.code}. Show it to our staff.` : 'Redeeming is not connected yet, so nothing has been used. For now, show your card to our staff.');
  }
  return (
    <li className={`rcard is-${state.state}`} style={{ ['--d' as string]: `${index * 90}ms` }}>
      <div className="rcard-img">
        {reward.image ? <img {...pic(reward.image, '160px')} alt={reward.imageAlt ?? ''} loading="lazy" /> : <span className="rcard-noimg">Photo to come</span>}
        <span className="rcard-need">{reward.stamps} visits</span>
        {state.state === 'redeemed' && <span className="rcard-stamp" aria-hidden="true"><b>Enjoyed</b><i lang="ne">धन्यवाद</i></span>}
      </div>
      <div className="rcard-body">
        <p className="rcard-status">{state.state === 'locked' ? `${state.remaining} more visit${state.remaining === 1 ? '' : 's'}` : STATUS[state.state]}</p>
        <h3>{reward.title}</h3>
        <p className="rcard-detail">{reward.detail}</p>
        {state.state === 'locked' && <span className="rcard-bar" role="progressbar" aria-label={`${stamps} of ${reward.stamps} visits`} aria-valuemin={0} aria-valuemax={reward.stamps} aria-valuenow={stamps}><i style={{ width: `${pct}%` }} /></span>}
        <div className="rcard-actions">
          {state.state === 'available' && <button type="button" className="rw-btn" disabled={busy} onClick={use}>{busy ? 'One moment' : 'Use this reward'}</button>}
          <button type="button" className="rw-link" aria-expanded={open} aria-controls={id} onClick={() => setOpen(o => !o)}>{open ? 'Hide details' : 'Details'}</button>
        </div>
        <p className="rcard-answer" role="status">{answer}</p>
        <RewardDetails id={id} open={open} reward={reward} state={state} stamps={stamps} />
      </div>
    </li>
  );
}
