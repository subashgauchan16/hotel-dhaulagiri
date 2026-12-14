import type { Metadata, Viewport } from 'next';
import { cssVars, dhakaTile } from '@dhaulagiri/tokens';
import { Providers } from '@/components/Providers';
import { SiteNav } from '@/components/SiteNav';
import './globals.css';

export const metadata: Metadata = {
  title: { default: 'Hotel Dhaulagiri · Pure Thakali kitchen and rooms, Pokhara', template: '%s · Hotel Dhaulagiri' },
  description: 'A Thakali family hotel at Prithvi Chowk, Pokhara. Veg, chicken and mutton thali, rooms upstairs.',
};
export const viewport: Viewport = { themeColor: '#170608' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css2?family=Barlow:wght@400;500&family=Barlow+Condensed:wght@500;600;700&family=Instrument+Serif:ital@0;1&family=Mukta:wght@600;800&family=Fraunces:ital,opsz,wght@0,9..144,400..600;1,9..144,400..600&family=Inter:wght@400;500;600&family=Noto+Serif+Devanagari:wght@500;600&display=swap" rel="stylesheet" />
        <style dangerouslySetInnerHTML={{ __html: `${cssVars}:root{--dhaka:${dhakaTile()}}` }} />
      </head>
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <Providers>
          <SiteNav />
          <main id="main">{children}</main>
        </Providers>
      </body>
    </html>
  );
}
