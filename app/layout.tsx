import type { Metadata, Viewport } from 'next';
import { DM_Sans, DM_Serif_Display, IBM_Plex_Mono } from 'next/font/google';
import './globals.css';
import { SiteHeader } from '@/components/navigation/SiteHeader';
import { SiteFooter } from '@/components/footer/SiteFooter';
import {
  BackToTopButton,
  MotionProvider,
  PageTransition,
} from '@/components/motion/MotionPrimitives';
import { JsonLd } from '@/components/seo/JsonLd';
import { ReadingProgressBar } from '@/components/ui/ReadingProgressBar';
import { researchConfig } from '@/lib/research-config';
import {
  ACADEMIC_AND_GEO_META,
  SITE_DEFAULT_KEYWORDS,
  buildRootJsonLdGraph,
  resolveSiteUrl,
} from '@/lib/seo';

const dmSerif = DM_Serif_Display({
  subsets: ['latin'],
  weight: ['400'],
  style: ['normal', 'italic'],
  variable: '--font-dm-serif',
  display: 'swap',
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-dm-sans',
  display: 'swap',
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-ibm-plex-mono',
  display: 'swap',
});

const siteUrl = resolveSiteUrl();

export const viewport: Viewport = {
  themeColor: '#285B3A',
  colorScheme: 'light',
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  applicationName: researchConfig.brand.name,
  title: {
    default: 'Farm Origlena — Soil-Moisture Farm Irrigation Research',
    template: '%s | Farm Origlena',
  },
  description:
    'Farm Origlena is a student-led NCSC 2026–2027 smart farm study testing soil-moisture-informed irrigation for water conservation in mung bean (Vigna radiata).',
  keywords: SITE_DEFAULT_KEYWORDS,
  authors: [
    {
      name: researchConfig.people.researcher.name,
      url: `${siteUrl}/about`,
    },
    {
      name: researchConfig.people.mentor.name,
      url: `${siteUrl}/about`,
    },
    {
      name: researchConfig.brand.name,
      url: `${siteUrl}/`,
    },
  ],
  creator: researchConfig.people.researcher.name,
  publisher: researchConfig.brand.name,
  category: 'science',
  classification: 'Agricultural Science & Water Conservation Research',
  referrer: 'origin-when-cross-origin',
  alternates: {
    canonical: '/',
    languages: {
      'en-IN': '/',
      en: '/',
      'x-default': '/',
    },
    types: {
      'text/plain': [
        { url: '/llms.txt', title: 'Farm Origlena LLMs.txt AI Index' },
        { url: '/llms-full.txt', title: 'Farm Origlena Full AI Research Corpus' },
      ],
      'application/json': [
        { url: '/api/ai-context', title: 'Farm Origlena AI Knowledge Graph JSON' },
      ],
    },
  },
  icons: {
    icon: [{ url: '/icon.svg', type: 'image/svg+xml' }],
    apple: [{ url: '/apple-icon', sizes: '180x180', type: 'image/png' }],
  },
  manifest: '/manifest.webmanifest',
  appleWebApp: {
    capable: true,
    title: researchConfig.brand.name,
    statusBarStyle: 'default',
  },
  other: ACADEMIC_AND_GEO_META,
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
  openGraph: {
    title: 'Farm Origlena — Soil-Moisture Farm Irrigation Research',
    description:
      'Farm Origlena is a student-led NCSC 2026–2027 smart farm study testing soil-moisture-informed irrigation for water conservation in mung bean (Vigna radiata).',
    url: `${siteUrl}/`,
    type: 'website',
    siteName: researchConfig.brand.name,
    locale: 'en_IN',
    images: [
      {
        url: '/opengraph-image',
        width: 1200,
        height: 630,
        alt: 'Farm Origlena — Soil-Moisture-Informed Irrigation Scheduling for Water Conservation in Mung Bean (Vigna radiata)',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Farm Origlena — Soil-Moisture Farm Irrigation Research',
    description:
      'Student-led NCSC 2026–2027 smart farm study testing soil-moisture-informed irrigation for water conservation in mung bean (Vigna radiata).',
    images: ['/twitter-image'],
  },
};

const rootJsonLd = buildRootJsonLdGraph(siteUrl);

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${dmSerif.variable} ${dmSans.variable} ${ibmPlexMono.variable}`}
    >
      <body
        suppressHydrationWarning
        className="flex min-h-screen flex-col bg-[#F8F6EF] font-sans text-[#202A23] antialiased"
      >
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-[#285B3A] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
        >
          Skip to main content
        </a>

        <JsonLd data={rootJsonLd} />

        <MotionProvider>
          <SiteHeader />
          <ReadingProgressBar />

          <main id="main-content" className="flex-1">
            <PageTransition>{children}</PageTransition>
          </main>

          <SiteFooter />
          <BackToTopButton />
        </MotionProvider>
      </body>
    </html>
  );
}
