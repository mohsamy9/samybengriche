import type {Metadata} from 'next';
import Link from 'next/link';
import Plain from '@/components/Plain';

export const metadata: Metadata = {title: 'Message envoyé, Samy Bengriche', robots: {index: false}};

export default function Page() {
  return (
    <Plain>
      <section className="notice">
        <h1>Message envoyé<span className="hot">.</span></h1>
        <p>Merci, je vous réponds sous 48 heures.</p>
        <Link className="pill pill-hot pill-lg" href="/">Retour à l’accueil</Link>
      </section>
    </Plain>
  );
}
