import { useState } from 'react';
import { EMAIL } from '../site';

export default function Contact() {
  const [sent, setSent] = useState(false);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get('name') ?? '').trim();
    const company = String(data.get('company') ?? '').trim();
    const message = String(data.get('message') ?? '').trim();
    const subject = encodeURIComponent(`New enquiry — ${company || name || 'website'}`);
    const body = encodeURIComponent(`Name: ${name}\nCompany: ${company}\n\n${message}\n`);
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
    setSent(true);
  };

  return (
    <section className="section contact" id="contact">
      <div className="wrap contact-grid">
        <div className="contact-copy">
          <p className="label" data-reveal>
            <span className="num">05</span> Contact
          </p>
          <h2 className="h2 big" data-reveal style={{ transitionDelay: '60ms' }}>
            Send us your address. <em>We will look.</em>
          </h2>
          <p className="lede" data-reveal style={{ transitionDelay: '120ms' }}>
            Send the site you have, or the one you wish you had. You get a short reply
            within two working days: what we would change, what it costs, and what happens
            next. No call needed unless you want one.
          </p>

          <a className="contact-mail" href={`mailto:${EMAIL}`} data-reveal>
            <span className="contact-mail-label">Write to us</span>
            <span className="contact-mail-addr">{EMAIL}</span>
          </a>
        </div>

        <form className="contact-form" onSubmit={onSubmit} data-reveal>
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
              What do you need? A new site, or upkeep on the one you have.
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
            This opens your mail app with the brief filled in. No data is stored on this
            page.
          </p>
        </form>
      </div>
    </section>
  );
}
