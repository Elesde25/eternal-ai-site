import { useEffect } from 'react';
import SiteNav from './components/SiteNav';
import Hero from './components/Hero';
import Approach from './components/Approach';
import Method from './components/Method';
import Capabilities from './components/Capabilities';
import Manifesto from './components/Manifesto';
import Contact from './components/Contact';
import SiteFooter from './components/SiteFooter';
import { TICKER } from './content';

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

        <Approach />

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

        <Manifesto />
        <Contact />
      </main>

      <SiteFooter />
    </>
  );
}
