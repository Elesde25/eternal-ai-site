import { EMAIL, DOMAIN } from '../site';

export default function SiteFooter() {
  return (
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
  );
}
