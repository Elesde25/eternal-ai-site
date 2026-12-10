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
          <textPath href="#ringPath" startOffset="18%">
            START A PROJECT ✦ TELL US ABOUT YOUR SITE ✦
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

export default function Manifesto() {
  return (
    <section className="manifesto">
      <div className="wrap manifesto-inner">
        <div className="manifesto-ring" data-reveal>
          <a
            className="ring-cta"
            href="#contact"
            aria-label="Start a project with Eternity AI Group"
          >
            <Ring />
            <span className="ring-core" aria-hidden="true">
              ∞
            </span>
          </a>
        </div>

        <blockquote className="manifesto-quote" data-reveal>
          <p>
            The best website is the one <em>you can still change next year.</em>
          </p>
          <footer>
            Eternity AI Group is a small studio. We build one site at a time, we hand over
            the files, and we stay on only if you ask us to. Write to us and a person
            answers, usually the same day.
          </footer>
        </blockquote>
      </div>
    </section>
  );
}
