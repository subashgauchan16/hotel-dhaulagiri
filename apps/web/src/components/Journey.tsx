'use client';
import '../app/journey.css';
import Link from 'next/link';
import { useCallback, useEffect, useRef, useState } from 'react';
import { ADVERT_CAPTIONS, ADVERT_DESCRIPTION, GREETING, MENU, captionAt, t } from '@dhaulagiri/core';
import { Price } from './Price';
import { pic } from '@/lib/pic';

/** Film clips that play when moving between the first three scenes. */
const CLIPS: Record<string, { id: string; rate: number }> = {
  '0>1': { id: 'walk-a', rate: 1.5 }, '1>2': { id: 'walk-b', rate: 1.35 }, '1>0': { id: 'back-a', rate: 2 }, '2>1': { id: 'back-b', rate: 1.8 },
};
const SCENES = ['Arrive', 'Inside', 'The table', 'The thalis', 'Our family', 'Stay'];
const thalis = MENU.filter(m => m.category === 'thali');

export function Journey() {
  const [at, setAt] = useState(0);
  const [playing, setPlaying] = useState<string | null>(null);
  const [thali, setThali] = useState(1);
  const [cap, setCap] = useState(0);
  const [sound, setSound] = useState(false);
  const busy = useRef(false), atRef = useRef(0), calm = useRef(false);
  const vids = useRef<Record<string, HTMLVideoElement | null>>({});
  const adRef = useRef<HTMLVideoElement>(null);

  const go = useCallback((n: number) => {
    const from = atRef.current;
    if (busy.current || n === from || n < 0 || n >= SCENES.length) return;
    busy.current = true;
    const finish = () => { atRef.current = n; setAt(n); setPlaying(null); setTimeout(() => { busy.current = false; }, 650); };
    const clip = CLIPS[`${from}>${n}`], v = clip && vids.current[clip.id];
    if (!clip || !v || calm.current) return finish();
    let done = false; const end = () => { if (!done) { done = true; finish(); } };
    try { v.currentTime = 0; } catch {}
    v.playbackRate = clip.rate; v.onended = end; v.onclick = end;
    v.play().then(() => setPlaying(clip.id), end);
    setTimeout(end, 6500);
  }, []);

  useEffect(() => {
    calm.current = matchMedia('(prefers-reduced-motion: reduce)').matches;
    document.documentElement.classList.add('journey-lock');
    let wheelAt = 0, ty = 0, tx = 0;
    const wheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaY) < Math.abs(e.deltaX)) return; e.preventDefault();
      const now = Date.now(); if (now - wheelAt < 900 || Math.abs(e.deltaY) < 12) return; wheelAt = now; go(atRef.current + Math.sign(e.deltaY));
    };
    const ts = (e: TouchEvent) => { ty = e.touches[0].clientY; tx = e.touches[0].clientX; };
    const te = (e: TouchEvent) => { const dy = e.changedTouches[0].clientY - ty, dx = e.changedTouches[0].clientX - tx; if (Math.abs(dy) > 48 && Math.abs(dy) > Math.abs(dx) * 1.2) go(atRef.current + (dy < 0 ? 1 : -1)); };
    const key = (e: KeyboardEvent) => {
      if (/INPUT|SELECT|TEXTAREA|BUTTON|A/.test((e.target as HTMLElement).tagName) && e.key === ' ') return;
      if (['ArrowDown', 'PageDown', ' '].includes(e.key)) { e.preventDefault(); go(atRef.current + 1); }
      if (['ArrowUp', 'PageUp'].includes(e.key)) { e.preventDefault(); go(atRef.current - 1); }
    };
    addEventListener('wheel', wheel, { passive: false }); addEventListener('touchstart', ts, { passive: true }); addEventListener('touchend', te, { passive: true }); addEventListener('keydown', key);
    return () => { document.documentElement.classList.remove('journey-lock'); removeEventListener('wheel', wheel); removeEventListener('touchstart', ts); removeEventListener('touchend', te); removeEventListener('keydown', key); };
  }, [go]);

  useEffect(() => { const v = adRef.current; if (!v) return; if (at === 4 && !calm.current) v.play().catch(() => {}); else v.pause(); }, [at]);

  const scene = (i: number, extra = '') => `scene ${extra} ${at === i ? 'on' : ''}`;
  const active = thalis[thali];
  return (
    <div className="journey">
      {Object.values(CLIPS).map(c => (
        <video key={c.id} ref={el => { vids.current[c.id] = el; }} className={`clip ${playing === c.id ? 'play' : ''}`} src={`/media/${c.id}.mp4`} muted playsInline preload={c.id.startsWith('walk') ? 'auto' : 'none'} aria-hidden="true" />
      ))}

      <section className={scene(0)} aria-label="Arrive" aria-hidden={at !== 0}>
        <img className="bg" {...pic('street.jpg')} alt="Hotel Dhaulagiri at dusk: a three-storey grey brick building with red roof bands, a lit blue signboard and an open, glowing doorway." />
        <div className="shade" />
        <div className="copy">
          <p className="np rise gold" lang="ne">{GREETING.devanagari} · नमस्ते · {t('welcome', 'ne')}</p>
          <h1 className="rise d2">{GREETING.latin}. Come in, you are home.</h1>
          <p className="rise d3">That is how we say hello in Thakali. Pure Thakali khana at Shivalaya Marga, Prithvi Chowk, Pokhara.</p>
          <div className="row rise d4"><Link className="pill fill" href="/menu">See the menu</Link><Link className="pill" href="/stay">Book a room</Link><button className="pill" type="button" onClick={() => go(4)}>Watch our film</button></div>
        </div>
      </section>

      <section className={scene(1)} aria-label="Inside" aria-hidden={at !== 1}>
        <img className="bg" {...pic('room.jpg')} alt="The dining room at night: wooden benches and tables, black wallpaper with gold flowers, oil lamps on the tables." />
        <div className="shade" />
        <div className="copy">
          <p className="np rise gold" lang="ne">{t('likeHome', 'ne')}</p>
          <h2 className="rise d2">Sit anywhere. Tonight you are family.</h2>
          <p className="rise d3">We are a Thakali family. Our food comes from Thak Khola, the valley below Dhaulagiri, and we cook it for you the way we cook it at home.</p>
          <div className="row rise d4"><Link className="pill fill" href="/build">Build your thali</Link><Link className="pill" href="/table">Book a table</Link><Link className="pill" href="/story">Read our story</Link></div>
        </div>
      </section>

      <section className={scene(2)} aria-label="The table" aria-hidden={at !== 2}>
        <img className="bg" {...pic('plate.jpg')} alt="A Thakali thali on a wooden table with a brass oil lamp behind." />
        <div className="shade" />
        <div className="copy">
          <p className="np rise gold" lang="ne">{t('eaten', 'ne')}</p>
          <h2 className="rise d2"><i>Khana khanu bhayo?</i></h2>
          <p className="rise d3">“Have you eaten?” In Nepal that is how we ask if you are well. Sit down, we will bring the plate.</p>
        </div>
      </section>

      <section className={scene(3, 'dish')} style={{ ['--accent' as string]: active.accent }} aria-label="The thalis" aria-hidden={at !== 3}>
        <div className="dish-head"><div className="word" aria-hidden="true">{active.name.split(' ')[0]}</div><p className="np" lang="ne">{active.nameNe}</p></div>
        <div className="frame">{thalis.map((m, i) => <img key={m.slug} className={`shot ${i === thali ? 'on' : ''}`} {...pic(m.image, '(min-width: 900px) 520px, 90vw')} alt={i === thali ? `${m.name}: ${m.blurb}` : ''} />)}</div>
        <div className="dish-info">
          <div className="tabs" role="tablist" aria-label="Thali">{thalis.map((m, i) => <button key={m.slug} role="tab" aria-selected={i === thali} onClick={() => setThali(i)}>{m.name.split(' ')[0]}</button>)}</div>
          <Price npr={active.priceNpr} />
          <p>{active.blurb} <Link href={`/menu/${active.slug}`}>What is on the plate</Link></p>
        </div>
      </section>

      <section className={scene(4, 'cabin')} aria-label="Our family" aria-hidden={at !== 4}>
        <img className="bg dim" {...pic('cabin-friends.jpg')} alt="Friends sharing thalis in the booth seating beside reception." />
        <div className="cabin-in">
          <div className="tv rise">
            <video ref={adRef} src="/media/ad.mp4" poster="/media/ad.jpg" muted={!sound} playsInline loop preload="metadata"
              onTimeUpdate={e => setCap(captionAt(e.currentTarget.currentTime))}
              aria-label={ADVERT_DESCRIPTION} />
            <p className="ne" lang="ne">{ADVERT_CAPTIONS[cap].ne}<b>।</b></p><p className="sub"><span>{ADVERT_CAPTIONS[cap].en}</span></p>
            <button className="snd" type="button" aria-pressed={sound} onClick={() => { setSound(s => !s); adRef.current?.play().catch(() => {}); }}>{sound ? 'Sound on' : 'Sound off'}</button>
          </div>
          <p className="np rise d2 gold" lang="ne">सबै जना आउनुहोस्।</p>
          <h2 className="rise d2">Bring everyone. The cabin is yours.</h2>
        </div>
      </section>

      <section className={scene(5)} aria-label="Stay" aria-hidden={at !== 5}>
        <img className="bg dim" {...pic('street.jpg')} alt="" loading="lazy" />
        <div className="shade" />
        <div className="copy">
          <p className="np rise gold" lang="ne">यहीँ बास बस्नुहोस्।</p>
          <h2 className="rise d2">Stay the night. We will keep a bed for you.</h2>
          <p className="rise d3">Seventeen rooms above the dining room, each with its own bathroom, Wi-Fi and TV.</p>
          <div className="row rise d4"><Link className="pill fill" href="/stay">See rooms</Link><Link className="pill" href="/rewards">Rewards</Link><Link className="pill" href="/visit">Find us</Link></div>
        </div>
      </section>

      <nav className="dots" aria-label="Scenes">{SCENES.map((s, i) => <button key={s} aria-label={`Scene ${i + 1}: ${s}`} aria-current={i === at} onClick={() => go(i)} />)}</nav>
      {at < SCENES.length - 1 && <button className="next" type="button" onClick={() => go(at + 1)}><i /><span>{at === 0 ? 'Swipe up to step inside' : 'Next'}</span></button>}
    </div>
  );
}
