import type {MetadataRoute} from 'next';
import {SITE_URL} from '@/data/content';

export default function sitemap(): MetadataRoute.Sitemap {
  return ['', '/confidentialite', '/cgu'].map((p) => ({url: `${SITE_URL}${p}`, lastModified: new Date()}));
}
