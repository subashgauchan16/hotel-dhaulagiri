import { Ornament } from './HeritagePattern';
import { pic } from '@/lib/pic';

/** The opening: the programme's one idea, set like an invitation, with the village drawn behind it. */
export function RewardsHero() {
  return (
    <header className="rw-hero">
      <img className="rw-hero-art" {...pic('rewards-village.jpg', '(min-width: 900px) 64vw, 108vw')} fetchPriority="high" width={1024} height={688} alt="Pen drawing of stone houses in a Mustang village, firewood stacked on their flat roofs, below a broad snow mountain." />
      <div className="rw-hero-copy">
        <p className="rw-kicker">Rewards at Hotel Dhaulagiri</p>
        <h1>Guest, then friend, then&nbsp;family.</h1>
        <p className="rw-ne" lang="ne">पाहुना · साथी · परिवार</p>
        <Ornament />
        <p className="rw-lede">We count visits, not money. Come back, and the card changes with you.</p>
      </div>
    </header>
  );
}
