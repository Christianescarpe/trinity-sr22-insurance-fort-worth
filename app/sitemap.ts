import type { MetadataRoute } from 'next';
import { allPages } from '@/lib/pagesData';

const BASE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || 'https://www.sr22insurancefortworthtx.site'
).replace(/\/$/, '');

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return allPages.map((page) => {
    const isHome = page.slug === '';
    const isLocation = page.pageName.includes('(Location Page)');

    return {
      url: `${BASE_URL}${page.url}`,
      lastModified,
      changeFrequency: isHome ? 'weekly' : 'monthly',
      priority: isHome ? 1.0 : isLocation ? 0.8 : 0.9,
    };
  });
}
