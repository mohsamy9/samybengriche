import type {MetadataRoute} from 'next';
import {SITE_URL} from '@/data/shared';

export default function robots(): MetadataRoute.Robots {
  return {rules: {userAgent: '*', allow: '/', disallow: ['/thanks', '/fr/merci', '/api/']}, sitemap: `${SITE_URL}/sitemap.xml`};
}
