'use client';
import {useEffect, useState} from 'react';
import Image from 'next/image';

const LINKS = [
  ['#profil', 'Profil'],
  ['#ia', 'IA chez Renault'],
  ['#rocs', 'ROCS STUDIO'],
  ['#realisations', 'Réalisations'],
  ['#projets', 'Projets'],
  ['#parcours', 'Parcours'],
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(scrollY > 24);
    on();
    addEventListener('scroll', on, {passive: true});
    return () => removeEventListener('scroll', on);
  }, []);
  useEffect(() => {
    document.documentElement.classList.toggle('menu-open', open);
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    addEventListener('keydown', esc);
    return () => removeEventListener('keydown', esc);
  }, [open]);
  return (
    <header className={`nav${scrolled ? ' is-scrolled' : ''}${open ? ' is-open' : ''}`}>
      <a className="brand" href="#top" aria-label="Samy Bengriche, retour en haut">
        <span className="brand-mark">
          <Image src="/img/logo.webp" alt="" width={40} height={40} priority />
        </span>
        <span className="brand-name">Samy Bengriche</span>
      </a>
      <nav aria-label="Sections" id="menu">
        <ul>
          {LINKS.map(([href, label], i) => (
            <li key={href} style={{'--i': i} as React.CSSProperties}>
              <a href={href} onClick={() => setOpen(false)}>
                {label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <a className="pill pill-hot nav-cta" href="#contact">
        Me contacter
      </a>
      <button
        className="menu-btn"
        aria-expanded={open}
        aria-controls="menu"
        onClick={() => setOpen((o) => !o)}
      >
        <span className="sr-only">{open ? 'Fermer le menu' : 'Ouvrir le menu'}</span>
        <span aria-hidden="true" className="menu-bars" />
      </button>
    </header>
  );
}
