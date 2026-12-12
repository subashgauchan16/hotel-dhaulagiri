import type { Metadata } from 'next';
import { DEMO_RESERVATIONS, ROOM_TYPES, quote } from '@dhaulagiri/core';
import { PageHead, Status, rs } from '@/components/ui';

export const metadata: Metadata = { title: 'Reservations' };
const tone = { requested: 'warn', confirmed: 'new', 'checked-in': 'busy', 'checked-out': 'done', cancelled: 'done' } as const;

export default function Reservations() {
  return (
    <>
      <PageHead title="Reservations" sub="Requests from the website and app arrive as “requested”. Reception confirms them by phone." />
      <div className="panel scroll"><table>
        <thead><tr><th>Ref</th><th>Guest</th><th>Room</th><th>Check in</th><th>Check out</th><th className="r">Guests</th><th className="r">Total</th><th>Status</th></tr></thead>
        <tbody>{DEMO_RESERVATIONS.map(r => { const q = quote(r); const t = ROOM_TYPES.find(x => x.id === r.roomType)!; return (
          <tr key={r.id}><td>{r.id}</td><td>{r.name}</td><td>{r.room} · {t.name}</td><td>{r.checkIn}</td><td>{r.checkOut}</td><td className="r">{r.guests}</td><td className="r">{q ? rs(q.totalNpr) : ''}</td><td><Status tone={tone[r.status]}>{r.status}</Status></td></tr>); })}</tbody>
      </table></div>
    </>
  );
}
