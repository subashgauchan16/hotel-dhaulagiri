'use client';
import { useEffect } from 'react';
import type { Tier } from '@dhaulagiri/core';
import { HeritageBand } from './HeritagePattern';

const LINE: Record<string, string> = { pahuna: 'Welcome. You are our guest.', saathi: 'You are a friend of the house now.', pariwar: 'Welcome to the family.' };

/** A quiet moment when the member reaches a new tier: the band unrolls and a few woven diamonds drift down. */
export function MembershipCelebration({ tier, onDone }: { tier: Tier; onDone(): void }) {
  useEffect(() => { const t = setTimeout(onDone, 5200); return () => clearTimeout(t); }, [tier.id, onDone]);
  return (
    <div className={`cele cele-${tier.id}`} role="status">
      <div className="cele-fall" aria-hidden="true">{Array.from({ length: 14 }, (_, i) => <i key={i} style={{ ['--i' as string]: i }} />)}</div>
      <HeritageBand />
      <p><span lang="ne">{tier.nameNe}</span><b>{tier.name}</b>{LINE[tier.id]}</p>
      <button type="button" className="rw-link" onClick={onDone}>Close</button>
    </div>
  );
}
