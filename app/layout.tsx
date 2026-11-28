import type { Metadata } from 'next';
import { DM_Sans, DM_Serif_Display, IBM_Plex_Mono } from 'next/font/google';
import './globals.css';
import { SiteHeader } from '@/components/navigation/SiteHeader';
import { SiteFooter } from '@/components/footer/SiteFooter';
import {
  BackToTopButton,
  MotionProvider,
  PageTransition,
} from '@/components/motion/MotionPrimitives';
import { ReadingProgressBar } from '@/components/ui/ReadingProgressBar';
import { researchConfig } from '@/lib/research-config';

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

const siteUrl = process.env.APP_URL || 'http://localhost:3000';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Farm Origlena | Soil Moisture & Water Conservation Research',
    template: '%s | Farm Origlena',
  },
  description:
    'A student-led agricultural research project investigating soil-moisture-informed irrigation scheduling for water conservation.',
  keywords: [
    'Farm Origlena',
    'Soil moisture irrigation scheduling',
    'Water conservation',
    'Mung bean',
    'Vigna radiata',
    'National Children’s Science Congress',
    'NCSC research project',
  ],
  openGraph: {
    title: 'Farm Origlena | Soil Moisture & Water Conservation Research',
    description:
      'A student-led agricultural research project investigating soil-moisture-informed irrigation scheduling for water conservation.',
    type: 'website',
    siteName: 'Farm Origlena',
    locale: 'en_IN',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Farm Origlena | Soil Moisture & Water Conservation Research',
    description:
      'A student-led agricultural research project investigating soil-moisture-informed irrigation scheduling for water conservation.',
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ResearchProject',
  name: researchConfig.project.title,
  alternateName: researchConfig.brand.name,
  description: researchConfig.project.subtitle,
  keywords: [
    researchConfig.project.focalTheme,
    researchConfig.project.subTheme,
    researchConfig.project.studyCropCommon,
    researchConfig.project.studyCropScientific,
  ],
};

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

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />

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
