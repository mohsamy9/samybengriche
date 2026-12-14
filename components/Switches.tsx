'use client';
// Boutons de langue et de thème, dans la barre du haut.
import {useEffect} from 'react';

type Other = {lang: string; href: string; short: string; label: string};

// Garde la section en cours de lecture quand on change de langue
function currentSection() {
  let id = '';
  document.querySelectorAll<HTMLElement>('main > section[aria-labelledby]').forEach((s) => {
    if (s.getBoundingClientRect().top < innerHeight / 2) id = s.getAttribute('aria-labelledby') ?? '';
  });
  return id && id !== 'hero-title' ? `#${id}` : '';
}

const paintBar = () => {
  const light = document.documentElement.dataset.theme === 'light';
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', light ? '#ffffff' : '#07080b');
};

export default function Switches({other, theme}: {other: Other; theme: string}) {
  useEffect(() => {
    // La page 404 est rendue sans le script de l'en-tête : le thème est reposé ici
    try {
      if (localStorage.getItem('theme') === 'light') document.documentElement.dataset.theme = 'light';
    } catch {}
    paintBar();
  }, []);
  const flip = () => {
    const root = document.documentElement;
    const light = root.dataset.theme !== 'light';
    if (light) root.dataset.theme = 'light';
    else delete root.dataset.theme;
    try {
      localStorage.setItem('theme', light ? 'light' : 'dark');
    } catch {}
    paintBar();
  };
  return (
    <div className="switches">
      <a
        className="switch"
        href={other.href}
        lang={other.lang}
        hrefLang={other.lang}
        aria-label={other.label}
        title={other.label}
        onClick={(e) => {
          e.currentTarget.href = other.href + currentSection();
        }}
      >
        {other.short}
      </a>
      <button type="button" className="switch" onClick={flip} aria-label={theme} title={theme}>
        <svg className="ico-sun" viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="12" r="4.2" />
          <path d="M12 2.5v2.6M12 18.9v2.6M2.5 12h2.6M18.9 12h2.6M5.3 5.3l1.8 1.8M16.9 16.9l1.8 1.8M18.7 5.3l-1.8 1.8M7.1 16.9l-1.8 1.8" />
        </svg>
        <svg className="ico-moon" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.2A8.3 8.3 0 0 1 9.8 4 8.3 8.3 0 1 0 20 14.2z" /></svg>
      </button>
    </div>
  );
}
