import { formatMoney, itemBySlug, type Order } from '@dhaulagiri/core';

export const rs = (n: number) => formatMoney(n);
export const orderTotal = (o: Order) => o.lines.reduce((s, l) => s + (itemBySlug(l.slug)?.priceNpr ?? 0) * l.qty, 0);
export const lineText = (o: Order) => o.lines.map(l => `${l.qty} × ${itemBySlug(l.slug)?.name ?? l.slug}`).join(', ');

export function Stat({ label, value, note, tone }: { label: string; value: string; note?: string; tone?: 'warn' | 'good' }) {
  return <div className={`stat ${tone ?? ''}`}><span>{label}</span><strong>{value}</strong>{note && <small>{note}</small>}</div>;
}
export function Status({ children, tone }: { children: React.ReactNode; tone: 'new' | 'busy' | 'good' | 'done' | 'warn' }) {
  return <span className={`status ${tone}`}>{children}</span>;
}
export function PageHead({ title, sub }: { title: string; sub?: string }) {
  return <header className="head"><h1>{title}</h1>{sub && <p>{sub}</p>}</header>;
}
/** A plain bar chart: one scale, labelled ends. */
export function Bars({ data, max }: { data: { label: string; a: number; b?: number }[]; max: number }) {
  return (
    <div className="bars" role="img" aria-label={`Bar chart. ${data.map(d => `${d.label}: ${rs(d.a + (d.b ?? 0))}`).join('; ')}`}>
      {data.map(d => (
        <div key={d.label} className="bar"><div className="bar-col"><i className="b" style={{ height: `${((d.b ?? 0) / max) * 100}%` }} /><i className="a" style={{ height: `${(d.a / max) * 100}%` }} /></div><span>{d.label}</span></div>
      ))}
    </div>
  );
}
