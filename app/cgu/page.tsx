import type {Metadata} from 'next';
import Plain from '@/components/Plain';
import {LEGAL} from '@/data/legal';

export const metadata: Metadata = {title: 'Conditions générales d’utilisation, Samy Bengriche'};

export default function Page() {
  return (
    <Plain>
      <article className="legal" dangerouslySetInnerHTML={{__html: LEGAL.terms}} />
    </Plain>
  );
}
