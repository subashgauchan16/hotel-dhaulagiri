import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { MENU, itemBySlug } from '@dhaulagiri/core';
import { ProductStage } from '@/components/ProductStage';
import { Price } from '@/components/Price';

export function generateStaticParams() { return MENU.map(m => ({ slug: m.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params; return { title: itemBySlug(slug)?.name ?? 'Menu' };
}

export default async function DishPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; const item = itemBySlug(slug); if (!item) notFound();
  const i = MENU.indexOf(item), next = MENU[(i + 1) % MENU.length];
  return (
    <div className="page dish-page" style={{ ['--accent' as string]: item.accent }}>
      <Link className="back" href="/menu">← Menu</Link>
      <div className="dish-grid">
        <ProductStage item={item} />
        <div className="dish-body">
          <p className="np gold" lang="ne">{item.nameNe}</p>
          <h1>{item.name}</h1>
          <Price npr={item.priceNpr} status={item.priceStatus} />
          <p className="lede">{item.blurb}</p>
          {item.parts && (
            <details open><summary>What is on the plate ({item.parts.length})</summary>
              <ol className="parts">{item.parts.map((p, k) => <li key={p.name}><span className="num">{String(k + 1).padStart(2, '0')}</span><strong>{p.name}</strong><span>{p.gloss}</span></li>)}</ol>
            </details>)}
          <details><summary>Dietary and allergen information</summary>
            <p>{item.diet === 'veg' ? 'No meat or fish on this plate.' : item.diet === 'egg' ? 'Contains egg. No meat.' : item.diet === 'drink' ? 'A drink.' : item.diet === 'ask' ? 'Please ask our staff whether this dish contains meat or egg.' : 'Contains meat.'} Allergen details are not yet confirmed by the kitchen, so please ask our staff before you order. Nutrition figures are not available.</p>
          </details>
          {item.listing === 'sample' && <p className="fine">Proposed item: the hotel has not yet confirmed it serves this.</p>}
          <div className="row"><Link className="pill fill" href="/visit">Come and eat</Link><Link className="pill" href={`/menu/${next.slug}`}>Next: {next.name}</Link></div>
        </div>
      </div>
    </div>
  );
}
