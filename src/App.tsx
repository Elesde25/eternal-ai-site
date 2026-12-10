import { useEffect, useRef, useState } from 'react';
import HeroCanvas from './components/HeroCanvas';
import Method from './components/Method';
import Capabilities from './components/Capabilities';

import { EMAIL, DOMAIN } from './site';

const TICKER = [
  'New websites',
  'Redesigns',
  'Care plans',
  'Content updates',
  'Hosting',
  'Page speed',
  'Forms that work',
  'Search basics',
];

const PROBLEMS = [
  {
    n: '01',
    title: 'Live, then forgotten.',
    body: 'The site ships with launch energy. A year later the team page is wrong, the prices are old, the contact form is broken and nobody has the login.',
  },
  {
    n: '02',
    title: 'Every small change is a new quote.',
    body: 'The agency leaves after the invoice. A new photo, a new service page, a typo: each one becomes a project, a meeting and a three-week wait.',
  },
  {
    n: '03',
    title: 'Slow, dated, quietly losing work.',
    body: 'People look you up before they call. If the site loads slowly, breaks on a phone or looks five years old, the deal is lost before the first meeting.',
  },
];

function Ring() {
  return (
    <svg className="ring-svg" viewBox="0 0 400 400" aria-hidden="true">
      <defs>
        <path
          id="ringPath"
          d="M200,200 m-150,0 a150,150 0 1,1 300,0 a150,150 0 1,1 -300,0"
          fill="none"
        />
      </defs>
      <g className="ring-spin">
        <text className="ring-text">
          <textPath href="#ringPath" startOffset="22%">
            ETERNITY AI GROUP ✦ KEPT FRESH ✦
          </textPath>
        </text>
      </g>
      <circle cx="200" cy="200" r="112" className="ring-dash" fill="none" />
      <circle cx="200" cy="200" r="150" className="ring-solid" fill="none" />
      <path
        d="M148 200c0-22 32-30 52-6 20 24 52 16 52-6s-32-30-52-6c-20 24-52 16-52 6Z"
        className="ring-inf"
      />
    </svg>
  );
}

export default function App() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const formRef = useRef<HTMLFormElement | null>(null);
  const [sent, setSent] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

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

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get('name') ?? '').trim();
    const company = String(data.get('company') ?? '').trim();
    const message = String(data.get('message') ?? '').trim();
    const subject = encodeURIComponent(`New enquiry — ${company || name || 'website'}`);
    const body = encodeURIComponent(
      `Name: ${name}\nCompany: ${company}\n\n${message}\n`,
    );
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
    setSent(true);
  };

  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>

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
              Method
            </a>
            <a href="#capabilities" onClick={() => setMenuOpen(false)}>
              What we do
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
