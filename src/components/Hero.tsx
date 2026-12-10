import HeroCanvas from './HeroCanvas';

export default function Hero() {
  return (
    <section className="hero" id="top">
      <HeroCanvas />

      <div className="hero-inner">
        <div className="hero-copy">
          <p className="eyebrow">
            <span className="dot" aria-hidden="true" />
            Eternity AI Group · Design, build and upkeep
          </p>

          <h1 className="hero-title">
            <span className="line">
              <span>Websites,</span>
            </span>
            <span className="line">
              <span>built and kept</span>
            </span>
            <span className="line">
              <span>
                <em>fresh.</em>
              </span>
            </span>
          </h1>

          <p className="hero-sub">
            We design and build websites for growing businesses — then we look after
            them. New pages, new offers, faster load times, working forms. One small team
            on a monthly care plan.
          </p>

          <div className="hero-actions">
            <a className="btn btn-solid" href="#contact">
              <span>Show us your site</span>
              <svg viewBox="0 0 16 16" aria-hidden="true">
                <path d="M2 8h11M9 3.5 13.5 8 9 12.5" />
              </svg>
            </a>
            <a className="btn btn-ghost" href="#method">
              <span>How it works</span>
            </a>
          </div>

          <p className="hero-note">New builds and monthly care plans. No lock-in contract.</p>
        </div>
      </div>

      <div className="hero-foot">
        <span className="scroll-cue">
          <span className="scroll-line" aria-hidden="true" />
          Scroll
        </span>
        <span className="hero-est">Est. for the long term — 2026</span>
      </div>
    </section>
  );
}
