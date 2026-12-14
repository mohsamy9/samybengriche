import type {Metadata} from 'next';
import Home from '@/components/Home';
import {alternates} from '@/components/Shell';
import t from '@/data/en';

export const metadata: Metadata = {alternates: alternates('/', '/', '/fr')};

export default function Page() {
  return <Home t={t} />;
}
