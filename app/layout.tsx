import type {Metadata, Viewport} from 'next';
import {Bricolage_Grotesque, Geist, Geist_Mono} from 'next/font/google';
import {SITE_URL} from '@/data/content';
import './globals.css';

const display = Bricolage_Grotesque({subsets: ['latin'], variable: '--font-display', axes: ['opsz', 'wdth']});
const body = Geist({subsets: ['latin'], variable: '--font-body'});
const mono = Geist_Mono({subsets: ['latin'], variable: '--font-mono'});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'Samy Bengriche, consultant IA générative',
  description:
    'Consultant IT et IA générative indépendant à Paris. Déploiement d’outils d’IA auprès de 15 000 collaborateurs de Renault, cofondateur de ROCS STUDIO, ingénieur EPITA.',
  openGraph: {
    title: 'Samy Bengriche, consultant IA générative',
    description: 'L’IA générative, du pilote à l’usage quotidien dans les grandes entreprises.',
    images: ['/img/og-image.jpg'],
    locale: 'fr_FR',
    type: 'website',
  },
  icons: {icon: '/favicon-32.png', apple: '/apple-touch-icon.png'},
};

export const viewport: Viewport = {themeColor: '#0b0b0c', colorScheme: 'dark'};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="fr" className={`${display.variable} ${body.variable} ${mono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
