import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import PageRenderer from '@/components/PageRenderer';
import {
  SITE_URL,
  allPages,
  getHeroImageForPage,
  getPageBySlug,
  siteConfig,
} from '@/lib/pagesData';

interface DynamicPageProps {
  params: {
    slug: string;
  };
}

export async function generateStaticParams() {
  return allPages
    .filter((p) => p.slug !== '')
    .map((p) => ({
      slug: p.slug,
    }));
}

export async function generateMetadata({
  params,
}: DynamicPageProps): Promise<Metadata> {
  const page = getPageBySlug(params.slug);
  if (!page) return {};

  const canonicalUrl = `${SITE_URL}${page.url}`;
  const heroImg = getHeroImageForPage(page);
  const alreadyHasBrand = /trinity\s*sr-?22/i.test(page.seoTitle);
  const displayTitle = alreadyHasBrand
    ? page.seoTitle
    : `${page.seoTitle} | ${siteConfig.shortName}`;

  return {
    title: alreadyHasBrand ? { absolute: page.seoTitle } : page.seoTitle,
    description: page.metaDescription,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: displayTitle,
      description: page.metaDescription,
      url: canonicalUrl,
      siteName: siteConfig.name,
      locale: 'en_US',
      images: [
        {
          url: heroImg,
          alt: `${page.h1} - ${siteConfig.name}`,
        },
      ],
      type: 'article',
    },
    twitter: {
      card: 'summary_large_image',
      title: displayTitle,
      description: page.metaDescription,
      images: [heroImg],
    },
  };
}

export default function DynamicPage({ params }: DynamicPageProps) {
  const page = getPageBySlug(params.slug);
  if (!page) {
    notFound();
  }

  return <PageRenderer page={page} />;
}
