import type { Tier, TierId } from '@dhaulagiri/core';

/** Arrival is a doorway, friendship is tea shared, family is one plate for everyone. */
export function TierIcon({ tier }: { tier: TierId }) {
  const common = { viewBox: '0 0 32 32', width: 32, height: 32, fill: 'none', stroke: 'currentColor', strokeWidth: 1.6, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const, 'aria-hidden': true, focusable: false as const };
  if (tier === 'pahuna') return <svg {...common}><path d="M9 27V12a7 7 0 0 1 14 0v15" /><path d="M5 27h22" /><path d="M13 27V13.5a3 3 0 0 1 3-3h3.4V27" /><path d="M16.6 19.4h.1" strokeWidth="2.2" /></svg>;
  if (tier === 'saathi') return <svg {...common}><path d="M5 15h10v3.5a5 5 0 0 1-10 0z" /><path d="M17 15h10v3.5a5 5 0 0 1-10 0z" /><path d="M4 27h24" /><path d="M9 7c-1.3 1.7 1.3 2.6 0 4.4M22 7c-1.3 1.7 1.3 2.6 0 4.4" /></svg>;
  return <svg {...common}><circle cx="16" cy="16" r="12" /><circle cx="16" cy="18.5" r="4.2" /><circle cx="9.6" cy="12.4" r="2.2" /><circle cx="16" cy="9" r="2.2" /><circle cx="22.4" cy="12.4" r="2.2" /></svg>;
}

export type MilestoneStatus = 'done' | 'current' | 'next';

/** One stage of the journey: reached, where the member is now, or still ahead. */
/** `seg` is how much of the path from this stage to the next has been walked, 0 to 1; null for the last stage. */
export function TierMilestone({ tier, status, seg, toGo, previewing, onPreview }: { tier: Tier; status: MilestoneStatus; seg: number | null; toGo: number; previewing: boolean; onPreview(): void }) {
  return (
    <li className={`ms is-${status}`} aria-current={status === 'current' ? 'step' : undefined}>
      {seg !== null && <span className="ms-path" aria-hidden="true" style={{ ['--seg' as string]: seg }}><i /></span>}
      <span className="ms-icon"><TierIcon tier={tier.id} />{status === 'done' && <svg className="ms-check" viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><circle cx="8" cy="8" r="8" fill="var(--h-forest)" /><path d="M4.6 8.2l2.3 2.3 4.5-4.7" fill="none" stroke="var(--h-ivory)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>}</span>
      <span className="ms-text">
        <span className="ms-name">{tier.name} <span lang="ne">{tier.nameNe}</span></span>
        <span className="ms-mean"><em>{tier.meaning}</em> · {tier.fromVisits === 0 ? 'from your first visit' : `from ${tier.fromVisits} visits`}</span>
        <span className="ms-status">{status === 'done' ? 'Reached' : status === 'current' ? 'You are here' : `${toGo} visit${toGo === 1 ? '' : 's'} to go`}</span>
        <button type="button" className="rw-link" aria-pressed={previewing} onClick={onPreview}>{previewing ? 'Showing this card' : 'See this card'}</button>
      </span>
    </li>
  );
}
