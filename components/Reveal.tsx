'use client';
// Fait apparaître les blocs marqués data-reveal à l'entrée dans l'écran.
// Sans JavaScript, tout reste visible : la classe js n'est jamais posée.
import {useEffect} from 'react';

export default function Reveal() {
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const root = document.documentElement;
    root.classList.add('js');
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add('is-in');
            io.unobserve(e.target);
          }
        }
      },
      {rootMargin: '0px 0px -12% 0px'},
    );
    const els = document.querySelectorAll('[data-reveal]');
    els.forEach((el) => {
      const b = el.getBoundingClientRect();
      if (b.top < innerHeight) el.classList.add('is-in');
      else io.observe(el);
    });
    return () => io.disconnect();
  }, []);
  return null;
}
