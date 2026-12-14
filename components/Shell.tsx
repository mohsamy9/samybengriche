// Document commun aux deux langues : polices, thème et métadonnées
import type {Metadata, Viewport} from 'next';
import {Bricolage_Grotesque, Geist} from 'next/font/google';
import {SITE_URL} from '@/data/shared';
import type {Content} from '@/data/types';

const display = Bricolage_Grotesque({subsets: ['latin'], variable: '--font-display', axes: ['opsz', 'wdth']});
const body = Geist({subsets: ['latin'], variable: '--font-body'});

// Pose le thème choisi avant le premier affichage, pour éviter un éclair sombre
const THEME = `try{if(localStorage.getItem('theme')==='light'){document.documentElement.dataset.theme='light'}}catch(e){}`;

export const siteViewport: Viewport = {themeColor: '#07080b'};

export const siteMetadata = (t: Content): Metadata => ({
  metadataBase: new URL(SITE_URL),
  title: t.meta.title,
  description: t.meta.description,
  openGraph: {
    title: t.meta.title,
    description: t.meta.ogDescription,
    images: ['/img/og-image.jpg'],
    locale: t.meta.locale,
    type: 'website',
  },
  icons: {icon: '/favicon-32.png', apple: '/apple-touch-icon.png'},
});

// Adresse de la page et de sa traduction, pour les moteurs de recherche
export const alternates = (self: string, en: string, fr: string): Metadata['alternates'] => ({
  canonical: self,
  languages: {en, fr, 'x-default': en},
});

export default function Shell({t, children}: {t: Content; children: React.ReactNode}) {
  return (
    <html lang={t.lang} className={`${display.variable} ${body.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{__html: THEME}} />
      </head>
      <body>{children}</body>
    </html>
  );
}
