import type { Metadata } from 'next';
import { TableBooker } from '@/components/TableBooker';

export const metadata: Metadata = { title: 'Book a table', description: 'Request a table or the cabin at Hotel Dhaulagiri, Prithvi Chowk, Pokhara.' };

export default function TablePage() {
  return (
    <div className="page">
      <header className="page-head"><p className="np gold" lang="ne">एक्लै नआउनुहोस्।</p><h1>Keep a table for us.</h1>
        <p>Pick the day, the time and where you would like to sit. We will hold it once the hotel confirms.</p></header>
      <img className="visit-img" src="/media/cabin-friends.jpg" alt="Friends eating together in the cabin beside reception." />
      <TableBooker />
    </div>
  );
}
