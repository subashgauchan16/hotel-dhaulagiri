'use client';
import { TIERS, journeyFraction, journeyMessage, tierFor, type TierId } from '@dhaulagiri/core';
import { TierMilestone } from './TierMilestone';
import { useReveal } from './useReveal';

/** The three stages as one connected path, filled as far as the member has come. */
export function MembershipJourney({ visits, previewTier, onPreview }: { visits: number; previewTier: TierId | null; onPreview(t: TierId): void }) {
  const ref = useReveal<HTMLElement>();
  const now = tierFor(visits), at = TIERS.findIndex(t => t.id === now.id);
  const along = journeyFraction(visits) * (TIERS.length - 1);
  return (
    <section ref={ref} className="jr rv" aria-labelledby="jr-h">
      <h2 id="jr-h">Your journey with us</h2>
      <div className="jr-path">
        <ol className="jr-steps">
          {TIERS.map((t, i) => <TierMilestone key={t.id} tier={t} seg={i === TIERS.length - 1 ? null : Math.max(0, Math.min(1, along - i))} status={i < at ? 'done' : i === at ? 'current' : 'next'} toGo={Math.max(0, t.fromVisits - visits)} previewing={previewTier === t.id} onPreview={() => onPreview(t.id)} />)}
        </ol>
      </div>
      <p className="jr-msg" aria-live="polite">{journeyMessage(visits)}</p>
    </section>
  );
}
