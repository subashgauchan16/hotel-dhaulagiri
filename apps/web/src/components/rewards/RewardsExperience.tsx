'use client';
import { useCallback, useEffect, useRef, useState } from 'react';
import { REWARDS, TIERS, services, withVisits, type Member, type TierId } from '@dhaulagiri/core';
import { HeritageBand, Ornament } from './HeritagePattern';
import { MembershipCard } from './MembershipCard';
import { MembershipCelebration } from './MembershipCelebration';
import { MembershipJourney } from './MembershipJourney';
import { RewardCollection } from './RewardCollection';
import { RewardsEmptyState, RewardsSkeleton } from './RewardsEmptyState';
import { VisitProgress } from './VisitProgress';

type Load = { status: 'loading' } | { status: 'none'; reason: string } | { status: 'ready'; member: Member };

/**
 * Everything below the hero. Reads the member from the loyalty service. `demo` adds a labelled control
 * for trying extra visits, so the card, journey and rewards can be seen changing before sign-in exists.
 */
export function RewardsExperience({ demo }: { demo: boolean }) {
  const [load, setLoad] = useState<Load>({ status: 'loading' });
  const [visits, setVisits] = useState<number | null>(null);
  const [preview, setPreview] = useState<TierId | null>(null);
  const [cele, setCele] = useState<TierId | null>(null);
  const lastTier = useRef<TierId | null>(null);

  useEffect(() => { let live = true; services.loyalty.member().then(r => { if (live) setLoad(r.ok ? { status: 'ready', member: r.data } : { status: 'none', reason: r.code === 'not_connected' ? 'Membership is not connected yet.' : 'We could not read your membership just now.' }); }); return () => { live = false; }; }, []);

  const base = load.status === 'ready' ? load.member : null;
  const member = base ? (visits === null ? base : withVisits(base, visits)) : null;
  useEffect(() => {
    if (!member) return;
    const before = lastTier.current; lastTier.current = member.tier;
    if (before && before !== member.tier && TIERS.findIndex(t => t.id === member.tier) > TIERS.findIndex(t => t.id === before)) setCele(member.tier);
  }, [member]);
  const done = useCallback(() => setCele(null), []);

  if (load.status === 'loading') return <RewardsSkeleton />;
  if (!member || !base) return <RewardsEmptyState reason={load.status === 'none' ? load.reason : undefined} />;
  const step = (d: number) => { setPreview(null); setVisits(Math.max(0, Math.min(20, member.visits + d))); };

  return (
    <>
      <section className="rw-card-row" aria-label="Your membership">
        <div className="rw-card-col">
          {cele && <MembershipCelebration tier={TIERS.find(t => t.id === cele)!} onDone={done} />}
          <MembershipCard member={member} design={preview ?? undefined} />
          {preview && preview !== member.tier && <p className="rw-preview" role="status">Showing the {TIERS.find(t => t.id === preview)!.name} card. <button type="button" className="rw-link" onClick={() => setPreview(null)}>Back to yours</button></p>}
        </div>
        <VisitProgress visits={member.visits} />
      </section>

      {demo && (
        <aside className="rw-demo" aria-label="Demonstration">
          <p><b>Demonstration member.</b> Not a real guest. Membership opens when sign-in is connected. Try a visit to watch the card change:</p>
          <div className="rw-demo-ctl">
            <button type="button" aria-label="One visit fewer" disabled={member.visits === 0} onClick={() => step(-1)}>−</button>
            <output aria-live="polite">{member.visits} visits</output>
            <button type="button" aria-label="One more visit" disabled={member.visits === 20} onClick={() => step(1)}>+</button>
            {visits !== null && visits !== base.visits && <button type="button" className="rw-link" onClick={() => { setVisits(null); setPreview(null); }}>Reset</button>}
          </div>
        </aside>)}

      <MembershipJourney visits={member.visits} previewTier={preview ?? member.tier} onPreview={t => { setPreview(t === member.tier ? null : t); document.querySelector('.rw-card-row')?.scrollIntoView({ behavior: 'smooth', block: 'start' }); }} />

      <RewardCollection rewards={REWARDS} member={member} />

      <section className="rw-how" aria-labelledby="how-h">
        <Ornament />
        <h2 id="how-h">How it works</h2>
        <ol>
          <li><b>Come as you are.</b> Eat with us or stay the night. Each time you come back is a visit.</li>
          <li><b>The card keeps count.</b> Five visits make you Saathi, a friend. Fifteen make you Pariwar, family.</li>
          <li><b>We say thank you.</b> Rewards open along the way. Show your card and they are yours.</li>
        </ol>
      </section>
      <HeritageBand className="rw-end" />
      <p className="rw-fine rw-credit">The village and mountain drawings and the tea picture were made with AI for this page. The woven band is our own pattern, drawn in the manner of Himalayan weaving.</p>
    </>
  );
}
