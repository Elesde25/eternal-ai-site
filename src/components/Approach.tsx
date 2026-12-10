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
            Most business sites <em>go stale.</em>
          </h2>
          <p className="lede" data-reveal style={{ transitionDelay: '120ms' }}>
            A site launches. Everyone is proud of it. Then the person who built it moves
            on, the work changes, and the site slowly starts telling the wrong story. We
            have watched it happen often enough to build against it.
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
            So we do the opposite:
            <em> we build the site, then we stay to keep it current.</em>
          </p>
        </div>
      </div>
    </section>
  );
}
