import type { Metadata } from 'next';
import Link from 'next/link';
import { STORY, STORY_GUIDES } from '@dhaulagiri/core';
import { thakaliFlag } from '@dhaulagiri/tokens';
import { CulturalDivider, DhakaBand } from '@/components/Heritage';
import { ThakaliFlag } from '@/components/ThakaliFlag';
import { pic } from '@/lib/pic';

export const metadata: Metadata = { title: 'Our story', description: 'Where Thakali food comes from: Thak Khola, the salt road and our family table in Pokhara, in English and Nepali.' };

export default function StoryPage() {
  return (
    <div className="page story">
      <header className="page-head">
        <p className="np gold" lang="ne">हाम्रो कथा · {STORY_GUIDES.ne}</p>
        <h1>Where our food comes from.</h1>
        <p className="story-lede">{STORY_GUIDES.en}, two picture-book guides. Every chapter is in English and in Nepali.</p>
      </header>
      <DhakaBand level="trim-c" className="story-trim" />
      <ol className="chapters">
        {STORY.map((c, i) => (
          <li key={c.id} className="chapter">
            <img {...pic(c.image, '(min-width: 900px) 560px, 100vw')} alt={c.alt} loading={i === 0 ? 'eager' : 'lazy'} width={1000} height={747} />
            <div className="chapter-copy">
              <p className="eyebrow gold">Chapter {i + 1} of {STORY.length}</p>
              <h2>{c.title.en}</h2>
              <p>{c.body.en}</p>
              <h3 className="np gold" lang="ne">{c.title.ne}</h3>
              <p className="np story-ne" lang="ne">{c.body.ne}</p>
            </div>
          </li>
        ))}
      </ol>
      <section className="flag-sec" aria-labelledby="flag-h">
        <CulturalDivider />
        <div className="flag-in">
          <ThakaliFlag className="flag-big" />
          <div className="flag-copy">
            <p className="eyebrow gold">Who we are</p>
            <h2 id="flag-h">The Thakali flag</h2>
            <p>Four level bands of equal height. From the top: red, green, white, black.</p>
            <ol className="flag-bands" aria-label="The bands, from the top">
              {thakaliFlag.bands.map(b => <li key={b.name}><i style={{ background: b.color }} aria-hidden="true" />{b.name}<span className="np" lang="ne">{b.nameNe}</span></li>)}
            </ol>
            <h3 className="np gold" lang="ne">थकाली झण्डा</h3>
            <p className="np story-ne" lang="ne">बराबर उचाइका चार तेर्सा पट्टी। माथिबाट तल: रातो, हरियो, सेतो र कालो।</p>
            <p className="fine">The flag stands for the Thakali community, so it is shown here as it is, with nothing added. The woven band you see across these pages is a different thing: Dhaka-style cloth-work, used as decoration.</p>
          </div>
        </div>
      </section>
      <div className="row story-end"><Link className="pill fill" href="/menu">See the menu</Link><Link className="pill" href="/stay">Book a room</Link></div>
      <p className="fine">Didi and Dai are invented characters, drawn with AI. The history follows published accounts of the Thakali people of Thak Khola. The woven band is a prototype pattern, to be replaced by a cloth photographed in Nepal.</p>
    </div>
  );
}
