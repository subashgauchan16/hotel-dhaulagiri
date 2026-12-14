import type { Reward, RewardState } from '@dhaulagiri/core';

/** The small print for one reward, opened from its card. */
export function RewardDetails({ id, open, reward, state, stamps }: { id: string; open: boolean; reward: Reward; state: RewardState; stamps: number }) {
  return (
    <div id={id} className={`rdet${open ? ' open' : ''}`} inert={!open}>
      <div>
        <dl>
          <div><dt>Unlocks at</dt><dd>{reward.stamps} visits</dd></div>
          <div><dt>You have</dt><dd>{stamps} visit{stamps === 1 ? '' : 's'}</dd></div>
          <div><dt>Status</dt><dd>{state.state === 'redeemed' ? 'Already enjoyed' : state.state === 'available' ? 'Ready when you are' : `${state.remaining} more visit${state.remaining === 1 ? '' : 's'}`}</dd></div>
        </dl>
        <p>{state.state === 'locked' ? 'Keep coming back. It opens by itself when you get there.' : state.state === 'available' ? 'Show your card to our staff when you order or check in.' : 'Thank you for coming back to us.'}</p>
      </div>
    </div>
  );
}
