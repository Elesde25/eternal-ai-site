import { useEffect, useRef, useState } from 'react';

const STEPS = [
  {
    n: '01',
    title: 'Look',
    lead: 'One call, and we read your site.',
    body: 'You tell us what the business does and who it talks to. We open your current site, find where it loses people, and say what we would keep. No jargon, no deck.',
    meta: 'Week 1 · free',
  },
  {
    n: '02',
    title: 'Design',
    lead: 'You see the real page.',
    body: 'We design in the browser, so you click through a working page on your own phone — not a picture of one. Two rounds of changes, then it is agreed.',
    meta: 'Weeks 1–2',
  },
  {
    n: '03',
    title: 'Build',
    lead: 'Live in three to four weeks.',
    body: 'Fast pages, clean copy, forms that reach your inbox, and a site you can edit. We set up the domain, email routing and analytics before launch day.',
    meta: 'Weeks 2–5',
  },
  {
    n: '04',
    title: 'Keep',
    lead: 'Fresh every month.',
    body: 'On the care plan we update content, add pages, fix anything broken, watch the speed and send a short monthly note of what changed. Leave whenever you like — the site is yours.',
    meta: 'Care plan · monthly',
  },
];

export default function Method() {
  const [active, setActive] = useState(0);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const nodes = itemRefs.current.filter(Boolean) as HTMLDivElement[];
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            const idx = Number((e.target as HTMLElement).dataset.idx);
            setActive(idx);
          }
        });
      },
      { rootMargin: '-45% 0px -45% 0px', threshold: 0 },
    );
    nodes.forEach((n) => io.observe(n));
    return () => io.disconnect();
  }, []);

  const current = STEPS[active];

  return (
    <div className="method-grid">
      <aside className="method-sticky">
        <div className="method-big">
          <span className="method-big-num" key={current.n}>
            {current.n}
          </span>
          <span className="method-big-line" aria-hidden="true" />
        </div>
        <h3 className="method-big-title" key={current.title}>
          {current.title}
        </h3>
        <p className="method-big-meta">{current.meta}</p>
        <div className="method-track" aria-hidden="true">
          {STEPS.map((s, i) => (
            <span key={s.n} className={i <= active ? 'on' : ''} />
          ))}
        </div>
      </aside>

      <div className="method-list">
        {STEPS.map((s, i) => (
          <div
            key={s.n}
            data-idx={i}
            ref={(el) => {
              itemRefs.current[i] = el;
            }}
            className={`method-item ${i === active ? 'is-active' : ''}`}
            data-reveal
            style={{ transitionDelay: `${i * 60}ms` }}
          >
            <div className="method-item-head">
              <span className="method-item-num">{s.n}</span>
              <h4>{s.title}</h4>
            </div>
            <p className="method-item-lead">{s.lead}</p>
            <p className="method-item-body">{s.body}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
