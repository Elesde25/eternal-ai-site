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

export default function Manifesto() {
  return (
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
            Eternity AI Group is a small studio that builds websites and looks after them.
            We take fewer projects than we are offered, we answer within two working days,
            and we keep every site we build on a monthly care plan — so it never drifts out
            of date.
          </footer>
        </blockquote>
      </div>
    </section>
  );
}
