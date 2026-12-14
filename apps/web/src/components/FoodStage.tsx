'use client';
import Link from 'next/link';
import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import { MENU, foodAssets, type MenuItem } from '@dhaulagiri/core';
import { iso } from '@/lib/pic';
import { DhakaBand, Motif } from './Heritage';
import { Price } from './Price';
import '../app/food.css';

/** The large word behind the dish. Defaults to the first word of its name. */
const WORD: Record<string, string> = { 'raksi-glass': 'Raksi', 'raksi-bottle': 'Raksi', 'milk-tea': 'Chiya', 'gorkha-strong': 'Gorkha' };
const word = (m: MenuItem) => WORD[m.slug] ?? m.name.replace(' Thakali Thali', '').split(/[ ,]/)[0]!;
const short = (m: MenuItem) => m.name.replace(' Thakali Thali', '').replace('Local Raksi, ', 'Raksi, ');

type Slot = 'c' | 'n' | 'p' | 'hn' | 'hp';
/** Where a dish sits for the dish now in the middle: the middle, the next place, the previous place, or out of sight on either side. */
const slotOf = (i: number, active: number, n: number): Slot => {
  const k = ((i - active) % n + n) % n;
  return k === 0 ? 'c' : k === 1 ? 'n' : k === n - 1 ? 'p' : k <= n / 2 ? 'hn' : 'hp';
};

/**
 * A food showcase: one dish or drink in the middle, cut out of its photograph and set on a dark table, with its
 * neighbours waiting at the sides. Choosing another moves the whole row along, so the next one is brought to the
 * middle as the last is drawn away.
 *
 * Technically this is photographic 2.5D: flat cut-out pictures moved with CSS transforms and perspective, each over
 * its own shadow, with a little steam on hot dishes and a light that follows the pointer. It is not a 3D model and
 * nothing turns. Pictures come from the food asset list, so replacing a photograph changes nothing here.
 */
