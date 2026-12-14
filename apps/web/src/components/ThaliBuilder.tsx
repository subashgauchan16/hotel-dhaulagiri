'use client';
import { useState } from 'react';
import { THALI_BASES, THALI_EXTRAS, thaliNote, thaliTotal, type ExtraPicks } from '@dhaulagiri/core';
import { useCurrency } from './Providers';
import { pic } from '@/lib/pic';

/** Pick a thali, add extras, see the plate fill and the total add up. Makes a note; sends nothing. */
export function ThaliBuilder() {
  const { money } = useCurrency();
  const [base, setBase] = useState(THALI_BASES[1]!.slug);
  const [picks, setPicks] = useState<ExtraPicks>({});
  const [plates, setPlates] = useState(1);
  const [note, setNote] = useState(''); const [copied, setCopied] = useState('');
  const b = THALI_BASES.find(x => x.slug === base)!;
  const change = (id: string, d: number, max: number) => { setNote(''); setPicks(p => ({ ...p, [id]: Math.max(0, Math.min(max, (p[id] ?? 0) + d)) })); };
  const chosen = THALI_EXTRAS.filter(e => (picks[e.id] ?? 0) > 0);
  const total = thaliTotal(base, picks, plates);
  return (
    <div className="builder">
      <div className="plate-wrap">
        <div className="plate" role="img" aria-label={`${b.name}${chosen.length ? ' with ' + chosen.map(e => e.name.toLowerCase()).join(', ') : ''}`}>
          <img key={b.slug} {...pic(b.image, '(min-width: 900px) 420px, 70vw')} alt="" />
          {THALI_EXTRAS.map((e, i) => {
            const a = (-90 + i * (360 / THALI_EXTRAS.length)) * Math.PI / 180;
            const n = picks[e.id] ?? 0;
            return <span key={e.id} className={`bowl${n ? ' on' : ''}`} style={{ left: `${50 + 47 * Math.cos(a)}%`, top: `${50 + 47 * Math.sin(a)}%`, ['--tint' as string]: e.tint }}>{n > 1 ? <b>{n}</b> : null}</span>;
          })}
        </div>
        <p className="plate-cap"><span className="np" lang="ne">{b.nameNe}</span>{chosen.length ? ` + ${chosen.length} extra${chosen.length > 1 ? 's' : ''}` : ''}</p>
      </div>

      <div className="book builder-form">
        <h2>Build your thali</h2>
        <div>
          <p className="eyebrow dark">1 · Start with a thali</p>
          <div className="bases" role="group" aria-label="Thali">
            {THALI_BASES.map(t => (
              <button key={t.slug} type="button" className="base" aria-pressed={t.slug === base} onClick={() => { setBase(t.slug); setNote(''); }}>
                <img {...pic(t.image, '120px')} alt="" /><strong>{t.name.replace(' Thakali Thali', '')}</strong><span>{money(t.priceNpr)}</span>
              </button>))}
          </div>
        </div>
        <div>
          <p className="eyebrow dark">2 · Add extras <span className="tag">Proposed · sample prices</span></p>
          <ul className="extras">
            {THALI_EXTRAS.map(e => { const n = picks[e.id] ?? 0; return (
              <li key={e.id}>
                <span className="dot" style={{ background: e.tint }} aria-hidden="true" />
                <span className="extra-name"><strong>{e.name}</strong> <span className="np" lang="ne">{e.nameNe}</span><small>{e.gloss}</small></span>
                <span className="extra-price">{money(e.priceNpr)}</span>
                <span className="stepper">
                  <button type="button" aria-label={`Remove ${e.name}`} disabled={n === 0} onClick={() => change(e.id, -1, e.max)}>−</button>
                  <output aria-label={`${n} ${e.name}`}>{n}</output>
                  <button type="button" aria-label={`Add ${e.name}`} disabled={n >= e.max} onClick={() => change(e.id, 1, e.max)}>+</button>
                </span>
              </li>); })}
          </ul>
        </div>
        <div className="sum">
          <span className="plates">Plates
            <span className="stepper"><button type="button" aria-label="One plate fewer" disabled={plates === 1} onClick={() => { setPlates(plates - 1); setNote(''); }}>−</button><output aria-label={`${plates} plates`}>{plates}</output><button type="button" aria-label="One more plate" disabled={plates === 8} onClick={() => { setPlates(plates + 1); setNote(''); }}>+</button></span>
          </span>
          <span className="price" aria-live="polite">{money(total)}</span>
          <small>Thali prices are the hotel's. Extras and their prices are proposals until the kitchen confirms them. You pay at the hotel in Nepali rupees.</small>
        </div>
        <button type="button" className="pill solid" onClick={() => { setNote(thaliNote(base, picks, plates)); setCopied(''); }}>Write my order note</button>
        {note && (
          <div className="slip">
            <pre>{note}</pre>
            <div className="row"><button type="button" className="pill dark" onClick={() => navigator.clipboard.writeText(note).then(() => setCopied('Copied.'), () => setCopied('Could not copy. Select the text and copy it.'))}>Copy note</button><span role="status">{copied}</span></div>
            <p>Nothing has been ordered or sent. Show this note to our staff at the table.</p>
          </div>)}
      </div>
    </div>
  );
}
