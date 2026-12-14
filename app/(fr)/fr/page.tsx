import type {Metadata} from 'next';
import Home from '@/components/Home';
import {alternates} from '@/components/Shell';
import t from '@/data/fr';

export const metadata: Metadata = {alternates: alternates('/fr', '/', '/fr')};

export default function Page() {
  return <Home t={t} />;
}
