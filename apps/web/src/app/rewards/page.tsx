import type { Metadata } from 'next';
import { DEMO_MEMBER, REWARDS, TIERS, nextTier } from '@dhaulagiri/core';
import { MembershipCard } from '@/components/MembershipCard';

export const metadata: Metadata = { title: 'Rewards' };

export default function RewardsPage() {
  const m = DEMO_MEMBER, nt = nextTier(m.visits);
  return (
    <div className="page">
      <header className="page-head"><p className="np gold" lang="ne">पाहुना · साथी · परिवार</p><h1>Guest, then friend, then family.</h1>
        <p>We count visits, not money. Come back, and the card changes with you.</p></header>
      <div className="demo-note" role="note">Demonstration: this is a sample member. Membership opens when the app is connected.</div>
      <div className="rewards-grid">
        <MembershipCard member={m} />
        <div>
          <ol className="tiers">{TIERS.map(t => <li key={t.id} aria-current={t.id === m.tier}><span className="np" lang="ne">{t.nameNe}</span><strong>{t.name}</strong><small>{t.meaning} · from {t.fromVisits} visits</small></li>)}</ol>
          <div className="progress" role="progressbar" aria-valuemin={0} aria-valuemax={15} aria-valuenow={m.visits} aria-label="Visits towards the next tier"><i style={{ width: `${Math.min(100, (m.visits / 15) * 100)}%` }} /></div>
          <p>{m.visits} visits so far.{nt && ` ${nt.visitsToGo} more and you are ${nt.tier.name} (${nt.tier.meaning.toLowerCase()}).`}</p>
        </div>
      </div>
      <div className="band" />
      <h2>What a stamp can become</h2>
      <ul className="reward-list">{REWARDS.map(r => <li key={r.id}><span className="num">{r.stamps}</span><div><strong>{r.title}</strong><span>{r.detail}</span></div><span className="tag">Sample reward</span></li>)}</ul>
    </div>
  );
}
