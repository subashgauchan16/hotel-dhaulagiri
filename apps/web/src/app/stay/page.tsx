import type { Metadata } from 'next';
import { BookingForm } from '@/components/BookingForm';

export const metadata: Metadata = { title: 'Stay' };

export default function StayPage() {
  return (
    <div className="page">
      <header className="page-head"><p className="np gold" lang="ne">यहीँ बास बस्नुहोस्।</p><h1>Stay the night. We will keep a bed for you.</h1>
        <p>Rooms 201–208, 301–308 and 401, above the dining room. Dinner is one staircase away.</p></header>
      <div className="band" />
      <BookingForm />
      <p className="fine">Room pictures are AI renderings based on a photo of our five-bed room, to show the layout of each size.</p>
    </div>
  );
}
