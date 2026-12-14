import type { Metadata } from 'next';
import { Journey } from '@/components/Journey';

export const metadata: Metadata = { title: 'Step inside', description: 'A short walk-in film: through the door of Hotel Dhaulagiri, to the table, the thali, our family and the rooms upstairs.' };

export default function JourneyPage() { return <Journey />; }
