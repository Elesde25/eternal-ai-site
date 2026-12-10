import { useEffect } from 'react';
import SiteNav from './components/SiteNav';
import Hero from './components/Hero';
import Approach from './components/Approach';
import Method from './components/Method';
import Capabilities from './components/Capabilities';
import Pricing from './components/Pricing';
import Manifesto from './components/Manifesto';
import Contact from './components/Contact';
import SiteFooter from './components/SiteFooter';
import { TICKER_RUN } from './content';

export default function App() {
  useEffect(() => {
    const nodes = Array.from(document.querySelectorAll('[data-reveal]'));
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('is-in');
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -8% 0px' },
    );
    nodes.forEach((n) => io.observe(n));
    return () => io.disconnect();
  }, []);

  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>

      <SiteNav />

      <main id="main">
        <Hero />

        {/* ── Ticker ─────────────────────────────────────────── */}
        <div className="ticker" aria-hidden="true">
          <div className="ticker-track">
            {[0, 1].map((dup) => (
              <div className="ticker-row" key={dup}>
                {TICKER_RUN.map((t, i) => (
                  <span key={`${dup}-${i}`}>
                    {t}
                    <i>✦</i>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>

        <Approach />

        {/* ── Method ─────────────────────────────────────────── */}
        <section className="section method" id="method">
          <div className="wrap">
            <div className="sec-head tight">
              <p className="label" data-reveal>
                <span className="num">02</span> How it works
              </p>
              <h2 className="h2" data-reveal style={{ transitionDelay: '60ms' }}>
                From the first call <em>to the handover.</em>
              </h2>
            </div>
            <Method />
          </div>
        </section>

        {/* ── What you get ───────────────────────────────────── */}
        <section className="section caps" id="capabilities">
          <div className="wrap">
            <div className="sec-head tight">
              <p className="label" data-reveal>
                <span className="num">03</span> What you get
              </p>
              <h2 className="h2" data-reveal style={{ transitionDelay: '60ms' }}>
                Everything in <em>the one price.</em>
              </h2>
            </div>
            <Capabilities />
          </div>
        </section>

        {/* ── Price ──────────────────────────────────────────── */}
        <section className="section price" id="price">
          <div className="wrap">
            <div className="sec-head tight">
              <p className="label" data-reveal>
                <span className="num">04</span> The price
              </p>
              <h2 className="h2" data-reveal style={{ transitionDelay: '60ms' }}>
                One price, <em>paid once.</em>
              </h2>
              <p className="lede" data-reveal style={{ transitionDelay: '120ms' }}>
                You pay for the site one time. Upkeep is a separate choice, made after the
                site is live, and you can say no. Either way, the site is yours.
              </p>
            </div>
            <Pricing />
            <p className="price-note">
              You host the site yourself; any host works and we will tell you which one we
              would pick. Hosting usually costs a few dollars a month, paid to the host.
            </p>
          </div>
        </section>

        <Manifesto />
        <Contact />
      </main>

      <SiteFooter />
    </>
  );
}
