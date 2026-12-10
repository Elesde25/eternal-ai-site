        <main id="main">
        {/* ── Hero ───────────────────────────────────────────── */}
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
                them. New pages, new offers, faster load times, working forms. One small
                team on a monthly care plan.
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

              <p className="hero-note">
                New builds and monthly care plans. No lock-in contract.
              </p>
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

        {/* ── Ticker ─────────────────────────────────────────── */}
        <div className="ticker" aria-hidden="true">
          <div className="ticker-track">
            {[0, 1].map((dup) => (
              <div className="ticker-row" key={dup}>
                {TICKER.map((t) => (
                  <span key={t + dup}>
                    {t}
                    <i>✦</i>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* ── Approach ───────────────────────────────────────── */}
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
                A site launches. Everyone is proud of it. Then the person who built it
                moves on, the work changes, and the site slowly starts telling the wrong
                story. We have watched it happen often enough to build against it.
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

        {/* ── Method ─────────────────────────────────────────── */}
        <section className="section method" id="method">
          <div className="wrap">
            <div className="sec-head tight">
              <p className="label" data-reveal>
                <span className="num">02</span> The method
              </p>
              <h2 className="h2" data-reveal style={{ transitionDelay: '60ms' }}>
                Four moves, <em>one outcome.</em>
              </h2>
            </div>
            <Method />
          </div>
        </section>

        {/* ── Capabilities ───────────────────────────────────── */}
        <section className="section caps" id="capabilities">
          <div className="wrap">
            <div className="sec-head tight">
              <p className="label" data-reveal>
                <span className="num">03</span> What we do
              </p>
              <h2 className="h2" data-reveal style={{ transitionDelay: '60ms' }}>
                Websites, <em>and the upkeep.</em>
              </h2>
            </div>
            <Capabilities />
          </div>
        </section>

        {/* ── Manifesto ──────────────────────────────────────── */}
        <section className="manifesto">
          <div className="wrap manifesto-inner">
            <div className="manifesto-ring" data-reveal>
              <Ring />
            </div>
            <blockquote className="manifesto-quote" data-reveal>
              <p>
                A good site is not a one-off. <em>It is a habit.</em>
              </p>
              <footer>
                Eternity AI Group is a small studio that builds websites and looks after
                them. We take fewer projects than we are offered, we answer within two
                working days, and we keep every site we build on a monthly care plan — so
                it never drifts out of date.
              </footer>
            </blockquote>
          </div>
        </section>

        {/* ── Contact ────────────────────────────────────────── */}
        <section className="section contact" id="contact">
          <div className="wrap contact-grid">
            <div className="contact-copy">
              <p className="label" data-reveal>
                <span className="num">04</span> Contact
              </p>
              <h2 className="h2 big" data-reveal style={{ transitionDelay: '60ms' }}>
                Send us your address. <em>We will look.</em>
              </h2>
              <p className="lede" data-reveal style={{ transitionDelay: '120ms' }}>
                Give us your current site, or the site you wish you had. You get a short
                reply within two working days: what we would change, what it costs, and
                whether a new build or a monthly care plan fits better.
              </p>

              <a className="contact-mail" href={`mailto:${EMAIL}`} data-reveal>
                <span className="contact-mail-label">Write to us</span>
                <span className="contact-mail-addr">{EMAIL}</span>
              </a>
            </div>

            <form className="contact-form" ref={formRef} onSubmit={onSubmit} data-reveal>
              <div className="field">
                <label htmlFor="name">Your name</label>
                <input id="name" name="name" type="text" required autoComplete="name" />
              </div>
              <div className="field">
                <label htmlFor="company">Company</label>
                <input id="company" name="company" type="text" autoComplete="organization" />
              </div>
              <div className="field">
                <label htmlFor="message">
                  What do you need? A new site, a redesign, or upkeep.
                </label>
                <textarea id="message" name="message" rows={4} required />
              </div>
              <button className="btn btn-solid wide" type="submit">
                <span>{sent ? 'Opening your mail app…' : 'Send the brief'}</span>
                <svg viewBox="0 0 16 16" aria-hidden="true">
                  <path d="M2 8h11M9 3.5 13.5 8 9 12.5" />
                </svg>
              </button>
              <p className="form-note">
                This opens your mail app with the brief filled in. No data is stored on
                this page.
              </p>
            </form>
          </div>
        </section>

        {/* ── Footer ─────────────────────────────────────────── */}
        <footer className="footer">
          <div className="wrap">
            <div className="footer-top">
              <div className="footer-brand">
                <span className="mark-inf">∞</span>
                <p>
                  Eternity AI Group
                  <br />
                  <span>Websites, built and kept fresh.</span>
                </p>
              </div>
              <nav className="footer-nav" aria-label="Footer">
                <a href="#approach">Approach</a>
                <a href="#method">Method</a>
                <a href="#capabilities">What we do</a>
                <a href="#contact">Contact</a>
              </nav>
              <div className="footer-meta">
                <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
                <span>{DOMAIN}</span>
              </div>
            </div>

            <div className="footer-word" aria-hidden="true">
              ETERNAL AI
            </div>

            <div className="footer-base">
              <span>© 2026 Eternity AI Group</span>
              <span>Designed, built and kept by us.</span>
            </div>
          </div>
        </footer>
      </main>
    </>
  );
}
