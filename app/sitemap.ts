import type { MetadataRoute } from 'next';
import { SITE_URL, allPages } from '@/lib/pagesData';

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return allPages.map((page) => {
    const isHome = page.slug === '';
    const isLocation = page.pageName.includes('(Location Page)');

    return {
      url: `${SITE_URL}${page.url}`,
      lastModified,
      changeFrequency: isHome ? 'weekly' : 'monthly',
      priority: isHome ? 1.0 : isLocation ? 0.8 : 0.9,
    };
  });
}
