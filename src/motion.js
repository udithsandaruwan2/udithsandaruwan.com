import { useEffect, useLayoutEffect } from 'react';
import Lenis from 'lenis';

const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
let lenis = null;

// Scrolls to an element, or to the top when there is no target.
export const scrollToTarget = (target, { immediate = false } = {}) => {
  if (lenis) {
    lenis.resize();
    lenis.scrollTo(target ?? 0, { immediate, force: true });
  } else if (target) target.scrollIntoView();
  else window.scrollTo(0, 0);
};

// Eased wheel scrolling, plus eased jumps for links to a section on the same page.
export const useSmoothScroll = () => {
  useEffect(() => {
    if (!reduced) lenis = new Lenis({ autoRaf: true, lerp: 0.1 });

    const onClick = (event) => {
      const link = event.target.closest?.('a[href^="#"]');
      if (!link || event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey) return;
      const target = document.getElementById(link.hash.slice(1));
      if (!target) return;
      event.preventDefault();
      window.history.replaceState(window.history.state, '', link.hash);
      scrollToTarget(target);
      if (link.classList.contains('skip')) target.focus({ preventScroll: true });
    };
    document.addEventListener('click', onClick);

    return () => {
      document.removeEventListener('click', onClick);
      lenis?.destroy();
      lenis = null;
    };
  }, []);
};

// Marks [data-reveal] elements as shown when they enter the viewport. The CSS does the movement.
export const useReveals = (pathname) => {
  useLayoutEffect(() => {
    if (reduced) return undefined;
    document.documentElement.classList.add('has-motion');

    const observer = new IntersectionObserver(
      (entries) => {
        entries
          .filter((entry) => entry.isIntersecting || entry.boundingClientRect.top < 0)
          .forEach(({ target }, i) => {
            target.style.setProperty('--delay', `${Math.min(i, 5) * 80}ms`);
            target.dataset.shown = '';
            observer.unobserve(target);
          });
      },
      { rootMargin: '0px 0px -8% 0px' },
    );
    document.querySelectorAll('[data-reveal]:not([data-shown])').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname]);
};
