'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { MENU, OFFERS, clock, offerDefaults, offerOpen, offerQuote, type Offer } from '@dhaulagiri/core';
import { iso, isoKey } from '@/lib/pic';
import { useCurrency } from './Providers';
import '../app/food.css';

const item = (slug: string) => MENU.find(m => m.slug === slug)!;
const short = (slug: string) => item(slug).name.replace(' Thakali Thali', '').replace(' Momo', '');

/**
 * One meal deal. The guest picks what goes in it and sees three figures: the deal price, what the same things
 * cost bought separately (added up from the menu, never typed in), and the saving in rupees.
 * No timers, no "only a few left": nothing here hurries anyone.
 */
function DealCard({ offer }: { offer: Offer }) {
  const { money } = useCurrency();
  const [picks, setPicks] = useState(() => offerDefaults(offer));
  /** Known only in the browser, so the page is the same for everyone until it has loaded. */
  const [open, setOpen] = useState<boolean | null>(null);
  useEffect(() => { if (!offer.hours) return; const tick = () => setOpen(offerOpen(offer)); tick(); const t = setInterval(tick, 60000); return () => clearInterval(t); }, [offer]);
  const q = offerQuote(offer, picks);
  if (!q) return null;
  const seen = new Set<string>();
  const art = picks.filter(s => { const k = isoKey(s); if (seen.has(k)) return false; seen.add(k); return true; }).slice(0, 3);
  return (
    <article className="deal" aria-labelledby={`deal-${offer.id}`}>
      <div className="deal-art" aria-hidden="true">
        <span className="deal-off">{q.percentOff}% off</span>
        {art.map(s => { const p = iso(s, '200px'); return p ? <img key={isoKey(s)} className={p.width < p.height * 0.9 ? 'tall' : undefined} {...p} alt="" loading="lazy" fetchPriority="low" decoding="async" /> : null; })}
      </div>
      <div className="deal-body">
        <p className="np" lang="ne">{offer.nameNe}</p>
        <h3 id={`deal-${offer.id}`}>{offer.name}</h3>
        <p className="deal-line">{offer.line}</p>
        {offer.choices.map((c, ci) => c.options.length > 1 && (
          <div key={c.label} className="deal-choice" role="group" aria-label={c.label}>
            <span>{c.label}</span>
            <span className="deal-opts">{c.options.map(s => <button key={s} type="button" aria-pressed={picks[ci] === s} onClick={() => setPicks(v => v.map((x, k) => (k === ci ? s : x)))}>{short(s)}</button>)}</span>
          </div>))}
        {offer.hours && <p className="deal-hours"><b>{clock(offer.hours.from)} to {clock(offer.hours.to)}</b> only{open === null ? '' : open ? ' · on now at the hotel' : ' · not on at the moment'}</p>}
        <p className="deal-price" aria-live="polite">
          <s><span className="sr">Bought separately </span>{money(q.regularNpr)}</s>
          <strong><span className="sr">Deal price </span>{money(q.dealNpr)}</strong>
          <span className="deal-pct">Save {q.percentOff}%</span>
        </p>
        <p className="deal-sum">That is {money(q.savingNpr)} less than buying them separately.{offer.status === 'sample' && <span className="tag" title="Not yet agreed by the hotel">Proposed offer</span>}</p>
      </div>
    </article>
  );
}

/** The meal deals, with how they work said plainly underneath. */
export function Offers({ as: H = 'h2' }: { as?: 'h2' | 'h3' }) {
  return (
    <section className="deals" id="deals" aria-labelledby="deals-h">
      <header className="deals-head">
        <p className="eyebrow">Meal deals</p>
        <H id="deals-h">Eat together, pay a little less.</H>
        <p>One price for the lot. Choose what goes in, and see exactly what you save.</p>
      </header>
      <div className="deals-grid">{OFFERS.map(o => <DealCard key={o.id} offer={o} />)}</div>
      <div className="deals-how">
        <p><b>How it works.</b> Tell our staff the name of the deal when you order. The crossed-out price is what the same things cost bought separately today, added up from the menu, so the saving is always the real one. Times are hotel time in Nepal.
          {OFFERS.some(o => o.status === 'sample') && <> Deals marked &ldquo;proposed&rdquo; are not on sale yet: the hotel has still to agree them.</>}</p>
        <Link className="pill" href="/table">Book a table</Link>
      </div>
    </section>
  );
}
