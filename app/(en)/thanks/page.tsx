import type {Metadata} from 'next';
import {Notice} from '@/components/Plain';
import t from '@/data/en';

export const metadata: Metadata = {title: `${t.thanks.title}, Samy Bengriche`, robots: {index: false}};

export default function Page() {
  return <Notice t={t} other="/fr/merci" text={t.thanks} />;
}
