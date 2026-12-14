'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const NAV = [
  ['Today', [['/', 'Overview'], ['/orders', 'Orders and kitchen'], ['/rooms', 'Rooms'], ['/reservations', 'Reservations']]],
  ['Manage', [['/menu', 'Menu and prices'], ['/media', 'Media library'], ['/inventory', 'Inventory'], ['/customers', 'Customers and rewards'], ['/staff', 'Staff roles']]],
  ['Review', [['/analytics', 'Analytics']]],
] as const;

export function Sidebar() {
  const path = usePathname();
  return (
    <aside className="side">
      <div className="logo"><b>Hotel Dhaulagiri</b><small>Desk</small></div>
      <nav aria-label="Dashboard">
        {NAV.map(([group, links]) => (
          <div key={group}><p>{group}</p>
            <ul>{links.map(([href, label]) => <li key={href}><Link href={href} aria-current={(href === '/' ? path === '/' : path.startsWith(href)) ? 'page' : undefined}>{label}</Link></li>)}</ul></div>
        ))}
      </nav>
    </aside>
  );
}
