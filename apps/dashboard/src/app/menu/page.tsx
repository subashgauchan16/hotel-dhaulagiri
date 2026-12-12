import type { Metadata } from 'next';
import { CATEGORIES, MENU } from '@dhaulagiri/core';
import { PageHead, Status, rs } from '@/components/ui';

export const metadata: Metadata = { title: 'Menu and prices' };

export default function Menu() {
  return (
    <>
      <PageHead title="Menu and prices" sub="The website and app read this list. Editing is not connected in the prototype." />
      {CATEGORIES.map(c => (
        <section key={c.id} className="panel scroll"><h2>{c.name}</h2><table>
          <thead><tr><th>Item</th><th>Nepali</th><th>Diet</th><th className="r">Price</th><th>Price status</th><th>Photo</th><th>3D model</th></tr></thead>
          <tbody>{MENU.filter(m => m.category === c.id).map(m => (
            <tr key={m.slug}><td>{m.name}</td><td>{m.nameNe}</td><td>{m.diet}</td><td className="r">{rs(m.priceNpr)}</td>
              <td><Status tone={m.priceStatus === 'confirmed' ? 'good' : 'warn'}>{m.priceStatus === 'confirmed' ? 'confirmed' : 'needs confirming'}</Status></td>
              <td>{m.image ? 'Yes' : <Status tone="warn">needed</Status>}</td><td>{m.model ? 'Yes' : 'Not yet'}</td></tr>))}</tbody>
        </table></section>
      ))}
    </>
  );
}
