import { useState } from 'react';
import { portraits } from '../data/portraits';
import { profile, socials } from '../data/profile';

const Contact = () => {
  const [status, setStatus] = useState('idle');

  const handleSubmit = async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    setStatus('sending');
    try {
      const response = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams(new FormData(form)).toString(),
      });
      if (!response.ok) throw new Error(`Form returned ${response.status}`);
      form.reset();
      setStatus('sent');
    } catch {
      setStatus('failed');
    }
  };

  return (
    <footer className="contact" id="contact">
      {portraits.contact && <img className="contact-image" src={portraits.contact} alt="" loading="lazy" />}
      <div className="wrap contact-grid">
        <div className="contact-intro" data-reveal>
          <h2 className="display">Take<br />a <span className="accent">seat</span></h2>
          <p>Tell me what your business needs, or what you want to learn.</p>
          <a className="underlined contact-mail" href={`mailto:${profile.email}`}>{profile.email}</a>
        </div>

        <form data-reveal name="contact" method="POST" data-netlify="true" data-netlify-honeypot="bot-field" onSubmit={handleSubmit}>
          <input type="hidden" name="form-name" value="contact" />
          <p hidden>
            <label>Leave this empty: <input name="bot-field" tabIndex={-1} autoComplete="off" /></label>
          </p>
          <label htmlFor="name">Your name</label>
          <input id="name" name="name" type="text" required autoComplete="name" />
          <label htmlFor="email">Your email</label>
          <input id="email" name="email" type="email" required autoComplete="email" />
          <label htmlFor="message">Your message</label>
          <textarea id="message" name="message" required rows={4} />
          <button type="submit" disabled={status === 'sending'}>
            {status === 'sending' ? 'Sending…' : 'Send message'}
          </button>
          <p className="form-status" role="status">
            {status === 'sent' && 'Message sent. I’ll reply by email.'}
            {status === 'failed' && (
              <>Your message didn’t send. Please email <a href={`mailto:${profile.email}`}>{profile.email}</a> instead.</>
            )}
          </p>
        </form>
      </div>

      <div className="wrap contact-foot">
        <p>© {new Date().getFullYear()} {profile.name}</p>
        <ul className="slashed">
          {socials.map((item) => (
            <li key={item.short}><a href={item.url} target="_blank" rel="noopener noreferrer">{item.name}</a></li>
          ))}
          <li><a href={profile.cv} target="_blank" rel="noopener noreferrer">CV</a></li>
        </ul>
        <a href="#main">Back to top</a>
      </div>
    </footer>
  );
};

export default Contact;
