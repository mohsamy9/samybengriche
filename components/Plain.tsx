import Image from 'next/image';
import Link from 'next/link';
import Switches from '@/components/Switches';
import Foot from '@/components/Foot';
import type {Content} from '@/data/types';

// Gabarit des pages secondaires : barre simple, contenu, pied de page
// `other` : adresse de la même page dans l'autre langue
export default function Plain({t, other, children}: {t: Content; other: string; children: React.ReactNode}) {
  return (
    <>
      <header className="nav nav-plain is-scrolled">
        <Link className="brand" href={t.home}>
          <span className="brand-mark"><Image src="/img/logo.webp" alt="" width={40} height={40} /></span>
          <span className="brand-name">Samy Bengriche</span>
        </Link>
        <Switches other={{...t.nav.other, href: other}} theme={t.nav.theme} />
        <Link className="pill pill-ghost nav-back" href={t.home}>{t.plain.back}</Link>
      </header>
      <main className="plain">{children}</main>
      <Foot t={t} />
    </>
  );
}

export function Notice({t, other, text, code}: {t: Content; other: string; text: {title: string; text: string; back: string}; code?: string}) {
  return (
    <Plain t={t} other={other}>
      <section className="notice">
        {code && <p className="notice-code" aria-hidden="true">{code}</p>}
        <h1>{text.title}</h1>
        <p>{text.text}</p>
        <Link className="pill pill-hot pill-lg" href={t.home}>{text.back}</Link>
      </section>
    </Plain>
  );
}

export function Legal({t, other, html}: {t: Content; other: string; html: string}) {
  return (
    <Plain t={t} other={other}>
      <article className="legal" dangerouslySetInnerHTML={{__html: html}} />
    </Plain>
  );
}
