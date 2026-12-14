import type { Metadata } from 'next';
import { ThaliBuilder } from '@/components/ThaliBuilder';

export const metadata: Metadata = { title: 'Build your thali', description: 'Start from a veg, chicken or mutton Thakali thali and add extras. See the total as you go.' };

export default function BuildPage() {
  return (
    <div className="page">
      <header className="page-head"><p className="np gold" lang="ne">आफ्नै थाली बनाउनुहोस्</p><h1>Set your own plate.</h1>
        <p>Every thali comes whole: rice, dal, curries, greens, pickle, papad and curd. Choose yours, then add to it.</p></header>
      <ThaliBuilder />
    </div>
  );
}
