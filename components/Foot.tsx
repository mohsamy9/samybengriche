import Link from 'next/link';
import type {Content} from '@/data/types';

export default function Foot({t}: {t: Content}) {
  return (
    <footer className="foot">
      <div className="foot-row">
        <p>© 2026 Samy Bengriche, Paris</p>
        <ul>
          <li><Link href={t.footer.privacyHref}>{t.footer.privacy}</Link></li>
          <li><Link href={t.footer.termsHref}>{t.footer.terms}</Link></li>
        </ul>
      </div>
    </footer>
  );
}
