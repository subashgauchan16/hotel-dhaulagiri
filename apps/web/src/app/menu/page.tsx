import Link from 'next/link';
import type { Metadata } from 'next';
import { CATEGORIES, MENU } from '@dhaulagiri/core';
import { ProductStage } from '@/components/ProductStage';
import { Price } from '@/components/Price';

export const metadata: Metadata = { title: 'Menu' };

export default function MenuPage() {
  return (
    <div className="page">
      <header className="page-head"><p className="np gold" lang="ne">खाना खानुभयो?</p><h1>The menu</h1>
        <p>Thali first. It is what we are known for, and what we eat ourselves.</p></header>
      {CATEGORIES.map(c => (
        <section key={c.id} className="menu-sec" aria-labelledby={`c-${c.id}`}>
          <div className="band" />
          <h2 id={`c-${c.id}`}>{c.name} <span className="np" lang="ne">{c.nameNe}</span></h2>
          <ul className="dishes">
            {MENU.filter(m => m.category === c.id).map(m => (
              <li key={m.slug}><Link href={`/menu/${m.slug}`} className="dish-card">
                <ProductStage item={m} size="sm" />
                <span className="dish-meta"><span><strong>{m.name}</strong><span className="np" lang="ne">{m.nameNe}</span></span><Price npr={m.priceNpr} status={m.priceStatus} className="price sm" /></span>
                <span className="dish-blurb">{m.blurb}{m.listing === 'sample' && <span className="tag">Proposed item</span>}</span>
              </Link></li>
            ))}
          </ul>
        </section>
      ))}
      <p className="fine">Prices marked “sample” and items marked “proposed” are placeholders until the hotel confirms them. Ask our staff about allergens: the kitchen has not yet published an allergen list.</p>
    </div>
  );
}
