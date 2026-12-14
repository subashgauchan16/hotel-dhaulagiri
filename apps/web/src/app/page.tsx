import Link from 'next/link';
import { DEMO_MEMBER, GREETING, HOTEL, MENU, ROOM_TYPES, STORY_GUIDES, TIERS, t } from '@dhaulagiri/core';
import { DhakaBand, Motif } from '@/components/Heritage';
import { Price } from '@/components/Price';
import { Reveal } from '@/components/Reveal';
import { SlotImage } from '@/components/SlotImage';
import { ThakaliFlag } from '@/components/ThakaliFlag';
import { MembershipCard } from '@/components/rewards/MembershipCard';
import './rewards/rewards.css';
import { pic } from '@/lib/pic';

const thali = MENU.find(m => m.slug === 'mutton-thali')!;
const signature = MENU.filter(m => m.image);

/** Welcome: the hotel in seven movements, each composed differently. */
export default function Home() {
  return (
    <div className="hm">
      <section className="hm-hero" aria-labelledby="hero-h">
        <SlotImage slot="home.hero" eager />
        <div className="hm-hero-copy on-dark">
          <p className="np" lang="ne">{GREETING.devanagari} · {t('welcome', 'ne')}</p>
          <h1 id="hero-h">{GREETING.latin}. Come in, you are home.</h1>
          <p>Hotel Dhaulagiri is a Thakali family&rsquo;s kitchen and rooms at Prithvi Chowk, Pokhara. We cook the thali the way we cook it at home.</p>
          <div className="row"><Link className="pill fill" href="/menu">See the menu</Link><Link className="pill" href="/stay">Book a room</Link><Link className="pill" href="/journey">Step inside: the film</Link></div>
        </div>
        <DhakaBand />
      </section>

      <Reveal as="section" className="hm-dine" labelledBy="dine-h">
        <div className="hm-in">
          <figure><SlotImage slot="home.dining" sizes="(min-width: 900px) 600px, 100vw" /><DhakaBand vertical /></figure>
          <div className="hm-copy">
            <p className="hm-kick eyebrow"><Motif size={18} />The Thakali table</p>
            <p className="np gold" lang="ne">खाना खानुभयो?</p>
            <h2 id="dine-h">Rice in the middle, and everything we cook around it.</h2>
            <p className="lede">A thali comes whole. Add chicken or mutton, or keep it to vegetables: nothing is missing either way.</p>
            <ul className="hm-parts" aria-label="On every thali">{thali.parts?.slice(0, 8).map(p => <li key={p.name} title={p.gloss}>{p.name}</li>)}</ul>
            <div className="row"><Link className="pill solid" href="/menu">The menu</Link><Link className="pill" href="/build">Build your thali</Link><Link className="pill" href="/table">Book a table</Link></div>
          </div>
        </div>
      </Reveal>

      <Reveal as="section" className="hm-sig" labelledBy="sig-h">
        <div className="hm-in hm-sig-head"><div><p className="eyebrow">Food and drinks</p><h2 id="sig-h">What we are known for.</h2></div><Link className="pill" href="/menu">Everything we serve</Link></div>
        <ul className="hm-rail">
          {signature.map(m => (
            <li key={m.slug}><Link href={`/menu/${m.slug}`}>
              <span className="ph"><img className={m.cutout ? 'cut' : undefined} {...pic(m.image, '(min-width: 760px) 340px, 72vw')} alt="" loading="lazy" /></span>
              <span><strong>{m.name}</strong><span className="line"><span className="np" lang="ne">{m.nameNe}</span><Price npr={m.priceNpr} status={m.priceStatus} className="price sm" /></span></span>
            </Link></li>))}
        </ul>
      </Reveal>

      <Reveal as="section" className="hm-stay" labelledBy="stay-h">
        <SlotImage slot="home.stay" className="hm-stay-photo" />
        <div className="hm-stay-card">
          <p className="np gold" lang="ne">यहीँ बास बस्नुहोस्।</p>
          <h2 id="stay-h">Stay the night. Dinner is one staircase away.</h2>
          <p className="lede">Seventeen rooms above the dining room. Every room has its own bathroom, Wi-Fi and a TV.</p>
          <ul className="hm-rooms">{ROOM_TYPES.map(r => <li key={r.id}><span><b>{r.name}</b><small>{r.beds} bed{r.beds > 1 ? 's' : ''} · {r.rooms.length} rooms</small></span><Price npr={r.priceNpr} status={r.priceStatus} className="price sm" /></li>)}</ul>
          <Link className="pill fill" href="/stay">See rooms and book</Link>
        </div>
      </Reveal>

      <Reveal as="section" className="hm-story on-dark" labelledBy="story-h">
        <DhakaBand className="hm-story-band" />
        <div className="hm-in">
          <div className="hm-story-art"><SlotImage slot="home.story" sizes="(min-width: 900px) 520px, 100vw" /></div>
          <div className="hm-copy">
            <p className="hm-flagline"><ThakaliFlag width={36} /><span className="np" lang="ne">हाम्रो कथा · {STORY_GUIDES.ne}</span></p>
            <h2 id="story-h">Where our food comes from.</h2>
            <p className="lede">Our people come from Thak Khola, a high valley in Mustang, where Thakali families fed whoever came down the salt road. Our family brought that kitchen to Prithvi Chowk.</p>
            <div className="row"><Link className="pill" href="/story">Read our story</Link></div>
            <div className="hm-film">
              <video controls preload="none" poster="/media/ad.jpg" playsInline aria-label="Our family welcomes you: a sixteen-second film">
                <source src="/media/ad.mp4" type="video/mp4" /><track kind="captions" src="/media/ad.en.vtt" srcLang="en" label="English" default />
              </video>
              <p>Our family, in sixteen seconds. Spoken in Nepali, with English captions. The film was made with AI from our family photographs.</p>
            </div>
          </div>
        </div>
      </Reveal>

      <Reveal as="section" className="hm-club" labelledBy="club-h">
        <div className="hm-in">
          <div className="hm-copy">
            <p className="np gold" lang="ne">पाहुना · साथी · परिवार</p>
            <h2 id="club-h">Guest, then friend, then family.</h2>
            <p className="lede">We count visits, not money. Come back, and the card changes with you.</p>
            <ul className="hm-tiers">{TIERS.map(x => <li key={x.id}>{x.name} <span lang="ne" className="gold">{x.nameNe}</span><small>{x.meaning} · {x.fromVisits === 0 ? 'from your first visit' : `from ${x.fromVisits} visits`}</small></li>)}</ul>
            <Link className="pill solid" href="/rewards">How rewards work</Link>
          </div>
          <div className="hm-club-card"><MembershipCard member={DEMO_MEMBER} /><p className="fine">A sample card. Membership opens when sign-in is connected.</p></div>
        </div>
      </Reveal>

      <Reveal as="section" className="hm-find" labelledBy="find-h">
        <div className="hm-in">
          <div className="hm-copy"><p className="np gold" lang="ne">फेरि भेटौंला।</p><h2 id="find-h">See you at Prithvi Chowk.</h2><div className="row"><Link className="pill fill" href="/visit">Find us</Link><a className="pill" href={HOTEL.mapsUrl}>Open in Google Maps</a></div></div>
          <div><p className="eyebrow">Address</p><address>{HOTEL.address[0]}<br />{HOTEL.address[1]}</address></div>
          <div><p className="eyebrow">Call to book</p><ul>{HOTEL.phones.map(p => <li key={p.tel}><a className="tel" href={`tel:${p.tel}`}>{p.label}</a></li>)}</ul></div>
        </div>
      </Reveal>
    </div>
  );
}
