import type { Metadata } from 'next';
import { HOTEL, MENU } from '@dhaulagiri/core';
import { Price } from '@/components/Price';
import { pic } from '@/lib/pic';

export const metadata: Metadata = { title: 'Find us' };

export default function VisitPage() {
  return (
    <div className="page visit">
      <header className="page-head"><p className="np gold" lang="ne">फेरि भेटौंला। छ्याजालो।</p><h1>See you at Prithvi Chowk.</h1></header>
      <img className="visit-img" {...pic('street.jpg', '(min-width: 900px) 640px, 100vw')} fetchPriority="high" alt="Hotel Dhaulagiri at dusk, with its blue signboard lit above the open door." />
      <div className="cols">
        <div><h2>Find us</h2><p>{HOTEL.name}<br />{HOTEL.address[0]}<br />{HOTEL.address[1]}</p><p><a href={HOTEL.mapsUrl}>Open in Google Maps</a></p></div>
        <div><h2>Call to book a table or a room</h2><ul>{HOTEL.phones.map(p => <li key={p.tel}><a className="num" href={`tel:${p.tel}`}>{p.label}</a></li>)}</ul></div>
        <div><h2>Thali</h2><ul>{MENU.filter(m => m.category === 'thali').map(m => <li key={m.slug} className="rowp"><span>{m.name.split(' ')[0]}</span><Price npr={m.priceNpr} className="num" /></li>)}</ul></div>
      </div>
      <p className="fine">Opening film, room pictures and the advert are AI renderings made from photos of the hotel and our family.</p>
    </div>
  );
}
