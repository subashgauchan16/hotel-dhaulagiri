import type { Metadata } from 'next';
import { DEMO_INVENTORY } from '@dhaulagiri/core';
import { PageHead, Status } from '@/components/ui';

export const metadata: Metadata = { title: 'Inventory' };

export default function Inventory() {
  return (
    <>
      <PageHead title="Inventory" sub="Items at or below their reorder level are flagged." />
      <div className="panel scroll"><table>
        <thead><tr><th>Item</th><th className="r">On hand</th><th className="r">Reorder at</th><th>Level</th><th>State</th></tr></thead>
        <tbody>{DEMO_INVENTORY.map(i => { const low = i.onHand <= i.reorderAt; return (
          <tr key={i.id}><td>{i.name}</td><td className="r">{i.onHand} {i.unit}</td><td className="r">{i.reorderAt} {i.unit}</td>
            <td><div className="meter" aria-hidden="true"><i className={low ? 'low' : ''} style={{ width: `${Math.min(100, (i.onHand / (i.reorderAt * 2.5)) * 100)}%` }} /></div></td>
            <td><Status tone={low ? 'warn' : 'good'}>{low ? 'reorder' : 'fine'}</Status></td></tr>); })}</tbody>
      </table></div>
    </>
  );
}
