'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { CURRENCIES, type CurrencyCode } from '@dhaulagiri/core';
import { useCurrency } from './Providers';

const LINKS = [
  { href: '/', label: 'Welcome' }, { href: '/menu', label: 'Menu' }, { href: '/stay', label: 'Stay' }, { href: '/story', label: 'Our story' },
  { href: '/rewards', label: 'Rewards' }, { href: '/visit', label: 'Find us' },
];

export function SiteNav() {
  const path = usePathname();
  const { currency, setCurrency } = useCurrency();
  return (
    <header className="nav">
      <Link className="brand" href="/" aria-label="Hotel Dhaulagiri, home"><b>Hotel Dhaulagiri</b><small>Pure Thakali · Pokhara</small></Link>
      <nav className="links" aria-label="Main">
        {LINKS.map(l => {
          const on = l.href === '/' ? path === '/' : path.startsWith(l.href);
          return <Link key={l.href} href={l.href} aria-current={on ? 'page' : undefined}>{l.label}</Link>;
        })}
      </nav>
      <div className="nav-r">
        <label><span className="sr">Show prices in</span>
          <select className="cur" value={currency} onChange={e => setCurrency(e.target.value as CurrencyCode)}>
            {CURRENCIES.map(c => <option key={c.code} value={c.code}>{c.label}</option>)}
          </select></label>
        <Link className="pill" href="/stay#book">Book</Link>
      </div>
    </header>
  );
}
