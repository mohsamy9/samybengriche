import type {Metadata} from 'next';
import {Legal} from '@/components/Plain';
import {alternates} from '@/components/Shell';
import t from '@/data/en';

export const metadata: Metadata = {
  title: `${t.legal.privacyTitle}, Samy Bengriche`,
  alternates: alternates('/privacy', '/privacy', '/fr/confidentialite'),
};

export default function Page() {
  return <Legal t={t} other="/fr/confidentialite" html={t.legal.privacy} />;
}
