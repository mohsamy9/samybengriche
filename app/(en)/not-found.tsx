import {Notice} from '@/components/Plain';
import t from '@/data/en';

export default function NotFound() {
  return <Notice t={t} other="/fr" text={t.notFound} code="404" />;
}
