'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { CURRENCIES, type CurrencyCode } from '@dhaulagiri/core';
import { ThakaliFlag } from './ThakaliFlag';
import { DhakaBand } from './Heritage';
import { useCurrency } from './Providers';

export const NAV = [
  { href: '/', label: 'Welcome', ne: 'स्वागत छ' }, { href: '/menu', label: 'Menu', ne: 'मेनु' }, { href: '/stay', label: 'Stay', ne: 'बास' },
  { href: '/story', label: 'Our story', ne: 'हाम्रो कथा' }, { href: '/rewards', label: 'Rewards', ne: 'उपहार' }, { href: '/visit', label: 'Find us', ne: 'ठेगाना' },
] as const;

function Currency({ id }: { id: string }) {
  const { currency, setCurrency } = useCurrency();
  return (
    <label><span className="sr">Show prices in</span>
      <select id={id} className="cur" value={currency} onChange={e => setCurrency(e.target.value as CurrencyCode)}>
        {CURRENCIES.map(c => <option key={c.code} value={c.code}>{c.label}</option>)}
      </select></label>);
}

/** The site header: brand, pages, currency and Book, with the woven trim beneath. On phones the pages open in a drawer. */
export function SiteHeader() {
  const path = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const drawer = useRef<HTMLDialogElement>(null);
  useEffect(() => { const on = () => setScrolled(window.scrollY > 12); on(); window.addEventListener('scroll', on, { passive: true }); return () => window.removeEventListener('scroll', on); }, []);
  useEffect(() => { drawer.current?.close(); }, [path]);
  const current = (href: string) => (href === '/' ? path === '/' : path.startsWith(href)) ? 'page' as const : undefined;
  return (
    <>
      <header className="hd" data-scrolled={scrolled}>
        <div className="hd-in">
          <Link className="hd-brand" href="/" prefetch={false} aria-label="Hotel Dhaulagiri, home">
            <img src="/media/brand-mountain.webp" alt="" width={220} height={67} />
            <span><b>Hotel Dhaulagiri</b><small>Pure Thakali · Pokhara</small></span>
          </Link>
          <nav className="hd-links" aria-label="Main">{NAV.map(l => <Link key={l.href} href={l.href} prefetch={l.href === '/' ? false : undefined} aria-current={current(l.href)}>{l.label}</Link>)}</nav>
          <div className="hd-r">
            <Currency id="cur-top" />
            <Link className="pill fill" href="/stay#book">Book</Link>
            <button type="button" className="hd-menu" aria-label="Open the menu of pages" aria-haspopup="dialog" onClick={() => drawer.current?.showModal()}><i /><i /><i /></button>
          </div>
        </div>
        <DhakaBand />
      </header>
      <dialog ref={drawer} className="drawer" aria-label="Pages" onClick={e => { if (e.target === e.currentTarget) e.currentTarget.close(); }}>
        <div className="drawer-top"><b><ThakaliFlag width={30} />Hotel Dhaulagiri</b><button type="button" className="drawer-close" onClick={() => drawer.current?.close()}>Close</button></div>
        <nav aria-label="Pages">{NAV.map(l => <Link key={l.href} href={l.href} prefetch={l.href === '/' ? false : undefined} aria-current={current(l.href)} onClick={() => drawer.current?.close()}>{l.label}<span lang="ne">{l.ne}</span></Link>)}</nav>
        <div className="drawer-foot on-dark"><Currency id="cur-drawer" /><Link className="pill fill" href="/stay#book" onClick={() => drawer.current?.close()}>Book a room</Link></div>
        <DhakaBand />
      </dialog>
    </>
  );
}
