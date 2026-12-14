import Link from 'next/link';
import type { Metadata } from 'next';
import { CATEGORIES, MENU, SIGNATURE_SLUG } from '@dhaulagiri/core';
import { Marquee } from '@/components/Marquee';
import { MenuBook } from '@/components/MenuBook';
import { ProductStage } from '@/components/ProductStage';
import { Price } from '@/components/Price';
import { pic } from '@/lib/pic';

export const metadata: Metadata = { title: 'Menu' };

const GALLERY = [
  { src: 'thali-chicken.jpg', alt: 'Chicken Thakali thali on a brass plate.' },
  { src: 'cabin-friends.jpg', alt: 'Friends eating together in the cabin beside reception.' },
  { src: 'thali-veg.jpg', alt: 'Veg Thakali thali on a brass plate.' },
  { src: 'street.jpg', alt: 'Hotel Dhaulagiri at dusk with its signboard lit.' },
  { src: 'chilli.jpg', alt: 'A plate of chicken chilli.' },
  { src: 'room.jpg', alt: 'The dining room with its tables laid.' },
];

export default function MenuPage() {
  const sig = MENU.find(m => m.slug === SIGNATURE_SLUG)!;
  return (
    <div className="page">
      <section className="mhero">
        <div className="mhero-copy">
          <p className="np gold" lang="ne">खाना खानुभयो?</p>
          <h1>Pure Thakali, the way we eat it.</h1>
          <p>Thali first. It is what we are known for, and what we eat ourselves.</p>
          <div className="row"><Link className="pill fill" href="/build">Build your thali</Link><Link className="pill" href="/table">Book a table</Link></div>
        </div>
        <Link className="mhero-dish" href={`/menu/${sig.slug}`} aria-label={`${sig.name}, our signature`}>
          <img {...pic(sig.image, '(min-width: 900px) 560px, 100vw')} fetchPriority="high" alt="A mutton Thakali thali: rice in the middle, ringed by dal, curries, greens, pickles and papad." />
          <span className="mhero-tag"><small>What we are known for</small><strong>{sig.name}</strong><Price npr={sig.priceNpr} className="price sm" /></span>
        </Link>
      </section>
      <Marquee items={[{ text: 'Pure Thakali' }, { text: 'शुद्ध थकाली खाना', ne: true }, { text: 'Cooked by our family' }, { text: 'आफ्नै घर जस्तो', ne: true }, { text: 'Prithvi Chowk, Pokhara' }, { text: 'एक्लै नआउनुहोस्', ne: true }]} />
      <ul className="strip" tabIndex={0} aria-label="Photos from the hotel">
        {GALLERY.map(g => <li key={g.src}><img {...pic(g.src, '(min-width: 760px) 420px, 62vw')} alt={g.alt} loading="lazy" /></li>)}
      </ul>
      <MenuBook />
      <h2 className="all-dishes">Every dish, with photos</h2>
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
