import { useEffect } from 'react';
import { Link, Route, Routes, useLocation } from 'react-router-dom';
import Header from './components/Header';
import Contact from './components/Contact';
import Home from './pages/Home';
import About from './pages/About';
import Projects from './pages/Projects';

const titles = {
  '/': 'Udith Sandaruwan | Full stack developer',
  '/about': 'About | Udith Sandaruwan',
  '/projects': 'Projects | Udith Sandaruwan',
};

const NotFound = () => (
  <section className="page-head wrap">
    <h1 className="display">Nothing here</h1>
    <p className="lede">
      That page does not exist. <Link to="/">Go back to the index</Link>.
    </p>
  </section>
);

const App = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    document.title = titles[pathname] ?? 'Page not found | Udith Sandaruwan';
  }, [pathname]);

  useEffect(() => {
    const target = hash && document.getElementById(hash.slice(1));
    if (target) target.scrollIntoView();
    else window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname, hash]);

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Header key={pathname} />
      <main id="main" tabIndex={-1}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Contact />
    </>
  );
};

export default App;
