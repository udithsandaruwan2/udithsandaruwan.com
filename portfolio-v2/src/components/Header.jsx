import { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { profile, socials } from '../data/profile';

// Uses the visitor's own clock: morning from 5:00, afternoon from 12:00, evening from 17:00.
const greetingNow = () => {
  const hour = new Date().getHours();
  if (hour >= 5 && hour < 12) return 'Good morning!';
  if (hour >= 12 && hour < 17) return 'Good afternoon!';
  return 'Good evening!';
};

// Keeps the greeting right while the page stays open, and when a visitor comes back to the tab.
const useGreeting = () => {
  const [greeting, setGreeting] = useState(greetingNow);

  useEffect(() => {
    const update = () => setGreeting(greetingNow());
    const timer = setInterval(update, 30_000);
    document.addEventListener('visibilitychange', update);
    return () => {
      clearInterval(timer);
      document.removeEventListener('visibilitychange', update);
    };
  }, []);

  return greeting;
};

const pages = [
  { to: '/', label: 'Index' },
  { to: '/about', label: 'About' },
  { to: '/projects', label: 'Projects' },
];

const Header = () => {
  const [open, setOpen] = useState(false);
  const greeting = useGreeting();

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (event) => event.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <header className={`header wrap${open ? ' is-open' : ''}`}>
      <Link to="/" className="header-home" aria-label={`${profile.name}, index`}>
        <span className="header-greeting">{greeting}</span>
        <span className="header-name">{profile.name}</span>
      </Link>

      <button
        type="button"
        className="menu-button"
        aria-expanded={open}
        aria-controls="menu"
        onClick={() => setOpen(!open)}
      >
        {open ? 'Close' : 'Menu'}
      </button>

      <div id="menu" className="menu" data-lenis-prevent>
        <ul className="slashed header-socials" aria-label="Socials">
          {socials.map((item) => (
            <li key={item.short}>
              <a href={item.url} target="_blank" rel="noopener noreferrer" aria-label={item.name}>
                <span className="short">{item.short}</span>
                <span className="long">{item.name}</span>
              </a>
            </li>
          ))}
        </ul>
        <nav className="header-nav" aria-label="Main">
          <ul className="slashed">
            {pages.map((page) => (
              <li key={page.to}>
                <NavLink to={page.to} end onClick={() => setOpen(false)}>{page.label}</NavLink>
              </li>
            ))}
          </ul>
          <a className="underlined" href="#contact" onClick={() => setOpen(false)}>Let’s talk!</a>
        </nav>
      </div>
    </header>
  );
};

export default Header;
