import type { Metadata } from 'next';
import { DEMO_CUSTOMERS, REWARDS, TIERS } from '@dhaulagiri/core';
import { PageHead, Status } from '@/components/ui';

export const metadata: Metadata = { title: 'Customers and rewards' };

export default function Customers() {
  return (
    <>
      <PageHead title="Customers and rewards" sub="Tiers follow visits, not spend: Pahuna (guest), Saathi (friend), Pariwar (family)." />
      <div className="grid2">
        <section className="panel scroll"><h2>Members</h2><table>
          <thead><tr><th>ID</th><th>Name</th><th>Tier</th><th className="r">Visits</th><th className="r">Stamps</th><th>Since</th></tr></thead>
          <tbody>{DEMO_CUSTOMERS.map(m => <tr key={m.id}><td>{m.id}</td><td>{m.name}</td><td><Status tone={m.tier === 'pariwar' ? 'good' : m.tier === 'saathi' ? 'new' : 'done'}>{TIERS.find(t => t.id === m.tier)!.name}</Status></td><td className="r">{m.visits}</td><td className="r">{m.stamps}</td><td>{m.since}</td></tr>)}</tbody>
        </table></section>
        <section className="panel"><h2>Rewards on offer</h2><ul className="list">{REWARDS.map(r => <li key={r.id}><Status tone="new">{r.stamps} stamps</Status><span><strong>{r.title}</strong> {r.detail}</span></li>)}</ul></section>
      </div>
    </>
  );
}
