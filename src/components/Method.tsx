import { useEffect, useRef, useState } from 'react';

const STEPS = [
  {
    n: '01',
    title: 'Look',
    lead: 'One call, and a look at what you have.',
    body: 'You tell us what you sell and who buys it. We open your current site, or a competitor you like, and say what we would keep, cut and move. Free, and no slide deck.',
    meta: 'Week 1 · free',
  },
  {
    n: '02',
    title: 'Design',
    lead: 'You see a real page, not a picture of one.',
    body: 'We design in the browser, so you open it on your own phone and click through it. Colours, words, photos. Two rounds of changes, then we agree on it.',
    meta: 'Weeks 1–2',
  },
  {
    n: '03',
    title: 'Build',
    lead: 'Live, then handed over.',
    body: 'We build the pages, send the forms to your inbox, check it on a phone and launch it. Then you get the code, the images and a short walkthrough. You host it wherever you want.',
    meta: '$1,500 · one time',
  },
  {
    n: '04',
    title: 'Upkeep',
    lead: 'Only if you want it.',
    body: 'Each month, send an email or have a one-hour call with the new prices, offers or photos. We make the changes and put them live. $500 a month, stop any time. If you would rather do it yourself, the code is already yours.',
    meta: 'Optional · $500 a month',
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
