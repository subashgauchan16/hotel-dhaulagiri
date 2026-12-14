'use client';
import Link from 'next/link';
import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import { MENU, foodAssets } from '@dhaulagiri/core';
import { iso } from '@/lib/pic';
import { DhakaBand, Motif } from './Heritage';
import { Price } from './Price';
import '../app/food.css';

/** The thalis in the order they are brought to the table here. Names, prices and words come from the menu. */
const ORDER = ['chicken-thali', 'mutton-thali', 'veg-thali'];
const DISHES = ORDER.map(s => MENU.find(m => m.slug === s)!).filter(Boolean);
const short = (name: string) => name.replace(' Thakali Thali', '');

/**
 * The signature thali showcase: one large plate, cut out of its photograph, served onto a dark table.
 * Choosing another thali clears the plate away and brings the next one in.
 *
 * What this is, technically: photographic 2.5D. Each plate is a flat cut-out picture moved with CSS transforms,
 * with a separate shadow, a little steam and a light that follows the pointer. It is not a 3D model, and it
 * does not pretend to turn. Pictures come from the food asset list, so replacing a photograph changes nothing here.
 */
export function ThaliStage({ as: H = 'h2', kicker, title, lede, start = 'chicken-thali' }: { as?: 'h1' | 'h2'; kicker: string; title: ReactNode; lede?: string; start?: string }) {
  const first = Math.max(0, DISHES.findIndex(d => d.slug === start));
  const [active, setActive] = useState(first);
  const [leaving, setLeaving] = useState<number | null>(null);
  const [dir, setDir] = useState(1);
  const [moved, setMoved] = useState(false);
  /** null until we know: a stage that starts below the fold waits, then serves its plate when scrolled to. */
  const [served, setServed] = useState<boolean | null>(null);
  const [live, setLive] = useState(true);
  const [warm, setWarm] = useState(false);
  const [lit, setLit] = useState(false);
  const root = useRef<HTMLElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const down = useRef<{ x: number; y: number } | null>(null);
  const fine = useRef(false);
  const Sub = H === 'h1' ? 'h2' : 'h3';
  const n = DISHES.length;

  const at = useRef(first);
  const show = useCallback((to: number, d: number) => {
    const from = at.current; if (to === from) return;
    at.current = to; setDir(d); setLeaving(from); setActive(to); setMoved(true); setWarm(true);
    clearTimeout(timer.current); timer.current = setTimeout(() => setLeaving(null), 1300);
  }, []);
  const go = (to: number) => show(to, to > at.current ? 1 : -1);
  const step = (d: number) => show((at.current + d + n) % n, d);

  useEffect(() => {
    const el = root.current; if (!el) return;
    fine.current = window.matchMedia('(hover: hover) and (pointer: fine)').matches && !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    // The other plates are fetched only after the page has finished loading and the browser is idle,
    // so they never compete with the first plate.
    const w = window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number; cancelIdleCallback?: (id: number) => void };
    let idle = 0;
    const warmUp = () => { idle = w.requestIdleCallback ? w.requestIdleCallback(() => setWarm(true), { timeout: 5000 }) : w.setTimeout(() => setWarm(true), 3000); };
    if (document.readyState === 'complete') warmUp(); else window.addEventListener('load', warmUp, { once: true });
    const stop = () => { clearTimeout(timer.current); window.removeEventListener('load', warmUp); if (w.cancelIdleCallback) w.cancelIdleCallback(idle); else clearTimeout(idle); };
    if (!('IntersectionObserver' in window)) return stop;
    const startsBelow = el.getBoundingClientRect().top > window.innerHeight * 0.85;
    if (startsBelow) setServed(false);
    const io = new IntersectionObserver(es => es.forEach(e => { setLive(e.isIntersecting); if (e.intersectionRatio > 0.3) setServed(v => (v === false ? true : v)); }), { threshold: [0, 0.3] });
    io.observe(el);
    return () => { io.disconnect(); stop(); };
  }, []);

  const move = (e: React.PointerEvent) => {
    const el = root.current; if (!el || !fine.current || e.pointerType !== 'mouse') return;
    const r = e.currentTarget.getBoundingClientRect();
    el.style.setProperty('--tx', (((e.clientX - r.left) / r.width - 0.5) * 2).toFixed(3));
    el.style.setProperty('--ty', (((e.clientY - r.top) / r.height - 0.5) * 2).toFixed(3));
    el.style.setProperty('--lift', '1'); if (!lit) setLit(true);
  };
  const rest = () => { const el = root.current; if (!el) return; el.style.setProperty('--tx', '0'); el.style.setProperty('--ty', '0'); el.style.setProperty('--lift', '0'); };
  const swipeEnd = (e: React.PointerEvent) => {
    const s = down.current; down.current = null; if (!s) return;
    const dx = e.clientX - s.x, dy = e.clientY - s.y;
    if (Math.abs(dx) > 44 && Math.abs(dx) > Math.abs(dy) * 1.3) step(dx < 0 ? 1 : -1);
  };
  const keys = (e: React.KeyboardEvent) => { if (e.key === 'ArrowRight') { e.preventDefault(); step(1); } else if (e.key === 'ArrowLeft') { e.preventDefault(); step(-1); } };

  const cur = DISHES[active]!;
  return (
    <section ref={root} className="tstage on-dark" aria-label="Our thalis" onPointerEnter={() => setWarm(true)} onFocus={() => setWarm(true)} data-moved={moved} data-served={served === null ? undefined : served} data-live={live}
      style={{ ['--d' as string]: dir }}>
      <div className="tstage-in">
        <header className="tstage-head">
          <p className="tstage-kick"><Motif size={18} />{kicker}</p>
          <H>{title}</H>
          {lede && <p className="tstage-lede">{lede}</p>}
        </header>

        <div className="tstage-plate" onPointerMove={move} onPointerLeave={rest} onPointerDown={e => { down.current = { x: e.clientX, y: e.clientY }; }} onPointerUp={swipeEnd} onPointerCancel={() => { down.current = null; }}>
          <div className="tstage-words" aria-hidden="true">
            {DISHES.map((d, i) => <span key={d.slug} className={i === active ? 'on' : i === leaving ? 'out' : ''}>{short(d.name)}</span>)}
          </div>
          {DISHES.map((d, i) => {
            const on = i === active, out = i === leaving;
            if (!on && !out && !warm) return null;
            const p = iso(d.slug, '(min-width: 960px) 56vw, 96vw'); const a = foodAssets(d.slug);
            if (!p) return null;
            return (
              <div key={d.slug} className={`tplate${on ? ' on' : out ? ' out' : ''}`} aria-hidden={!on}>
                <span className="tplate-shadow" />
                <div className="tplate-tilt">
                  <img {...p} alt={on ? (a?.alt ?? d.name) : ''} fetchPriority={i === first ? 'high' : undefined} loading={i === first ? 'eager' : 'lazy'} decoding="async" draggable={false} />
                  {lit && on && <span className="tplate-sheen" style={{ ['--m' as string]: `url(/media/food/${d.slug}-800.webp)` }} />}
                </div>
                {on && <span className="steam"><i style={{ ['--x' as string]: 8, ['--sw' as string]: -18, ['--dl' as string]: '0s' }} /><i style={{ ['--x' as string]: 34, ['--sw' as string]: 14, ['--dl' as string]: '-2.3s' }} /><i style={{ ['--x' as string]: 56, ['--sw' as string]: -8, ['--dl' as string]: '-4.4s' }} /></span>}
              </div>
            );
          })}
          <div className="tnav">
            <button type="button" aria-label="Previous thali" onClick={() => step(-1)}><span aria-hidden="true">←</span></button>
            <span className="tnav-count" aria-hidden="true">{active + 1} / {n}</span>
            <button type="button" aria-label="Next thali" onClick={() => step(1)}><span aria-hidden="true">→</span></button>
          </div>
        </div>

        <div className="tstage-dishes">
          {DISHES.map((d, i) => (
            <article key={d.slug} className={`tdish${i === active ? ' on' : ''}`} aria-hidden={i !== active} inert={i !== active}>
              <p className="np" lang="ne">{d.nameNe}</p>
              <Sub>{d.name}</Sub>
              <p className="tdish-blurb">{d.blurb}</p>
              <Price npr={d.priceNpr} status={d.priceStatus} className="price tdish-price" />
              <div className="row"><Link className="pill fill" href={`/menu/${d.slug}`}>What is on the plate</Link><Link className="pill" href="/build">Build your thali</Link><Link className="pill" href="/table">Book a table</Link></div>
            </article>
          ))}
        </div>

        <div className="tpick" role="group" aria-label="Choose a thali" onKeyDown={keys}>
          {DISHES.map((d, i) => { const t = iso(d.slug, '72px'); return (
            <button key={d.slug} type="button" aria-pressed={i === active} onClick={() => go(i)}>
              {t && <img src={`/media/food/${d.slug}-200.webp`} width={t.width} height={t.height} alt="" loading="lazy" decoding="async" />}
              <strong>{short(d.name)}</strong><Price npr={d.priceNpr} status={d.priceStatus} className="price xs" />
            </button>); })}
        </div>
        <p className="sr" aria-live="polite">{cur.name}</p>
      </div>
      <DhakaBand level="trim-b" />
    </section>
  );
}
