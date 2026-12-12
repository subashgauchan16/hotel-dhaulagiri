import type { Metadata } from 'next';
import { cssVars } from '@dhaulagiri/tokens';
import { Sidebar } from '@/components/Sidebar';
import './globals.css';

export const metadata: Metadata = { title: { default: 'Dhaulagiri Desk', template: '%s · Dhaulagiri Desk' }, description: 'Management dashboard prototype for Hotel Dhaulagiri.' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link href="https://fonts.googleapis.com/css2?family=Barlow:wght@400;500;600&family=Barlow+Condensed:wght@500;600&family=Instrument+Serif&display=swap" rel="stylesheet" />
        <style dangerouslySetInnerHTML={{ __html: cssVars }} />
      </head>
      <body>
        <div className="shell">
          <Sidebar />
          <div className="main">
            <div className="demo" role="note"><strong>Demonstration data.</strong> Every figure, order, guest and staff name on this dashboard is invented to show the layout. Nothing here is connected to the hotel yet.</div>
            <main>{children}</main>
          </div>
        </div>
      </body>
    </html>
  );
}
