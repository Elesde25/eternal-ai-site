export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero-glow" aria-hidden="true" />

      <div className="hero-inner">
        <div className="hero-copy">
          <p className="eyebrow">
            <span className="dot" aria-hidden="true" />
            Eternity AI Group · Websites, built once
          </p>

          <h1 className="hero-title">
            <span className="line">
              <span>One site,</span>
            </span>
            <span className="line">
              <span>built right,</span>
            </span>
            <span className="line">
              <span>
                <em>yours to keep.</em>
              </span>
            </span>
          </h1>

          <p className="hero-sub">
            We design and build one clear website for your business. You get a couple of
            hours with us to settle the words, the colours and the photos. Then we hand
            over the files and the code, and you host it wherever you like.
          </p>

          <div className="hero-actions">
            <a className="btn btn-solid" href="#contact">
              <span>Tell us about your business</span>
              <svg viewBox="0 0 16 16" aria-hidden="true">
                <path d="M2 8h11M9 3.5 13.5 8 9 12.5" />
              </svg>
            </a>
            <a className="btn btn-ghost" href="#price">
              <span>See the price</span>
            </a>
          </div>

          <p className="hero-note">
            $1,500 one time · Files and code are yours · Upkeep $500 a month, only if you
            want it
          </p>
        </div>

        <aside className="hero-offer" aria-label="What a site costs">
          <p className="offer-label">
            <span className="num">01</span> The site
          </p>
          <p className="offer-price">
            <sup>$</sup>1,500
          </p>
          <p className="offer-when">one time, all in</p>

          <ul className="offer-list">
            <li>Up to six pages, written and built</li>
            <li>One working session, about two hours</li>
            <li>Two rounds of changes</li>
            <li>Live in about three weeks</li>
          </ul>

          <p className="offer-foot">
            <a href="#price">
              What is included <span aria-hidden="true">↗</span>
            </a>
          </p>
        </aside>
      </div>

      <div className="hero-foot">
        <span className="scroll-cue">
          <span className="scroll-line" aria-hidden="true" />
          Scroll
        </span>
        <span className="hero-est">Yours to host, yours to edit — 2026</span>
      </div>
    </section>
  );
}
