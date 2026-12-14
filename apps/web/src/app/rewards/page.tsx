import type { Metadata, Viewport } from 'next';
import { IS_DEMO } from '@dhaulagiri/core';
import { heritage, heritageVars } from '@dhaulagiri/tokens';
import { HeritageBand } from '@/components/rewards/HeritagePattern';
import { RewardsExperience } from '@/components/rewards/RewardsExperience';
import { RewardsHero } from '@/components/rewards/RewardsHero';
import './rewards.css';

export const metadata: Metadata = { title: 'Rewards', description: 'Guest, then friend, then family. Hotel Dhaulagiri counts visits, not money: Pahuna, Saathi and Pariwar membership and what each visit brings.' };
export const viewport: Viewport = { themeColor: heritage.ivory };

export default function RewardsPage() {
  return (
    <div className="rw">
      <style dangerouslySetInnerHTML={{ __html: `.rw,body:has(.rw){${heritageVars}}` }} />
      <HeritageBand className="rw-top" />
      <RewardsHero />
      <RewardsExperience demo={IS_DEMO} />
    </div>
  );
}
