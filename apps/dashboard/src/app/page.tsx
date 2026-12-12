import { ALL_ROOMS, DEMO_INVENTORY, DEMO_OCCUPIED, DEMO_ORDERS, DEMO_RESERVATIONS, DEMO_REVENUE, DEMO_TODAY } from '@dhaulagiri/core';
import { Bars, PageHead, Stat, Status, lineText, rs } from '@/components/ui';

export default function Overview() {
  const today = DEMO_REVENUE.at(-1)!, yesterday = DEMO_REVENUE.at(-2)!;
  const open = DEMO_ORDERS.filter(o => !['served', 'paid'].includes(o.status));
  const arrivals = DEMO_RESERVATIONS.filter(r => r.checkIn === DEMO_TODAY && r.status !== 'checked-in');
  const departures = DEMO_RESERVATIONS.filter(r => r.checkOut === DEMO_TODAY);
  const low = DEMO_INVENTORY.filter(i => i.onHand <= i.reorderAt);
  const max = Math.max(...DEMO_REVENUE.map(d => d.diningNpr + d.roomsNpr));
  return (
    <>
      <PageHead title="Today" sub={`Saturday 12 December 2026 · lunch service`} />
      <div className="stats">
        <Stat label="Revenue so far today" value={rs(today.diningNpr + today.roomsNpr)} note={`Yesterday closed at ${rs(yesterday.diningNpr + yesterday.roomsNpr)}`} />
        <Stat label="Rooms occupied" value={`${DEMO_OCCUPIED.length} of ${ALL_ROOMS.length}`} note={`${Math.round((DEMO_OCCUPIED.length / ALL_ROOMS.length) * 100)}% occupancy`} />
        <Stat label="Open orders" value={String(open.length)} note={`${open.filter(o => o.status === 'new').length} not started`} tone={open.some(o => o.status === 'new') ? 'warn' : undefined} />
        <Stat label="Stock to reorder" value={String(low.length)} note={low.map(i => i.name).join(', ') || 'Nothing low'} tone={low.length ? 'warn' : 'good'} />
      </div>
      <div className="grid2">
        <section className="panel"><h2>Needs attention</h2>
          <ul className="list">
            {open.map(o => <li key={o.id}><Status tone={o.status === 'new' ? 'new' : o.status === 'ready' ? 'good' : 'busy'}>{o.status}</Status><span><strong>{o.table ?? 'Takeaway'}</strong> {lineText(o)}</span><time>{o.placedAt}</time></li>)}
            {arrivals.map(r => <li key={r.id}><Status tone={r.status === 'requested' ? 'warn' : 'new'}>{r.status === 'requested' ? 'to confirm' : 'arriving'}</Status><span><strong>Room {r.room}</strong> {r.name}, {r.guests} guest{r.guests > 1 ? 's' : ''}</span><time>today</time></li>)}
            {departures.map(r => <li key={r.id + 'd'}><Status tone="done">checking out</Status><span><strong>Room {r.room}</strong> {r.name}</span><time>today</time></li>)}
          </ul></section>
        <section className="panel"><h2>Last seven days</h2>
          <Bars max={max} data={DEMO_REVENUE.map(d => ({ label: d.date.slice(8), a: d.diningNpr, b: d.roomsNpr }))} />
          <p className="legend"><i className="a" /> Dining <i className="b" /> Rooms · tallest bar {rs(max)}</p></section>
      </div>
    </>
  );
}
