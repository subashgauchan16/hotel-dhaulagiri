import type { Metadata } from 'next';
import Link from 'next/link';
import { STORY, STORY_GUIDES } from '@dhaulagiri/core';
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
      <div className="row story-end"><Link className="pill fill" href="/menu">See the menu</Link><Link className="pill" href="/stay">Book a room</Link></div>
      <p className="fine">Didi and Dai are invented characters, drawn with AI. The history follows published accounts of the Thakali people of Thak Khola.</p>
    </div>
  );
}
