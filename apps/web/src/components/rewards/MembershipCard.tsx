'use client';
import { useEffect, useRef, useState } from 'react';
import { TIERS, nextTier, type Member, type TierId } from '@dhaulagiri/core';
import { ThakaliFlag } from '@/components/ThakaliFlag';
import { HeritageBand } from './HeritagePattern';
import { MembershipCardMaterial } from './MembershipCardMaterial';

const sinceText = (since: string) => { const [y, m] = since.split('-').map(Number); return y && m ? new Date(Date.UTC(y, m - 1, 1)).toLocaleDateString('en', { month: 'long', year: 'numeric', timeZone: 'UTC' }) : since; };

/**
 * The membership card. `design` picks which tier's card is drawn: the member's own by default,
 * or another tier's when previewing how the card will change.
 */
export function MembershipCard({ member, design }: { member: Member; design?: TierId }) {
  const own = member.tier, shown = design ?? own, preview = shown !== own;
  const tier = TIERS.find(t => t.id === shown)!;
  const nt = nextTier(member.visits);
  const ref = useRef<HTMLDivElement>(null);
  const [flipped, setFlipped] = useState(false);
  const fine = useRef(false);
  useEffect(() => { fine.current = window.matchMedia('(hover: hover) and (pointer: fine)').matches && !window.matchMedia('(prefers-reduced-motion: reduce)').matches; }, []);
  const move = (e: React.PointerEvent) => {
    const el = ref.current; if (!el || !fine.current) return; const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
    el.style.setProperty('--mx', `${x * 100}%`); el.style.setProperty('--my', `${y * 100}%`);
    el.style.setProperty('--rx', `${(0.5 - y) * 7}deg`); el.style.setProperty('--ry', `${(x - 0.5) * 9}deg`);
  };
  const rest = () => { const el = ref.current; if (!el) return; el.style.setProperty('--rx', '0deg'); el.style.setProperty('--ry', '0deg'); el.style.setProperty('--mx', '28%'); el.style.setProperty('--my', '18%'); };
  const pct = nt ? Math.round(((member.visits - TIERS.find(t => t.id === own)!.fromVisits) / (nt.tier.fromVisits - TIERS.find(t => t.id === own)!.fromVisits)) * 100) : 100;
  return (
    <div className="mc-wrap">
      <div ref={ref} className={`mc mc-${shown}`} onPointerMove={move} onPointerLeave={rest} key={shown}>
        <div className={`mc-inner${flipped ? ' flipped' : ''}`}>
          <section className="mc-face mc-front" aria-label={`${tier.name} membership card`} aria-hidden={flipped || undefined}>
            <MembershipCardMaterial tier={shown} />
            <HeritageBand vertical className="mc-strip" />
            <div className="mc-body">
              <p className="mc-brand"><b>Hotel Dhaulagiri</b><small><ThakaliFlag className="mc-flag" decorative />Pure Thakali · Pokhara</small></p>
              <p className="mc-who"><span className="mc-name">{member.name}</span><span className="mc-id">{member.id}</span></p>
              <p className="mc-tier"><span className="mc-tier-name">{tier.name}</span><em>{tier.meaning}</em><span className="mc-tier-ne" lang="ne">{tier.nameNe}</span></p>
              {preview
                ? <p className="mc-foot"><span>From <b>{tier.fromVisits}</b> visits</span><span className="mc-next">A preview of this card</span></p>
                : <div className="mc-foot"><span><b>{member.visits}</b> visit{member.visits === 1 ? '' : 's'}</span><span className="mc-next">{nt ? <>{nt.visitsToGo} more to <i>{nt.tier.name}</i></> : 'Always welcome'}</span>
                    <span className="mc-bar" role="progressbar" aria-label="Progress to the next tier" aria-valuemin={0} aria-valuemax={100} aria-valuenow={pct}><i style={{ width: `${pct}%` }} /></span></div>}
            </div>
          </section>
          <section className="mc-face mc-back" aria-label="Back of the card" aria-hidden={!flipped || undefined}>
            <MembershipCardMaterial tier={shown} />
            <div className="mc-back-body">
              <p className="mc-brand"><b>Hotel Dhaulagiri</b><small>Shivalaya Marga, Prithvi Chowk, Pokhara</small></p>
              <p className="mc-back-id">{member.id}</p>
              <p className="mc-back-note">Member since {sinceText(member.since)}.<br />Show this card to our staff when you visit.</p>
              <HeritageBand className="mc-back-band" />
            </div>
          </section>
        </div>
      </div>
      <button type="button" className="rw-link" aria-pressed={flipped} onClick={() => setFlipped(f => !f)}>{flipped ? 'Turn back to the front' : 'Turn the card over'}</button>
    </div>
  );
}
