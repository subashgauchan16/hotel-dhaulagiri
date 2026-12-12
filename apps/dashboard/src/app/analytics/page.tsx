import type { Metadata } from 'next';
import { DEMO_ORDERS, DEMO_REVENUE, itemBySlug } from '@dhaulagiri/core';
import { Bars, PageHead, Stat, rs } from '@/components/ui';

export const metadata: Metadata = { title: 'Analytics' };

export default function Analytics() {
  const dining = DEMO_REVENUE.reduce((s, d) => s + d.diningNpr, 0), rooms = DEMO_REVENUE.reduce((s, d) => s + d.roomsNpr, 0);
  const max = Math.max(...DEMO_REVENUE.map(d => d.diningNpr + d.roomsNpr));
  const sold = new Map<string, number>();
  DEMO_ORDERS.forEach(o => o.lines.forEach(l => sold.set(l.slug, (sold.get(l.slug) ?? 0) + l.qty)));
  const top = [...sold.entries()].sort((a, b) => b[1] - a[1]); const topMax = top[0]?.[1] ?? 1;
  return (
    <>
      <PageHead title="Analytics" sub="6 to 12 December 2026" />
      <div className="stats">
        <Stat label="Seven-day revenue" value={rs(dining + rooms)} />
        <Stat label="Dining" value={rs(dining)} note={`${Math.round((dining / (dining + rooms)) * 100)}% of revenue`} />
        <Stat label="Rooms" value={rs(rooms)} note={`${Math.round((rooms / (dining + rooms)) * 100)}% of revenue`} />
        <Stat label="Best day" value={rs(max)} note="Friday 11 December" tone="good" />
      </div>
      <div className="grid2">
        <section className="panel"><h2>Revenue by day</h2><Bars max={max} data={DEMO_REVENUE.map(d => ({ label: d.date.slice(8), a: d.diningNpr, b: d.roomsNpr }))} /><p className="legend"><i className="a" /> Dining <i className="b" /> Rooms · tallest bar {rs(max)}</p></section>
        <section className="panel"><h2>Sold today</h2><ul className="hbars">{top.map(([slug, n]) => <li key={slug}><span>{itemBySlug(slug)?.name ?? slug}</span><div><i style={{ width: `${(n / topMax) * 100}%` }} /></div><strong>{n}</strong></li>)}</ul></section>
      </div>
    </>
  );
}
