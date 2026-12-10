import { useCallback } from 'react';

const ITEMS = [
  {
    n: '01',
    title: 'New websites',
    body: 'A five to eight page site that says what you do, to the people who pay for it. Copy help, mobile first, forms that land in your inbox.',
    tags: ['Design', 'Copy', 'Build'],
  },
  {
    n: '02',
    title: 'Redesigns',
    body: 'Keep the pages that already win work. Rebuild the rest on a modern base: faster, readable on a phone, simple to edit.',
    tags: ['Audit', 'Rebuild', 'Migration'],
  },
  {
    n: '03',
    title: 'Care plans',
    body: 'The monthly part most studios skip. Content changes, bug fixes, backups and updates, handled within two working days.',
    tags: ['Upkeep', 'Fixes', 'Backups'],
  },
  {
    n: '04',
    title: 'New pages & campaigns',
    body: 'A landing page for the next launch, a case study, a new service, a page per location. Written, built and live the same week.',
    tags: ['Landing pages', 'Case studies'],
  },
  {
    n: '05',
    title: 'Speed, search & tracking',
    body: 'Faster images, clean titles and descriptions, a sitemap, and simple analytics so you can see which pages bring enquiries.',
    tags: ['Core Web Vitals', 'SEO basics', 'Analytics'],
  },
  {
    n: '06',
    title: 'Small AI add-ons',
    body: 'When it earns its place: a chat window that answers from your own pages, a quote form that reads attachments, a tidy inbox.',
    tags: ['Site chat', 'Forms', 'Intake'],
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
