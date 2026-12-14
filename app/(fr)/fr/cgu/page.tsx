import type {Metadata} from 'next';
import {Legal} from '@/components/Plain';
import {alternates} from '@/components/Shell';
import t from '@/data/fr';

export const metadata: Metadata = {
  title: `${t.legal.termsTitle}, Samy Bengriche`,
  alternates: alternates('/fr/cgu', '/terms', '/fr/cgu'),
};

export default function Page() {
  return <Legal t={t} other="/terms" html={t.legal.terms} />;
}
