'use client';
import {useEffect, useState} from 'react';
import Image from 'next/image';
import Switches from '@/components/Switches';
import type {NavText} from '@/data/types';

export default function Nav({t}: {t: NavText}) {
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
      <a className="brand" href="#top" aria-label={t.top}>
        <span className="brand-mark">
          <Image src="/img/logo.webp" alt="" width={40} height={40} priority />
        </span>
        <span className="brand-name">Samy Bengriche</span>
      </a>
      <nav aria-label={t.sections} id="menu">
        <ul>
          {t.links.map(([href, label], i) => (
            <li key={href} style={{'--i': i} as React.CSSProperties}>
              <a href={href} onClick={() => setOpen(false)}>
                {label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <Switches other={t.other} theme={t.theme} />
      <a className="pill pill-hot nav-cta" href="#contact">
        {t.cta}
      </a>
      <button
        className="menu-btn"
        aria-expanded={open}
        aria-controls="menu"
        onClick={() => setOpen((o) => !o)}
      >
        <span className="sr-only">{open ? t.closeMenu : t.openMenu}</span>
        <span aria-hidden="true" className="menu-bars" />
      </button>
    </header>
  );
}
