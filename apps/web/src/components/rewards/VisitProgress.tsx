'use client';
import { useEffect, useRef, useState } from 'react';
import { TIERS, nextTier } from '@dhaulagiri/core';

/** Counts up to a number when it changes. Jumps straight there when motion is reduced. */
function useCount(value: number) {
  const [n, setN] = useState(value); const from = useRef(value);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || from.current === value) { from.current = value; setN(value); return; }
    const a = from.current, t0 = performance.now(); let raf = 0;
    const step = (t: number) => { const k = Math.min(1, (t - t0) / 600); setN(Math.round(a + (value - a) * (1 - Math.pow(1 - k, 3)))); if (k < 1) raf = requestAnimationFrame(step); else from.current = value; };
    raf = requestAnimationFrame(step); return () => cancelAnimationFrame(raf);
  }, [value]);
  return n;
}

/** Visits so far, as a number and a row of beads, with what is left to the next tier. */
export function VisitProgress({ visits }: { visits: number }) {
  const top = TIERS[TIERS.length - 1]!.fromVisits, nt = nextTier(visits), shown = useCount(visits);
  const marks = TIERS.map(t => t.fromVisits);
  return (
    <section className="vp" aria-label="Your visits">
      <p className="vp-num"><b>{shown}</b> <span>visit{visits === 1 ? '' : 's'}</span></p>
      <div className="vp-beads" role="progressbar" aria-label={`${Math.min(visits, top)} of ${top} visits`} aria-valuemin={0} aria-valuemax={top} aria-valuenow={Math.min(visits, top)}>
        {Array.from({ length: top }, (_, i) => <i key={i} className={`${i < visits ? 'on' : ''}${marks.includes(i + 1) ? ' mark' : ''}${i === visits - 1 ? ' last' : ''}`} style={{ ['--i' as string]: i }} />)}
      </div>
      <p className="vp-next">{nt ? <><b>{nt.visitsToGo}</b> more to <em>{nt.tier.name}</em> <span lang="ne">{nt.tier.nameNe}</span></> : <>You are <em>family</em>. {visits} visits and counting.</>}</p>
    </section>
  );
}
