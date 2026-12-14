'use client';
import { useEffect, useState } from 'react';
import { HOTEL, TABLES, TABLE_TIMES, tableMessage, validateTable, type TableRequest } from '@dhaulagiri/core';

const iso = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

/** Choose a date, a time and a table on a plan of the room. Makes a request to send to the hotel; books nothing. */
export function TableBooker() {
  const [date, setDate] = useState(''); const [today, setToday] = useState('');
  const [time, setTime] = useState<string>(TABLE_TIMES[4]);
  const [guests, setGuests] = useState(2);
  const [tableId, setTableId] = useState('');
  const [name, setName] = useState(''); const [phone, setPhone] = useState('');
  const [error, setError] = useState(''); const [slip, setSlip] = useState(''); const [copied, setCopied] = useState('');
  useEffect(() => { const t = iso(new Date()); setToday(t); setDate(t); }, []);
  const picked = TABLES.find(t => t.id === tableId);
  const setG = (n: number) => { setGuests(n); setSlip(''); if (picked && picked.seats < n) setTableId(''); };

  function submit(e: React.FormEvent) {
    e.preventDefault(); setSlip(''); setCopied('');
    const req: TableRequest = { date, time, guests, tableId, name, phone };
    const problems = validateTable(req, today);
    if (problems.length) return setError(problems[0] + '.');
    setError(''); setSlip(tableMessage(req));
  }
  return (
    <form className="book tbl" onSubmit={submit} noValidate>
      <h2>Request a table</h2>
      <div className="fields">
        <label htmlFor="t-date">Date<input id="t-date" type="date" value={date} min={today} onChange={e => { setDate(e.target.value); setSlip(''); }} required /></label>
        <div className="field"><span id="t-g">Guests</span>
          <span className="stepper big" role="group" aria-labelledby="t-g"><button type="button" aria-label="One guest fewer" disabled={guests === 1} onClick={() => setG(guests - 1)}>−</button><output aria-label={`${guests} guests`}>{guests}</output><button type="button" aria-label="One more guest" disabled={guests === 8} onClick={() => setG(guests + 1)}>+</button></span></div>
      </div>
      <div>
        <p className="eyebrow dark">Time <span className="tag">Sample sittings</span></p>
        <div className="times" role="group" aria-label="Time">{TABLE_TIMES.map(t => <button key={t} type="button" className="rm" aria-pressed={t === time} onClick={() => { setTime(t); setSlip(''); }}>{t}</button>)}</div>
      </div>
      <div>
        <p className="eyebrow dark">Pick a table <span className="tag">Sample floor plan</span></p>
        <div className="plan" role="group" aria-label="Tables">
          <span className="plan-door">Door · Prithvi Chowk</span><span className="plan-rec">Reception</span>
          {TABLES.map(t => { const small = t.seats < guests; return (
            <button key={t.id} type="button" className={`seat${t.round ? ' round' : ''}${t.area === 'cabin' ? ' cabin' : ''}`} style={{ left: `${t.x}%`, top: `${t.y}%`, width: `${t.w}%`, height: `${t.h}%` }}
              aria-pressed={t.id === tableId} disabled={small} onClick={() => { setTableId(t.id); setSlip(''); }}
              aria-label={`${t.area === 'cabin' ? 'The cabin' : 'Table ' + t.label}, seats ${t.seats}${small ? ', too small for your group' : ''}`}>
              <strong>{t.label}</strong><small>{t.seats} seats</small>
            </button>); })}
        </div>
        <p className="fine dark">This plan is a placeholder for the real room. The cabin beside reception, with the TV, seats the biggest groups. Tables too small for your group are greyed out.</p>
      </div>
      <div className="fields">
        <label htmlFor="t-name">Your name<input id="t-name" type="text" autoComplete="name" value={name} onChange={e => setName(e.target.value)} required /></label>
        <label htmlFor="t-phone">Phone or WhatsApp<input id="t-phone" type="tel" autoComplete="tel" value={phone} onChange={e => setPhone(e.target.value)} required /></label>
      </div>
      <div className="sum"><span>{picked ? `${picked.area === 'cabin' ? 'The cabin' : 'Table ' + picked.label} · ${guests} guest${guests > 1 ? 's' : ''} · ${date} at ${time}` : 'Now pick a table'}</span><span /><small>Requesting a table is free. The hotel replies to confirm.</small></div>
      <p className="err" role="alert">{error}</p>
      <button className="pill solid" type="submit">Create table request</button>
      {slip && (
        <div className="slip">
          <pre>{slip}</pre>
          <div className="row"><button type="button" className="pill dark" onClick={() => navigator.clipboard.writeText(slip).then(() => setCopied('Copied. Paste it into a message to the hotel.'), () => setCopied('Could not copy. Select the text and copy it.'))}>Copy request</button><span role="status">{copied}</span></div>
          <p>This is a request, not a confirmed table. Nothing has been sent. Call or message the hotel with it: {HOTEL.phones.map(p => p.label).join(', ')}.</p>
        </div>)}
    </form>
  );
}
