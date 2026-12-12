import type { Metadata } from 'next';
import { DEMO_ORDERS, type OrderStatus } from '@dhaulagiri/core';
import { PageHead, lineText, orderTotal, rs } from '@/components/ui';

export const metadata: Metadata = { title: 'Orders and kitchen' };
const COLS: { status: OrderStatus; title: string }[] = [
  { status: 'new', title: 'New' }, { status: 'cooking', title: 'Cooking' }, { status: 'ready', title: 'Ready to serve' }, { status: 'served', title: 'Served' }, { status: 'paid', title: 'Paid' },
];

export default function Orders() {
  return (
    <>
      <PageHead title="Orders and kitchen" sub="Tickets move left to right. The kitchen works the first three columns." />
      <div className="board">
        {COLS.map(c => { const list = DEMO_ORDERS.filter(o => o.status === c.status); return (
          <section key={c.status} className="col" aria-label={c.title}><h2>{c.title} <span>{list.length}</span></h2>
            {list.length === 0 && <p className="empty">Nothing here.</p>}
            {list.map(o => <article key={o.id} className="ticket"><header><strong>{o.table ?? 'Takeaway'}</strong><time>{o.placedAt}</time></header><p>{lineText(o)}</p><footer><span>{o.id}</span><span>{rs(orderTotal(o))}</span></footer></article>)}
          </section>); })}
      </div>
    </>
  );
}
