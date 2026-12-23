import rawPagesData from '@/data/pagesData.json';

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || 'https://www.sr22insurancefortworthtx.site'
).replace(/\/$/, '');

export interface PageSection {
  title: string;
  contentHtml: string;
}

export interface PageData {
  pageName: string;
  slug: string;
  url: string;
  seoTitle: string;
  metaDescription: string;
  h1: string;
  introHtml: string;
  sections: PageSection[];
  rawHtml: string;
  internalLink1?: string;
  internalLink2?: string;
  internalLink3?: string;
  externalLink?: string;
}

export const allPages: PageData[] = rawPagesData as PageData[];

export function getPageBySlug(slug: string): PageData | undefined {
  const normalizedSlug = slug.replace(/^\/|\/$/g, '');
  return allPages.find((p) => p.slug === normalizedSlug);
}

export const locationPages: PageData[] = allPages.filter((p) =>
  p.pageName.includes('(Location Page)')
);

export function getLocationDisplayName(page: PageData): string {
  return page.pageName.replace(' (Location Page)', '');
}

export function getHeroImageForPage(page: PageData): string {
  if (page.slug === '') return '/images/signing-document.webp';
  if (page.slug === 'what-is-sr22') return '/images/man-document.webp';
  if (page.slug === 'how-to-get-an-sr22-in-fort-worth') return '/images/tablet-form.webp';
  if (page.slug === 'non-owners-sr22-insurance') return '/images/hands-protect.webp';
  if (page.slug === 'faq') return '/images/clipboard-form.webp';
  if (page.slug === 'contact-us') return '/images/agent-consult.webp';

  if (page.pageName.includes('(Location Page)')) {
    const locImages = [
      '/images/crash-street.webp',
      '/images/woman-accident.webp',
      '/images/damage-inspection.webp',
      '/images/coverage-umbrella.webp',
      '/images/signing-document.webp',
      '/images/agent-consult.webp',
      '/images/wrecked-car.webp',
    ];
    const charCode = page.slug.charCodeAt(0) || 0;
    return locImages[charCode % locImages.length];
  }

  return '/images/signing-document.webp';
}

export function isFaqQuestionSection(title: string): boolean {
  return title.includes('?') && !/^still have questions\??$/i.test(title.trim());
}

export const mainNavPages = [
  { name: 'Home', href: '/' },
  { name: 'What is SR-22?', href: '/what-is-sr22/' },
  { name: 'How to Get SR-22', href: '/how-to-get-an-sr22-in-fort-worth/' },
  { name: 'Non-Owners', href: '/non-owners-sr22-insurance/' },
  { name: 'FAQ', href: '/faq/' },
  { name: 'Contact Us', href: '/contact-us/' },
];

export const siteConfig = {
  name: 'Trinity SR22 Insurance Fort Worth',
  shortName: 'Trinity SR22',
  url: SITE_URL,
  phoneDisplay: '(817) 607-3345',
  phoneE164: '+1-817-607-3345',
  phoneTel: 'tel:+18176073345',
  streetAddress: '500 Main St ste 400',
  city: 'Fort Worth',
  state: 'TX',
  postalCode: '76102',
  country: 'US',
  address: '500 Main St ste 400, Fort Worth, TX 76102, United States',
  mapsUrl: 'https://maps.google.com/?cid=4612711680190108302',
  mapIframeSrc:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d429277.30985828233!2d-97.64660940837456!3d32.799444640474135!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x22ddaae24d270fb7%3A0x400396f8c259b28e!2sTrinity%20SR22%20Insurance%20Fort%20Worth!5e0!3m2!1sen!2sph!4v1790679599637!5m2!1sen!2sph',
};
