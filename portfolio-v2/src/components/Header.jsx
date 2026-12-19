import { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { profile, socials } from '../data/profile';

const hour = new Date().getHours();
const greeting = hour < 12 ? 'Good morning!' : hour < 18 ? 'Good afternoon!' : 'Good evening!';

const pages = [
  { to: '/', label: 'Index' },
  { to: '/about', label: 'About' },
  { to: '/projects', label: 'Projects' },
];

const Header = () => {
  const [open, setOpen] = useState(false);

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
