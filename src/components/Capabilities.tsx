import { useCallback } from 'react';

const ITEMS = [
  {
    n: '01',
    title: 'The words',
    body: 'Somebody has to write the pages. We do it with you, in your voice, and cut the marketing padding that makes people stop reading.',
    tags: ['Copy', 'Tone', 'Pages'],
  },
  {
    n: '02',
    title: 'The design',
    body: 'Colours, type and layout that fit what you sell. A strong first screen, then pages that are easy to skim on a phone.',
    tags: ['Design', 'Mobile', 'Layout'],
  },
  {
    n: '03',
    title: 'The build',
    body: 'Fast pages, no page builder. Every form lands in your inbox, every link works, and nothing shifts around while it loads.',
    tags: ['Code', 'Speed', 'Forms'],
  },
  {
    n: '04',
    title: 'The handover',
    body: 'The files, the images and the code are yours. We sit with you for a short walkthrough, so you or any developer can change the site later. No lock-in.',
    tags: ['Source code', 'Files', 'Walkthrough'],
  },
  {
    n: '05',
    title: 'Search basics',
    body: 'One clear page per service, honest titles and descriptions, a sitemap, and the site set up so Google can find it. No tricks, no promises.',
    tags: ['Titles', 'Sitemap', 'Google'],
  },
  {
    n: '06',
    title: 'Upkeep, if you want it',
    body: 'One round of changes a month, on a call or by email. $500 a month, and you can stop whenever you like. The site keeps working without us.',
    tags: ['Monthly', 'Optional'],
  },
];

export default function Capabilities() {
  const onMove = useCallback((e: React.PointerEvent<HTMLDivElement>) => {
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    el.style.setProperty('--my', `${e.clientY - rect.top}px`);
  }, []);

  return (
    <div className="cap-grid">
      {ITEMS.map((c, i) => (
        <div
          key={c.n}
          className="cap-card"
          onPointerMove={onMove}
          data-reveal
          style={{ transitionDelay: `${(i % 3) * 70}ms` }}
        >
          <span className="cap-num">{c.n}</span>
          <h3>{c.title}</h3>
          <p>{c.body}</p>
          <ul className="cap-tags">
            {c.tags.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
          <span className="cap-arrow" aria-hidden="true">
            ↗
          </span>
        </div>
      ))}
    </div>
  );
}
