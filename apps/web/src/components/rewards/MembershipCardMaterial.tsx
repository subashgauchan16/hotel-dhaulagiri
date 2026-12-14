import type { TierId } from '@dhaulagiri/core';
import { pic } from '@/lib/pic';

/** What a card is made of: its colour, weave, grain, the mountain engraved on it and the light across it. */
export function MembershipCardMaterial({ tier }: { tier: TierId }) {
  return (
    <div className={`mat mat-${tier}`} aria-hidden="true">
      <div className="mat-weave" />
      <img className="mat-mountain" {...pic('rewards-mountain.jpg', '240px')} alt="" loading="eager" />
      <div className="mat-grain" />
      <div className="mat-light" />
    </div>
  );
}
