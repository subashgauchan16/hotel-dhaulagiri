'use client';
import Link from 'next/link';
import { useState } from 'react';
import { CATEGORIES, GREETING, MENU } from '@dhaulagiri/core';
import { Price } from './Price';

/** The menu as a book: one leaf per section, turned with the buttons, a tap on the page, or the arrow keys. */
export function MenuBook() {
  const leaves = ['cover', ...CATEGORIES.map(c => c.id), 'end'] as const;
  const [p, setP] = useState(0);
  const last = leaves.length - 1;
  const go = (n: number) => setP(Math.max(0, Math.min(last, n)));
  return (
    <section className="mbook" aria-label="Menu book" onKeyDown={e => { if (e.key === 'ArrowRight') go(p + 1); if (e.key === 'ArrowLeft') go(p - 1); }}>
      <div className="mbook-stage">
        {leaves.map((id, i) => {
          const cat = CATEGORIES.find(c => c.id === id);
          const hidden = i !== p;
          return (
            <article key={id} className={`leaf${i < p ? ' turned' : ''}${id === 'cover' ? ' cover' : ''}`} style={{ zIndex: leaves.length - i }} aria-hidden={hidden || undefined} inert={hidden}>
              {id === 'cover' && (<>
                <div className="band" />
                <p className="np" lang="ne">{GREETING.devanagari} · खाना खानुभयो?</p>
                <h2>The menu</h2>
                <p className="leaf-sub">Hotel Dhaulagiri · Pure Thakali kitchen</p>
                <button type="button" className="pill solid" onClick={() => go(1)}>Open the menu</button>
                <div className="band" />
              </>)}
              {cat && (<>
                <header><h2>{cat.name}</h2><p className="np" lang="ne">{cat.nameNe}</p></header>
                <ul className="lines">
                  {MENU.filter(m => m.category === cat.id).map(m => (
                    <li key={m.slug}><Link href={`/menu/${m.slug}`}>
                      <span className="line-name"><strong>{m.name}</strong><span className="np" lang="ne">{m.nameNe}</span></span>
                      <span className="dotline" aria-hidden="true" />
                      <Price npr={m.priceNpr} status={m.priceStatus} className="line-price" />
                      <span className="line-blurb">{m.blurb}{m.listing === 'sample' && <span className="tag">Proposed item</span>}</span>
                    </Link></li>))}
                </ul>
              </>)}
              {id === 'end' && (<>
                <h2>Make it yours</h2>
                <p className="leaf-sub">Start from a thali and add what you like, or keep a table for tonight.</p>
                <div className="row"><Link className="pill solid" href="/build">Build your thali</Link><Link className="pill dark" href="/table">Book a table</Link></div>
                <p className="np" lang="ne">फेरि भेटौंला।</p>
              </>)}
              <span className="folio" aria-hidden="true">{i === 0 ? '' : i}</span>
            </article>);
        })}
      </div>
      <div className="mbook-nav">
        <button type="button" className="pill" onClick={() => go(p - 1)} disabled={p === 0}>Back</button>
        <span aria-live="polite">Page {p + 1} of {leaves.length}</span>
        <button type="button" className="pill fill" onClick={() => go(p + 1)} disabled={p === last}>Turn page</button>
      </div>
    </section>
  );
}
