import { useEffect, useState } from 'react';

export default function SiteNav() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`nav ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="nav-inner">
        <a className="mark" href="#top" aria-label="Eternal AI home">
          <span className="mark-inf">∞</span>
          <span className="mark-word">Eternal&nbsp;AI</span>
        </a>

        <nav className={`nav-links ${menuOpen ? 'is-open' : ''}`} aria-label="Main">
          <a href="#approach" onClick={() => setMenuOpen(false)}>
            Approach
          </a>
          <a href="#method" onClick={() => setMenuOpen(false)}>
            How it works
          </a>
          <a href="#capabilities" onClick={() => setMenuOpen(false)}>
            What you get
          </a>
          <a href="#price" onClick={() => setMenuOpen(false)}>
            Price
          </a>
          <a href="#contact" onClick={() => setMenuOpen(false)}>
            Contact
          </a>
        </nav>

        <div className="nav-actions">
          <a className="nav-cta" href="#contact">
            Start a project
          </a>
          <button
            className={`burger ${menuOpen ? 'is-open' : ''}`}
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Menu"
            aria-expanded={menuOpen}
          >
            <span />
            <span />
          </button>
        </div>
      </div>
    </header>
  );
}
