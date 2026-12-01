import type { MetadataRoute } from 'next';
import { ALL_PAGES } from '@/data/siteData';

const BASE_URL = 'https://www.concretecontractordunwoody.site';
const LAST_MODIFIED = new Date('2026-12-01T00:00:00.000Z');

export default function sitemap(): MetadataRoute.Sitemap {
  const seen = new Set<string>();
  const entries: MetadataRoute.Sitemap = [];

  const addEntry = (
    path: string,
    priority: number,
    changeFrequency: 'weekly' | 'monthly'
  ) => {
    const normalizedPath =
      path === '/'
        ? '/'
        : `${path.startsWith('/') ? path : `/${path}`}${path.endsWith('/') ? '' : '/'}`;
    const url = `${BASE_URL}${normalizedPath}`;
    if (seen.has(url)) return;
    seen.add(url);
    entries.push({
      url,
      lastModified: LAST_MODIFIED,
      changeFrequency,
      priority,
    });
  };

  // 1. Homepage
  addEntry('/', 1.0, 'weekly');

  // 2. Primary Hubs
  addEntry('/concrete-services/', 0.9, 'weekly');
  addEntry('/service-areas/', 0.9, 'weekly');
  addEntry('/blog/', 0.8, 'weekly');

  // 3. All Canonical Pages from Site Data
  ALL_PAGES.forEach((page) => {
    const slug = page.urlSlug;
    if (!slug || slug === '/') return;

    if (slug === '/about/' || slug === '/contact/' || slug === '/gallery/') {
      addEntry(slug, 0.8, 'monthly');
    } else if (slug.startsWith('/blog/')) {
      addEntry(slug, 0.7, 'monthly');
    } else if (slug.startsWith('/service-areas/')) {
      addEntry(slug, 0.8, 'weekly');
    } else {
      addEntry(slug, 0.9, 'weekly');
    }
  });

  return entries;
}
