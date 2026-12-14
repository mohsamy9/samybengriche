import Shell, {siteMetadata, siteViewport} from '@/components/Shell';
import t from '@/data/fr';
import '@/app/globals.css';

export const metadata = siteMetadata(t);
export const viewport = siteViewport;

export default function RootLayout({children}: {children: React.ReactNode}) {
  return <Shell t={t}>{children}</Shell>;
}
