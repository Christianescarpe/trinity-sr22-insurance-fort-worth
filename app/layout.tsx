import type { Metadata, Viewport } from 'next';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import MobileCallBar from '@/components/MobileCallBar';
import { SITE_URL, siteConfig } from '@/lib/pagesData';
import { getGlobalGraphSchema } from '@/lib/schema';

export const viewport: Viewport = {
  themeColor: '#0B2347',
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'SR22 Insurance Fort Worth TX | Trinity SR22',
    template: '%s | Trinity SR22',
  },
  description:
    'Need SR-22 insurance in Fort Worth? Trinity SR22 Insurance gets high-risk drivers affordable coverage and fast TxDPS filings. Call (817) 607-3345 for a free quote.',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: '/favicon.svg',
    apple: '/logo.png',
  },
  verification: {
    google: 'E4Yvt1NopHuzeOOZOeMubtTgpfOyy1NzhJMGRDe0LH4',
  },
  openGraph: {
    title: 'SR22 Insurance Fort Worth TX | Trinity SR22',
    description:
      'Need SR-22 insurance in Fort Worth? Trinity SR22 Insurance gets high-risk drivers affordable coverage and fast TxDPS filings. Call (817) 607-3345 for a free quote.',
    url: `${SITE_URL}/`,
    siteName: siteConfig.name,
    images: [
      {
        url: '/images/signing-document.webp',
        width: 1200,
        height: 800,
        alt: 'Trinity SR22 Insurance Fort Worth',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SR22 Insurance Fort Worth TX | Trinity SR22',
    description:
      'Need SR-22 insurance in Fort Worth? Trinity SR22 Insurance gets high-risk drivers affordable coverage and fast TxDPS filings. Call (817) 607-3345 for a free quote.',
    images: ['/images/signing-document.webp'],
  },
};

const globalJsonLd = getGlobalGraphSchema();

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(globalJsonLd) }}
        />
      </head>
      <body className="min-h-screen flex flex-col bg-white text-navy selection:bg-gold/20 selection:text-navy">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] focus:bg-navy focus:text-white focus:px-4 focus:py-2 focus:rounded-lg focus:font-semibold"
        >
          Skip to main content
        </a>
        <Header />
        <div className="flex-1">{children}</div>
        <Footer />
        <MobileCallBar />
      </body>
    </html>
  );
}
