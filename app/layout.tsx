import type {Metadata, Viewport} from 'next';
import {Bricolage_Grotesque, Geist} from 'next/font/google';
import {SITE_URL} from '@/data/content';
import './globals.css';

const display = Bricolage_Grotesque({subsets: ['latin'], variable: '--font-display', axes: ['opsz', 'wdth']});
const body = Geist({subsets: ['latin'], variable: '--font-body'});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'Samy Bengriche, ingénieur et Business Analyst',
  description:
    'Ingénieur diplômé de l’EPITA et Business Analyst. Développement, réseaux, sécurité, automatisation, recueil des besoins et gestion de projet. Déploiement de l’IA générative auprès de 15 000 utilisateurs de Renault, cofondateur de ROCS STUDIO.',
  openGraph: {
    title: 'Samy Bengriche, ingénieur et Business Analyst',
    description: 'Développement, réseaux, sécurité, IA générative et business analysis : parcours, réalisations et projets.',
    images: ['/img/og-image.jpg'],
    locale: 'fr_FR',
    type: 'website',
  },
  icons: {icon: '/favicon-32.png', apple: '/apple-touch-icon.png'},
};

export const viewport: Viewport = {themeColor: '#07080b', colorScheme: 'dark'};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="fr" className={`${display.variable} ${body.variable}`}>
      <body>{children}</body>
    </html>
  );
}
