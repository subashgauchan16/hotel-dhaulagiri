'use client';
import { useEffect, useMemo, useState } from 'react';
import { AMENITIES, FLOORS, HOTEL, ROOM_TYPES, bookingMessage, quote, roomTypeOf, services, type BookingRequest, type RoomTypeId } from '@dhaulagiri/core';
import { useCurrency } from './Providers';
import { pic } from '@/lib/pic';

const iso = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

export function BookingForm() {
  const { money, currency } = useCurrency();
  const [type, setType] = useState<RoomTypeId>('twin');
  const [room, setRoom] = useState<number | null>(null);
  const [checkIn, setIn] = useState(''); const [checkOut, setOut] = useState('');
  const [guests, setGuests] = useState(2); const [name, setName] = useState(''); const [phone, setPhone] = useState('');
  const [free, setFree] = useState<number[] | null>(null);
  const [error, setError] = useState(''); const [slip, setSlip] = useState(''); const [copied, setCopied] = useState('');

  useEffect(() => { const t = new Date(); setIn(iso(new Date(+t + 864e5))); setOut(iso(new Date(+t + 2 * 864e5))); }, []);
  useEffect(() => { if (checkIn && checkOut) services.rooms.availability(checkIn, checkOut).then(r => setFree(r.ok ? r.data.free : [])); }, [checkIn, checkOut]);

  const t = ROOM_TYPES.find(x => x.id === type)!;
  const q = useMemo(() => (checkIn && checkOut ? quote({ roomType: type, checkIn, checkOut }) : null), [type, checkIn, checkOut]);

  async function submit(e: React.FormEvent) {
    e.preventDefault(); setSlip(''); setCopied('');
    if (!room) return setError('Tap a room number first.');
    const req: BookingRequest = { roomType: type, room, checkIn, checkOut, guests, name, phone };
    const res = await services.rooms.request(req);
    if (!res.ok) return setError(res.error + '.');
    setError(''); setSlip(bookingMessage(req) + (currency === 'NPR' || !q ? '' : ` (about ${money(q.totalNpr)})`));
  }

  return (
    <form className="book" id="book" onSubmit={submit} noValidate>
      <h2>Request a room</h2>
      <div className="types" role="group" aria-label="Room size">
        {ROOM_TYPES.map(rt => (
          <button key={rt.id} type="button" className="type" aria-pressed={rt.id === type} onClick={() => { setType(rt.id); if (room && roomTypeOf(room)?.id !== rt.id) setRoom(null); }}>
            <img {...pic(rt.image, '(min-width: 760px) 320px, 70vw')} alt={`${rt.name} room with ${rt.beds} bed${rt.beds > 1 ? 's' : ''}, pale blue walls and an attached bathroom.`} loading="lazy" />
            <span className="type-body"><strong>{rt.name}</strong><span lang="ne" className="np">{rt.nameNe}</span>
              <small>{rt.beds} bed{rt.beds > 1 ? 's' : ''} · sleeps {rt.sleeps} · {rt.rooms.length} rooms</small>
              <span className="price sm">{money(rt.priceNpr)} <i>a night</i> <span className="tag">Sample price</span></span></span>
          </button>
        ))}
      </div>
      <p className="amen">{AMENITIES.map(a => <span key={a}>{a}</span>)}<span>In every room</span></p>
      <div className="fields">
        <label htmlFor="in">Check in<input id="in" type="date" value={checkIn} min={iso(new Date())} onChange={e => { setIn(e.target.value); if (checkOut <= e.target.value) setOut(iso(new Date(Date.parse(e.target.value) + 864e5))); }} required /></label>
        <label htmlFor="out">Check out<input id="out" type="date" value={checkOut} min={checkIn} onChange={e => setOut(e.target.value)} required /></label>
        <label htmlFor="guests">Guests<input id="guests" type="number" min={1} max={5} value={guests} onChange={e => setGuests(+e.target.value)} required /></label>
        <label htmlFor="name">Your name<input id="name" type="text" autoComplete="name" value={name} onChange={e => setName(e.target.value)} required /></label>
        <label htmlFor="phone">Phone or WhatsApp<input id="phone" type="tel" autoComplete="tel" value={phone} onChange={e => setPhone(e.target.value)} required /></label>
      </div>
      <div>
        <p className="eyebrow dark">Pick a {t.name.toLowerCase()} room</p>
        {free === null ? <div className="skeleton" aria-busy="true" aria-label="Loading rooms" /> : (
          <div className="floors">
            {FLOORS.map(f => (
              <div className="floor" key={f.label}><span>{f.label}</span><div>
                {f.rooms.map(n => { const rt = roomTypeOf(n)!; const wrong = rt.id !== type; const taken = !free.includes(n);
                  return <button key={n} type="button" className="rm" aria-pressed={n === room} disabled={wrong || taken} onClick={() => setRoom(n)}
                    aria-label={`Room ${n}, ${rt.beds} bed${rt.beds > 1 ? 's' : ''}${taken ? ', taken in the demo data' : ''}`}>{n}<small>{taken ? 'demo: taken' : `${rt.beds} bed${rt.beds > 1 ? 's' : ''}`}</small></button>; })}
              </div></div>
            ))}
          </div>)}
        <p className="fine dark">Availability shown here is demonstration data. The hotel confirms what is really free.</p>
      </div>
      <div className="sum">
        <span>{q && room ? `Room ${room} · ${t.name} · ${q.nights} night${q.nights > 1 ? 's' : ''} × ${money(t.priceNpr)}` : q ? 'Now pick a room' : 'Check out must be after check in'}</span>
        <span className="price">{q && room ? money(q.totalNpr) : ''}</span>
        <small>You pay at the hotel in Nepali rupees. Other currencies are estimates.</small>
      </div>
      <p className="err" role="alert">{error}</p>
      <button className="pill solid" type="submit">Create booking request</button>
      {slip && (
        <div className="slip">
          <pre>{slip}</pre>
          <div className="row"><button type="button" className="pill dark" onClick={() => navigator.clipboard.writeText(slip).then(() => setCopied('Copied. Paste it into a message to the hotel.'), () => setCopied('Could not copy. Select the text and copy it.'))}>Copy request</button><span>{copied}</span></div>
          <p>This is a request, not a confirmed booking. Nothing has been sent. Call or message the hotel with it: {HOTEL.phones.map(p => p.label).join(', ')}.</p>
        </div>)}
    </form>
  );
}
