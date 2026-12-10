import { PROBLEMS } from '../content';

export default function Approach() {
  return (
    <section className="section approach" id="approach">
      <div className="wrap">
        <div className="sec-head">
          <p className="label" data-reveal>
            <span className="num">01</span> The honest part
          </p>
          <h2 className="h2" data-reveal style={{ transitionDelay: '60ms' }}>
            A site is easy to launch. <em>Hard to keep.</em>
          </h2>
          <p className="lede" data-reveal style={{ transitionDelay: '120ms' }}>
            We have watched the same three things go wrong, often enough to build against
            them. They are never the fault of the business. They are what happens when a
            site is made once and then left alone.
          </p>
        </div>

        <div className="problem-grid">
          {PROBLEMS.map((p, i) => (
            <article
              key={p.n}
              className="problem"
              data-reveal
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              <span className="problem-num">{p.n}</span>
              <h3>{p.title}</h3>
              <p>{p.body}</p>
            </article>
          ))}
        </div>

        <div className="approach-statement" data-reveal>
          <p>
            So we build the site once, properly, and hand you the keys.
            <em> If you want us to keep it fresh, we do that too.</em>
          </p>
        </div>
      </div>
    </section>
  );
}
