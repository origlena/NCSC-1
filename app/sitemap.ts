import type { MetadataRoute } from 'next';
import { buildCanonicalUrl, resolveSiteUrl } from '@/lib/seo';

const ROUTES: Array<{
  pathname: string;
  changeFrequency: MetadataRoute.Sitemap[number]['changeFrequency'];
  priority: number;
}> = [
  { pathname: '/', changeFrequency: 'weekly', priority: 1.0 },
  { pathname: '/research', changeFrequency: 'weekly', priority: 0.95 },
  { pathname: '/experiment', changeFrequency: 'weekly', priority: 0.95 },
  { pathname: '/data', changeFrequency: 'weekly', priority: 0.9 },
  { pathname: '/about', changeFrequency: 'monthly', priority: 0.9 },
  { pathname: '/resources', changeFrequency: 'monthly', priority: 0.85 },
  { pathname: '/journal', changeFrequency: 'weekly', priority: 0.8 },
  { pathname: '/llms.txt', changeFrequency: 'weekly', priority: 0.8 },
  { pathname: '/llms-full.txt', changeFrequency: 'weekly', priority: 0.8 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = resolveSiteUrl();
  const lastModified = new Date('2026-11-28T00:00:00.000Z');

  return ROUTES.map((route) => ({
    url: buildCanonicalUrl(route.pathname, siteUrl),
    lastModified,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
