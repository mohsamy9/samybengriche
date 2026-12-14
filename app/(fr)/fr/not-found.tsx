import {Notice} from '@/components/Plain';
import t from '@/data/fr';

export default function NotFound() {
  return <Notice t={t} other="/" text={t.notFound} code="404" />;
}
