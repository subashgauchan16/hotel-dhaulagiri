import type { Metadata } from 'next';
import { CATEGORIES, MENU, OFFERS, offerDefaults, offerQuote } from '@dhaulagiri/core';
import { PageHead, Status, rs } from '@/components/ui';

export const metadata: Metadata = { title: 'Menu and prices' };

export default function Menu() {
  return (
    <>
      <PageHead title="Menu and prices" sub="The website and app read this list. Editing is not connected in the prototype." />
      <section className="panel scroll"><h2>Meal deals: proposed, for the owner to agree or change</h2><table>
        <thead><tr><th>Deal</th><th>With</th><th className="r">Bought separately</th><th className="r">Deal price</th><th className="r">Saving</th><th className="r">Off</th><th>Status</th></tr></thead>
        <tbody>{OFFERS.flatMap(o => { const d = offerDefaults(o); const vary = o.choices.findIndex(c => c.options.length > 1);
          return (vary < 0 ? [d] : o.choices[vary]!.options.map(s => d.map((x, k) => (k === vary ? s : x)))).map(picks => { const q = offerQuote(o, picks); if (!q) return null; return (
            <tr key={o.id + picks.join()}><td>{o.name}</td><td>{picks.map(s => MENU.find(m => m.slug === s)?.name).join(' + ')}</td>
              <td className="r">{rs(q.regularNpr)}</td><td className="r">{rs(q.dealNpr)}</td><td className="r">{rs(q.savingNpr)}</td><td className="r">{Math.round((q.savingNpr / q.regularNpr) * 100)}%</td>
              <td><Status tone={o.status === 'confirmed' ? 'good' : 'warn'}>{o.status === 'confirmed' ? 'agreed' : 'proposed'}</Status></td></tr>); }); })}</tbody>
      </table></section>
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
