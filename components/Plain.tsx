import Image from 'next/image';
import Link from 'next/link';

// Gabarit des pages secondaires : barre simple, contenu, pied de page
export default function Plain({children}: {children: React.ReactNode}) {
  return (
    <>
      <header className="nav nav-plain is-scrolled">
        <Link className="brand" href="/">
          <span className="brand-mark"><Image src="/img/logo.webp" alt="" width={40} height={40} /></span>
          <span className="brand-name">Samy Bengriche</span>
        </Link>
        <Link className="pill pill-ghost" href="/">Retour au site</Link>
      </header>
      <main className="plain">{children}</main>
      <footer className="foot foot-plain">
        <div className="foot-row">
          <p>© 2026 Samy Bengriche, consultant indépendant à Paris</p>
          <ul>
            <li><Link href="/confidentialite">Confidentialité</Link></li>
            <li><Link href="/cgu">CGU</Link></li>
          </ul>
        </div>
      </footer>
    </>
  );
}
