import Link from 'next/link';
import Plain from '@/components/Plain';

export default function NotFound() {
  return (
    <Plain>
      <section className="notice">
        <p className="notice-code" aria-hidden="true">404</p>
        <h1>Cette page est introuvable<span className="hot">.</span></h1>
        <p>Elle a peut-être été déplacée ou supprimée.</p>
        <Link className="pill pill-hot pill-lg" href="/">Retour à l’accueil</Link>
      </section>
    </Plain>
  );
}