export function FoodStage({ slugs, variant = 'plates', as: H = 'h2', kicker, title, lede, start, label, actions }: {
  slugs: string[]; variant?: 'plates' | 'drinks'; as?: 'h1' | 'h2'; kicker: string; title: ReactNode; lede?: string; start?: string; label: string;
  actions: (m: MenuItem) => ReactNode;
}) {
  const DISHES = slugs.map(s => MENU.find(m => m.slug === s)).filter((m): m is MenuItem => !!m && !!iso(m.slug));
  const n = DISHES.length;
  const first = Math.max(0, DISHES.findIndex(d => d.slug === start));
  const [active, setActive] = useState(first);
  const [dir, setDir] = useState(1);
  const [moved, setMoved] = useState(false);
  /** With three dishes, the one leaving at one side comes back in at the other: it is hidden while it crosses. */
  const [wrap, setWrap] = useState<number | null>(null);
  /** null until we know: a stage that starts below the fold waits, then serves its dish when scrolled to. */
  const [served, setServed] = useState<boolean | null>(null);
  const [live, setLive] = useState(true);
  const [warm, setWarm] = useState(false);
  const [lit, setLit] = useState(false);
  const root = useRef<HTMLElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const down = useRef<{ x: number; y: number } | null>(null);
  const fine = useRef(false);
  const at = useRef(first);
  const Sub = H === 'h1' ? 'h2' : 'h3';

  const show = useCallback((to: number, d: number) => {
    const from = at.current; if (to === from) return;
    at.current = to; setDir(d); setActive(to); setMoved(true); setWarm(true);
    if (n === 3) { setWrap(d > 0 ? (from - 1 + n) % n : (from + 1) % n); clearTimeout(timer.current); timer.current = setTimeout(() => setWrap(null), 1000); }
  }, [n]);
  const go = (to: number) => { const from = at.current; const fwd = ((to - from) % n + n) % n; show(to, fwd <= n / 2 ? 1 : -1); };
  const step = (d: number) => show((at.current + d + n) % n, d);

  useEffect(() => {
    const el = root.current; if (!el) return;
    fine.current = window.matchMedia('(hover: hover) and (pointer: fine)').matches && !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    // The neighbouring dishes are fetched only after the page has finished loading and the browser is idle,
    // so they never compete with the first one.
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
  const rest = () => { const el = root.current; if (!el) return; el.style.setProperty('--tx', '0'); el.style.setProperty('--ty', '0'); el.style.setProperty('--lift', '0'); down.current = null; };
  const dragEnd = (e: React.PointerEvent) => {
    const s = down.current; down.current = null; if (!s) return;
    const dx = e.clientX - s.x, dy = e.clientY - s.y;
    if (Math.abs(dx) > 44 && Math.abs(dx) > Math.abs(dy) * 1.3) step(dx < 0 ? 1 : -1);
  };
  const keys = (e: React.KeyboardEvent) => { if (e.key === 'ArrowRight') { e.preventDefault(); step(1); } else if (e.key === 'ArrowLeft') { e.preventDefault(); step(-1); } };

  if (!n) return null;
  const cur = DISHES[active]!;
  const sizes = variant === 'drinks' ? '(min-width: 960px) 300px, 50vw' : '(min-width: 960px) 56vw, 96vw';
  return (
    <section ref={root} className={`tstage tstage-${variant} on-dark`} aria-label={label} onPointerEnter={() => setWarm(true)} onFocus={() => setWarm(true)} data-moved={moved} data-served={served === null ? undefined : served} data-live={live}
      style={{ ['--d' as string]: dir, ['--glow' as string]: cur.accent }}>
      <span className="tstage-glow" aria-hidden="true" />
      <div className="tstage-in">
        <header className="tstage-head">
          <p className="tstage-kick"><Motif size={18} />{kicker}</p>
          <H>{title}</H>
          {lede && <p className="tstage-lede">{lede}</p>}
        </header>

        <div className="tstage-plate" onPointerMove={move} onPointerLeave={rest} onPointerDown={e => { down.current = { x: e.clientX, y: e.clientY }; }} onPointerUp={dragEnd} onPointerCancel={() => { down.current = null; }}>
          <div className="tstage-words" aria-hidden="true">
            {DISHES.map((d, i) => { const s = slotOf(i, active, n); return <span key={d.slug} className={s === 'c' ? 'on' : s === 'p' || s === 'hp' ? 'was' : 'next'}>{word(d)}</span>; })}
          </div>
          {DISHES.map((d, i) => {
            const slot = slotOf(i, active, n), on = slot === 'c';
            if (!on && !warm) return null;
            if (!on && slot !== 'n' && slot !== 'p' && !moved) return null;
            const p = iso(d.slug, sizes)!; const a = foodAssets(d.slug);
            return (
              <div key={d.slug} className={`tplate s-${slot}${i === wrap ? ' wrap' : ''}${i !== first ? ' late' : ''}`} aria-hidden={!on}
                style={{ ['--sc' as string]: a?.stageScale ?? 1, ['--ar' as string]: p.width / p.height }} onClick={on ? undefined : () => go(i)}>
                <div className="tplate-tilt">
                  <span className="tplate-shadow" />
                  <img {...p} alt={on ? (a?.alt ?? d.name) : ''} fetchPriority={i === first ? 'high' : undefined} loading={i === first ? 'eager' : 'lazy'} decoding="async" draggable={false} />
                  {lit && on && <span className="tplate-sheen" style={{ ['--m' as string]: `url(${p.src})` }} />}
                </div>
                {on && a?.steam && <span className="steam"><i style={{ ['--x' as string]: 8, ['--sw' as string]: -18, ['--dl' as string]: '0s' }} /><i style={{ ['--x' as string]: 34, ['--sw' as string]: 14, ['--dl' as string]: '-2.3s' }} /><i style={{ ['--x' as string]: 56, ['--sw' as string]: -8, ['--dl' as string]: '-4.4s' }} /></span>}
              </div>
            );
          })}
          <div className="tnav">
            <button type="button" aria-label="Previous" onClick={() => step(-1)}><span aria-hidden="true">←</span></button>
            <span className="tnav-count" aria-hidden="true">{active + 1} / {n}</span>
            <button type="button" aria-label="Next" onClick={() => step(1)}><span aria-hidden="true">→</span></button>
            <span className="tnav-hint" aria-hidden="true">Drag or swipe</span>
          </div>
        </div>

        <div className="tstage-dishes">
          {DISHES.map((d, i) => (
            <article key={d.slug} className={`tdish${i === active ? ' on' : ''}`} aria-hidden={i !== active} inert={i !== active}>
              <p className="np" lang="ne">{d.nameNe}</p>
              <Sub>{d.name}</Sub>
              <p className="tdish-blurb">{d.blurb}</p>
              <Price npr={d.priceNpr} status={d.priceStatus} className="price tdish-price" />
              <div className="row">{actions(d)}</div>
            </article>
          ))}
        </div>

        <div className={`tpick${n > 4 ? ' many' : ''}`} role="group" aria-label={`Choose: ${label}`} onKeyDown={keys}>
          {DISHES.map((d, i) => { const t = iso(d.slug, '72px')!; return (
            <button key={d.slug} type="button" aria-pressed={i === active} onClick={() => go(i)}>
              <span className="tpick-ph"><img src={`/media/food/${d.slug}-200.webp`} width={t.width} height={t.height} alt="" loading="lazy" decoding="async" /></span>
              <strong>{short(d)}</strong><Price npr={d.priceNpr} status="confirmed" className="price xs" />
            </button>); })}
        </div>
        <p className="sr" aria-live="polite">{cur.name}</p>
      </div>
      <DhakaBand level="trim-b" />
    </section>
  );
}

/** The signature thali showcase. */
export function ThaliStage(props: { as?: 'h1' | 'h2'; kicker: string; title: ReactNode; lede?: string; start?: string }) {
  return <FoodStage {...props} slugs={['chicken-thali', 'mutton-thali', 'veg-thali']} start={props.start ?? 'chicken-thali'} label="Our thalis"
    actions={d => <><Link className="pill fill" href={`/menu/${d.slug}`}>What is on the plate</Link><Link className="pill" href="/build">Build your thali</Link><Link className="pill" href="/table">Book a table</Link></>} />;
}

/** The drinks showcase: the kettle and the house first, then the cold bottles. */
export function DrinkStage(props: { as?: 'h1' | 'h2'; kicker: string; title: ReactNode; lede?: string }) {
  return <FoodStage {...props} variant="drinks" slugs={['milk-tea', 'raksi-glass', 'raksi-bottle', 'gorkha-strong', 'tuborg', 'cola', 'fanta', 'sprite']} start="milk-tea" label="Drinks"
    actions={d => <><Link className="pill fill" href={`/menu/${d.slug}`}>About this drink</Link><Link className="pill" href="/table">Book a table</Link></>} />;
}
