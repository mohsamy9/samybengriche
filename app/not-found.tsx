import Link from 'next/link';
import Plain from '@/components/Plain';

export default function NotFound() {
  return (
    <Plain>
      <section className="notice">
        <h1>Cette page est introuvable</h1>
        <p>Elle a peut-être été déplacée ou supprimée.</p>
        <Link className="btn" href="/">Retour à l’accueil</Link>
      </section>
    </Plain>
  );
}
