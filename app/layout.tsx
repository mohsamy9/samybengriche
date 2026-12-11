import type {Metadata, Viewport} from 'next';
import {Archivo} from 'next/font/google';
import {SITE_URL} from '@/data/content';
import './globals.css';

const archivo = Archivo({subsets: ['latin'], variable: '--font-archivo', axes: ['wdth']});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'Samy Bengriche, ingénieur informatique',
  description:
    'Ingénieur informatique, spécialisé en réseaux, télécoms et sécurité à l’EPITA. Déploiement de l’IA générative auprès de 15 000 utilisateurs de Renault, cofondateur de ROCS STUDIO.',
  openGraph: {
    title: 'Samy Bengriche, ingénieur informatique',
    description: 'Réseaux, sécurité, IA générative et développement : parcours, réalisations et projets.',
    images: ['/img/og-image.jpg'],
    locale: 'fr_FR',
    type: 'website',
  },
  icons: {icon: '/favicon-32.png', apple: '/apple-touch-icon.png'},
};

export const viewport: Viewport = {themeColor: '#0d0c11', colorScheme: 'dark'};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="fr" className={archivo.variable}>
      <body>{children}</body>
    </html>
  );
}
