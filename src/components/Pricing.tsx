const SITE = [
  'Up to six pages, written and built',
  'One working session, about two hours, for colours, wording and photos',
  'Two rounds of changes',
  'Live on the web in about three weeks',
  'The design files, the images and the code, all yours',
  'No hosting bill from us — you host it anywhere',
];

const CARE = [
  'One round of changes a month',
  'A one-hour call, or an email with what changed',
  'New prices, offers, photos, extra pages',
  'We make the changes and put them live',
  'Cancel any month you like',
  'The site keeps running without us',
];

export default function Pricing() {
  return (
    <div className="price-grid">
      <article className="price-card" data-reveal>
        <header>
          <h3>The site</h3>
          <p className="price-tag">one time</p>
        </header>

        <p className="price-num">
          <sup>$</sup>1,500
        </p>

        <ul className="price-list">
          {SITE.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>

        <a className="btn btn-solid wide" href="#contact">
          <span>Start your site</span>
          <svg viewBox="0 0 16 16" aria-hidden="true">
            <path d="M2 8h11M9 3.5 13.5 8 9 12.5" />
          </svg>
        </a>
      </article>

      <article className="price-card optional" data-reveal style={{ transitionDelay: '90ms' }}>
        <header>
          <h3>Upkeep</h3>
          <p className="price-tag">optional</p>
        </header>

        <p className="price-num">
          <sup>$</sup>500
          <small style={{ display: 'block', marginLeft: 0, marginTop: '12px' }}>
            a month
          </small>
        </p>

        <ul className="price-list">
          {CARE.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>

        <a className="btn btn-ghost wide" href="#contact">
          <span>Ask about upkeep</span>
          <svg viewBox="0 0 16 16" aria-hidden="true">
            <path d="M2 8h11M9 3.5 13.5 8 9 12.5" />
          </svg>
        </a>
      </article>
    </div>
  );
}
