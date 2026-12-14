import type { Metadata } from 'next';
import { IS_DEMO } from '@dhaulagiri/core';
import { RewardsExperience } from '@/components/rewards/RewardsExperience';
import { RewardsHero } from '@/components/rewards/RewardsHero';
import './rewards.css';

export const metadata: Metadata = { title: 'Rewards', description: 'Guest, then friend, then family. Hotel Dhaulagiri counts visits, not money: Pahuna, Saathi and Pariwar membership and what each visit brings.' };

export default function RewardsPage() {
  return (
    <div className="rw">
      <RewardsHero />
      <RewardsExperience demo={IS_DEMO} />
    </div>
  );
}
