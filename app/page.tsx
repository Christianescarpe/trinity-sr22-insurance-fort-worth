import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import PageRenderer from '@/components/PageRenderer';
import { SITE_URL, getHeroImageForPage, getPageBySlug, siteConfig } from '@/lib/pagesData';

export async function generateMetadata(): Promise<Metadata> {
  const page = getPageBySlug('');
  if (!page) return {};

  const fullTitle = `${page.seoTitle} | ${siteConfig.shortName}`;
  const heroImg = getHeroImageForPage(page);

  return {
    title: {
      absolute: fullTitle,
    },
    description: page.metaDescription,
    alternates: {
      canonical: `${SITE_URL}/`,
    },
    openGraph: {
      title: fullTitle,
      description: page.metaDescription,
      url: `${SITE_URL}/`,
      siteName: siteConfig.name,
      locale: 'en_US',
      images: [
        {
          url: heroImg,
          width: 1200,
          height: 800,
          alt: `${page.h1} - ${siteConfig.name}`,
        },
      ],
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description: page.metaDescription,
      images: [heroImg],
    },
  };
}

export default function HomePage() {
  const page = getPageBySlug('');
  if (!page) {
    notFound();
  }

  return <PageRenderer page={page} />;
}
