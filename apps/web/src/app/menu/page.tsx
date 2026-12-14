import Link from 'next/link';
import type { Metadata } from 'next';
import { CATEGORIES, MENU } from '@dhaulagiri/core';
import { Marquee } from '@/components/Marquee';
import { MenuBook } from '@/components/MenuBook';
import { Offers } from '@/components/Offers';
import { DrinkStage, ThaliStage } from '@/components/FoodStage';
import { ProductStage } from '@/components/ProductStage';
import { Price } from '@/components/Price';
import { pic } from '@/lib/pic';

export const metadata: Metadata = { title: 'Menu' };

const GALLERY = [
  { src: 'cabin-friends.jpg', alt: 'Friends eating together in the cabin beside reception.' },
  { src: 'street.jpg', alt: 'Hotel Dhaulagiri at dusk with its signboard lit.' },
  { src: 'chilli.jpg', alt: 'A plate of chicken chilli.' },
  { src: 'room.jpg', alt: 'The dining room with its tables laid.' },
];

export default function MenuPage() {
  return (
    <>
    <ThaliStage as="h1" kicker="Signature thali" title={<>Pure Thakali, the way we eat it.</>} lede="Thali first. It is what we are known for, and what we eat ourselves." />
    <div className="page after-stage">
      <Offers />
      <Marquee items={[{ text: 'Pure Thakali' }, { text: 'शुद्ध थकाली खाना', ne: true }, { text: 'Cooked by our family' }, { text: 'आफ्नै घर जस्तो', ne: true }, { text: 'Prithvi Chowk, Pokhara' }, { text: 'एक्लै नआउनुहोस्', ne: true }]} />
      <ul className="strip" tabIndex={0} aria-label="Photos from the hotel">
        {GALLERY.map(g => <li key={g.src}><img {...pic(g.src, '(min-width: 760px) 420px, 62vw')} alt={g.alt} loading="lazy" /></li>)}
      </ul>
      <MenuBook />
      </div>
    <DrinkStage kicker="Drinks" title={<>Something to drink with it.</>} lede="Chiya from the kettle, raksi made in our own house, and cold bottles." />
    <div className="page after-stage">
      <h2 className="all-dishes" id="full-menu">The full menu</h2>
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
      <p className="fine">Prices marked “sample” and items marked “proposed” are placeholders until the hotel confirms them. Ask our staff about allergens: the kitchen has not yet published an allergen list. Food and drink pictures are provisional, made with AI until the photo shoot; soft drinks are shown as plain bottles.</p>
    </div>
    </>
  );
}
