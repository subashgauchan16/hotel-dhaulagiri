import type { Metadata } from 'next';
import { DEMO_STAFF } from '@dhaulagiri/core';
import { PageHead } from '@/components/ui';

export const metadata: Metadata = { title: 'Staff roles' };

export default function Staff() {
  return (
    <>
      <PageHead title="Staff roles" sub="What each role can do once sign-in is connected." />
      <div className="panel scroll"><table>
        <thead><tr><th>Person</th><th>Role</th><th>Can do</th></tr></thead>
        <tbody>{DEMO_STAFF.map(s => <tr key={s.id}><td>{s.name}</td><td className="cap">{s.role}</td><td>{s.can.join(' · ')}</td></tr>)}</tbody>
      </table></div>
    </>
  );
}
