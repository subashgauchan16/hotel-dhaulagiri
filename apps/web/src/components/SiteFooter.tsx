import Link from 'next/link';
import { HOTEL } from '@dhaulagiri/core';
import { DhakaBand, Motif } from './Heritage';

/** The site footer: the primary woven band, then who we are, where we are and where to go next. */
export function SiteFooter() {
  return (
    <footer className="ft">
      <DhakaBand />
      <div className="ft-in">
        <div className="ft-brand">
          <b>Hotel Dhaulagiri</b>
          <p>A Thakali family&rsquo;s kitchen and rooms at Prithvi Chowk, Pokhara. Come as a guest, come back as a friend.</p>
          <p className="np" lang="ne">फेरि भेटौंला।</p>
        </div>
        <div>
          <h2>Find us</h2>
          <ul>{HOTEL.address.map(a => <li key={a}>{a}</li>)}{HOTEL.phones.map(p => <li key={p.tel}><a className="num" href={`tel:${p.tel}`}>{p.label}</a></li>)}<li><a href={HOTEL.mapsUrl}>Open in Google Maps</a></li></ul>
        </div>
        <div>
          <h2>Go to</h2>
          <ul>
            <li><Link href="/menu">Menu</Link></li><li><Link href="/build">Build your thali</Link></li><li><Link href="/table">Book a table</Link></li>
            <li><Link href="/stay">Stay</Link></li><li><Link href="/rewards">Rewards</Link></li><li><Link href="/story">Our story</Link></li><li><Link href="/journey">Step inside: the walk-in film</Link></li>
          </ul>
        </div>
        <div className="ft-fine">
          <p>Some pictures here are AI renderings until our photo shoot, and prices marked &ldquo;sample&rdquo; are not yet confirmed. Booking and table requests are sent by you to the hotel; nothing is charged or confirmed on this site.</p>
          <p className="ft-sig"><Motif size={20} />Thakali · Pokhara</p>
        </div>
      </div>
    </footer>
  );
}
