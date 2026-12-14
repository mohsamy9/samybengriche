import type {NextConfig} from 'next';

// Les anciennes adresses du site statique redirigent vers les nouvelles pages
const config: NextConfig = {
  async redirects() {
    return [
      {source: '/index.html', destination: '/', permanent: true},
      {source: '/privacy.html', destination: '/privacy', permanent: true},
      {source: '/terms.html', destination: '/terms', permanent: true},
      {source: '/thank-you.html', destination: '/thanks', permanent: true},
      // Pages françaises d'avant la version anglaise
      {source: '/confidentialite', destination: '/fr/confidentialite', permanent: true},
      {source: '/cgu', destination: '/fr/cgu', permanent: true},
      {source: '/merci', destination: '/fr/merci', permanent: true},
    ];
  },
  images: {formats: ['image/avif', 'image/webp']},
};
export default config;
