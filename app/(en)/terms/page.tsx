import type {Metadata} from 'next';
import {Legal} from '@/components/Plain';
import {alternates} from '@/components/Shell';
import t from '@/data/en';

export const metadata: Metadata = {
  title: `${t.legal.termsTitle}, Samy Bengriche`,
  alternates: alternates('/terms', '/terms', '/fr/cgu'),
};

export default function Page() {
  return <Legal t={t} other="/fr/cgu" html={t.legal.terms} />;
}
