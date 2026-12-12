'use client';
import { useRef } from 'react';
import { TIERS, type Member } from '@dhaulagiri/core';

/** A burgundy card with a gold foil sheen that follows the pointer. */
export function MembershipCard({ member }: { member: Member }) {
  const ref = useRef<HTMLDivElement>(null);
  const tier = TIERS.find(t => t.id === member.tier)!;
  const move = (e: React.PointerEvent) => {
    const el = ref.current; if (!el) return; const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
    el.style.setProperty('--mx', `${x * 100}%`); el.style.setProperty('--my', `${y * 100}%`);
    el.style.setProperty('--rx', `${(0.5 - y) * 10}deg`); el.style.setProperty('--ry', `${(x - 0.5) * 14}deg`);
  };
  const rest = () => { const el = ref.current; if (!el) return; el.style.setProperty('--rx', '0deg'); el.style.setProperty('--ry', '0deg'); };
  return (
    <div className="card-wrap">
      <div ref={ref} className="mcard" onPointerMove={move} onPointerLeave={rest} role="img" aria-label={`${tier.name} membership card for ${member.name}, ${member.visits} visits`}>
        <div className="mcard-band" />
        <div className="mcard-top"><span className="eyebrow">Hotel Dhaulagiri</span><span className="np" lang="ne">{tier.nameNe}</span></div>
        <div className="mcard-tier">{tier.name}<small>{tier.meaning}</small></div>
        <div className="mcard-bottom"><span>{member.name}</span><span className="num">{member.id}</span></div>
        <div className="mcard-foil" />
      </div>
    </div>
  );
}
