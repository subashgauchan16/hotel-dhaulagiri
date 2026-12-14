import type { TierId } from '@dhaulagiri/core';

/** What a card is made of: its colour, weave, grain, the mountain engraved on it and the light across it. */
export function MembershipCardMaterial({ tier }: { tier: TierId }) {
  return (
    <div className={`mat mat-${tier}`} aria-hidden="true">
      <div className="mat-weave" />
      <img className="mat-mountain" src="/media/rewards-mountain.jpg" alt="" loading="eager" />
      <div className="mat-grain" />
      <div className="mat-light" />
    </div>
  );
}
