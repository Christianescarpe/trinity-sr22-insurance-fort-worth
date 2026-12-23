import {
  PageData,
  SITE_URL,
  getHeroImageForPage,
  getLocationDisplayName,
  isFaqQuestionSection,
  locationPages,
  siteConfig,
} from '@/lib/pagesData';

function stripHtml(html: string): string {
  return html
    .replace(/<[^>]+>/g, ' ')
    .replace(/&mdash;/g, '—')
    .replace(/&ndash;/g, '–')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&nbsp;/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

const ORG_ID = `${SITE_URL}/#organization`;
const WEBSITE_ID = `${SITE_URL}/#website`;

export function getGlobalGraphSchema() {
  const servedCities = [
    { '@type': 'City', name: 'Fort Worth', containedInPlace: { '@type': 'State', name: 'Texas' } },
    { '@type': 'AdministrativeArea', name: 'Tarrant County, TX' },
    ...locationPages.map((loc) => ({
      '@type': 'City',
      name: getLocationDisplayName(loc).replace(/,\s*TX$/i, ''),
      containedInPlace: { '@type': 'State', name: 'Texas' },
    })),
  ];

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': ['InsuranceAgency', 'LocalBusiness', 'Organization'],
        '@id': ORG_ID,
        name: siteConfig.name,
        url: `${SITE_URL}/`,
        telephone: siteConfig.phoneE164,
        logo: {
          '@type': 'ImageObject',
          url: `${SITE_URL}/logo.png`,
        },
        image: `${SITE_URL}/images/signing-document.webp`,
        description:
          'Trinity SR22 Insurance Fort Worth helps high-risk drivers across Fort Worth and Tarrant County find affordable SR-22 coverage and fast Texas DPS electronic filings.',
        address: {
          '@type': 'PostalAddress',
          streetAddress: siteConfig.streetAddress,
          addressLocality: siteConfig.city,
          addressRegion: siteConfig.state,
          postalCode: siteConfig.postalCode,
          addressCountry: siteConfig.country,
        },
        areaServed: servedCities,
        hasMap: siteConfig.mapsUrl,
      },
      {
        '@type': 'WebSite',
        '@id': WEBSITE_ID,
        url: `${SITE_URL}/`,
        name: siteConfig.name,
        inLanguage: 'en-US',
        publisher: {
          '@id': ORG_ID,
        },
      },
    ],
  };
}

export function getPageGraphSchema(page: PageData) {
  const pageUrl = `${SITE_URL}${page.url}`;
  const isHome = page.slug === '';
  const isFaq = page.slug === 'faq';
  const isContact = page.slug === 'contact-us';
  const isLocation = page.pageName.includes('(Location Page)');
  const heroImageUrl = `${SITE_URL}${getHeroImageForPage(page)}`;
  const displayName = getLocationDisplayName(page);

  const breadcrumbItems = isHome
    ? [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Home',
          item: `${SITE_URL}/`,
        },
      ]
    : [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Home',
          item: `${SITE_URL}/`,
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: displayName,
          item: pageUrl,
        },
      ];

  const graph: Record<string, unknown>[] = [
    {
      '@type': isContact ? 'ContactPage' : isFaq ? 'FAQPage' : 'WebPage',
      '@id': `${pageUrl}#webpage`,
      url: pageUrl,
      name: page.seoTitle,
      description: page.metaDescription,
      inLanguage: 'en-US',
      isPartOf: { '@id': WEBSITE_ID },
      about: { '@id': ORG_ID },
      primaryImageOfPage: {
        '@type': 'ImageObject',
        url: heroImageUrl,
      },
      breadcrumb: { '@id': `${pageUrl}#breadcrumb` },
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${pageUrl}#breadcrumb`,
      itemListElement: breadcrumbItems,
    },
  ];

  // Add Service schema on Home, SR-22 service pages, and city location pages
  if (!isFaq && !isContact) {
    const cityName = isLocation ? displayName.replace(/,\s*TX$/i, '') : 'Fort Worth';
    const serviceType =
      page.slug === 'non-owners-sr22-insurance'
        ? 'Non-Owner SR-22 Insurance'
        : 'SR-22 Insurance Filing';

    graph.push({
      '@type': 'Service',
      '@id': `${pageUrl}#service`,
      name: page.h1,
      serviceType,
      description: page.metaDescription,
      url: pageUrl,
      provider: { '@id': ORG_ID },
      areaServed: {
        '@type': 'City',
        name: cityName,
        containedInPlace: {
          '@type': 'State',
          name: 'Texas',
        },
      },
    });
  }

  // Add FAQPage mainEntity strictly on /faq/ from visible Q&A sections
  if (isFaq) {
    const faqEntities = page.sections
      .filter((s) => isFaqQuestionSection(s.title))
      .map((s) => ({
        '@type': 'Question',
        name: s.title,
        acceptedAnswer: {
          '@type': 'Answer',
          text: stripHtml(s.contentHtml),
        },
      }));

    if (faqEntities.length > 0) {
      graph[0].mainEntity = faqEntities;
    }
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  };
}
