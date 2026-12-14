import type {MetadataRoute} from 'next';
import {SITE_URL} from '@/data/shared';

const PAGES = [['', '/fr'], ['/privacy', '/fr/confidentialite'], ['/terms', '/fr/cgu']];

export default function sitemap(): MetadataRoute.Sitemap {
  return PAGES.flatMap(([en, fr]) =>
    [en, fr].map((p) => ({
      url: SITE_URL + p,
      lastModified: new Date(),
      alternates: {languages: {en: SITE_URL + en, fr: SITE_URL + fr}},
    })),
  );
}
