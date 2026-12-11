import type {NextConfig} from 'next';

// Les anciennes adresses du site statique redirigent vers les nouvelles pages
const config: NextConfig = {
  async redirects() {
    return [
      {source: '/index.html', destination: '/', permanent: true},
      {source: '/privacy.html', destination: '/confidentialite', permanent: true},
      {source: '/terms.html', destination: '/cgu', permanent: true},
      {source: '/thank-you.html', destination: '/merci', permanent: true},
    ];
  },
  images: {formats: ['image/avif', 'image/webp']},
};
export default config;
