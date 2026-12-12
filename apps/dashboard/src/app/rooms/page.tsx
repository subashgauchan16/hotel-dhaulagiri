import type { Metadata } from 'next';
import { DEMO_OCCUPIED, DEMO_RESERVATIONS, DEMO_TODAY, FLOORS, roomTypeOf } from '@dhaulagiri/core';
import { PageHead, Status } from '@/components/ui';

export const metadata: Metadata = { title: 'Rooms' };

export default function Rooms() {
  const arriving = DEMO_RESERVATIONS.filter(r => r.checkIn === DEMO_TODAY).map(r => r.room);
  const leaving = DEMO_RESERVATIONS.filter(r => r.checkOut === DEMO_TODAY).map(r => r.room);
  return (
    <>
      <PageHead title="Rooms" sub="17 rooms across three floors. Bed counts per room number are assumed until the hotel confirms them." />
      <div className="panel">
        {FLOORS.map(f => (
          <div key={f.label} className="floor"><h2>{f.label}</h2><div className="rooms">
            {f.rooms.map(n => { const t = roomTypeOf(n)!; const occ = DEMO_OCCUPIED.includes(n); const state = leaving.includes(n) ? 'leaving' : arriving.includes(n) ? 'arriving' : occ ? 'occupied' : 'free';
              return <div key={n} className={`room ${state}`}><strong>{n}</strong><span>{t.beds} bed{t.beds > 1 ? 's' : ''}</span><Status tone={state === 'free' ? 'good' : state === 'occupied' ? 'busy' : state === 'arriving' ? 'new' : 'done'}>{state}</Status></div>; })}
          </div></div>
        ))}
      </div>
    </>
  );
}
