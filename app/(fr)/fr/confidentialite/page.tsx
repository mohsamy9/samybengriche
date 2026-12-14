import type {Metadata} from 'next';
import {Legal} from '@/components/Plain';
import {alternates} from '@/components/Shell';
import t from '@/data/fr';

export const metadata: Metadata = {
  title: `${t.legal.privacyTitle}, Samy Bengriche`,
  alternates: alternates('/fr/confidentialite', '/privacy', '/fr/confidentialite'),
};

export default function Page() {
  return <Legal t={t} other="/privacy" html={t.legal.privacy} />;
}
