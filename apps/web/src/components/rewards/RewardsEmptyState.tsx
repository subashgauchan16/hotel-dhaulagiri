import Link from 'next/link';
import { Loader } from '@/components/Heritage';
import { HeritageBand } from './HeritagePattern';

/** Shown while the card loads. */
export function RewardsSkeleton() {
  return <div className="rw-wait"><Loader label="Finding your card" /></div>;
}

/** Shown when there is no member to show: not signed in, or membership could not be read. */
export function RewardsEmptyState({ reason }: { reason?: string }) {
  return (
    <section className="rw-none" aria-labelledby="none-h">
      <div className="rw-none-card" aria-hidden="true"><HeritageBand vertical /><span>Hotel Dhaulagiri</span></div>
      <div>
        <h2 id="none-h">Your card starts with your first visit.</h2>
        <p>{reason ?? 'There is no membership to show yet.'} Come and eat with us, or stay a night, and ask our staff for a card.</p>
        <Link className="rw-btn" href="/visit">Find us</Link>
      </div>
    </section>
  );
}
