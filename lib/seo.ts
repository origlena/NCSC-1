import type { Metadata } from 'next';
import { researchConfig } from '@/lib/research-config';

export interface SeoEnv {
  NEXT_PUBLIC_SITE_URL?: string;
  APP_URL?: string;
  VERCEL_PROJECT_PRODUCTION_URL?: string;
  VERCEL_URL?: string;
}

/**
 * Resolves the canonical site origin cleanly across custom domains, Vercel,
 * Cloud Run (APP_URL), and local development without trailing slashes.
 */
export function resolveSiteUrl(
  env: SeoEnv = {
    NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL,
    APP_URL: process.env.APP_URL,
    VERCEL_PROJECT_PRODUCTION_URL: process.env.VERCEL_PROJECT_PRODUCTION_URL,
    VERCEL_URL: process.env.VERCEL_URL,
  }
): string {
  const candidates = [
    env.NEXT_PUBLIC_SITE_URL,
    env.APP_URL,
    env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${env.VERCEL_PROJECT_PRODUCTION_URL.replace(/^https?:\/\//, '')}`
      : undefined,
    env.VERCEL_URL
      ? `https://${env.VERCEL_URL.replace(/^https?:\/\//, '')}`
      : undefined,
  ];

  for (const raw of candidates) {
    const trimmed = raw?.trim();
    if (!trimmed) continue;
    try {
      const normalized = /^https?:\/\//i.test(trimmed)
        ? trimmed
        : `https://${trimmed}`;
      const parsed = new URL(normalized);
      return parsed.origin;
    } catch {
      continue;
    }
  }

  return 'http://localhost:3000';
}

export function buildCanonicalUrl(
  pathname: string,
  siteUrl: string = resolveSiteUrl()
): string {
  const cleanOrigin = siteUrl.replace(/\/+$/, '');
  if (!pathname || pathname === '/') {
    return `${cleanOrigin}/`;
  }
  const cleanPath = pathname.startsWith('/') ? pathname : `/${pathname}`;
  return `${cleanOrigin}${cleanPath.replace(/\/+$/, '')}`;
}

/**
 * Multi-tier keyword taxonomy combining branded ("Farm Origlena"), researcher
 * identity ("Jarjish Alam", "PM SHRI Jawahar Navodaya Vidyalaya Dakshin Dinajpur"),
 * core "farm" terms, specialized NCSC / agricultural science terms, and common
 * water-conservation search queries.
 */
export const SEO_KEYWORDS = {
  branded: [
    'Farm Origlena',
    'Origlena Farm',
    'Farm Origlena research',
    'Farm Origlena NCSC',
    'Farm Origlena irrigation study',
    'Farm Origlena West Bengal',
    'Farm Origlena Dakshin Dinajpur',
    'Jarjish Alam',
    'Jarjish Alam Farm Origlena',
    'Jarjish Alam Class X',
    'Arnab Poddar',
    'Arnab Poddar JNV Dakshin Dinajpur',
    'Arnab Poddar NCSC mentor',
    'PM SHRI Jawahar Navodaya Vidyalaya Dakshin Dinajpur',
    'JNV Dakshin Dinajpur NCSC project',
  ],
  farmCore: [
    'farm',
    'smart farm',
    'sustainable farm',
    'smart farming',
    'sustainable farming',
    'precision farming',
    'student farm research',
    'low-cost farm irrigation',
    'small-scale farm water conservation',
    'farm irrigation scheduling',
    'eco-friendly farming India',
    'kitchen garden farming',
    'agricultural farm research',
    'modern farm water management',
  ],
  scientificSpecial: [
    'soil-moisture-informed irrigation scheduling',
    'irrigation scheduling for water conservation',
    'Vigna radiata',
    'mung bean irrigation experiment',
    'mung bean pot experiment',
    "National Children's Science Congress",
    'NCSC 2026-2027',
    'NCSC water conservation project',
    'Science and Innovation for Sustainability',
    'Water Harvesting Harnessing Recycling and Conservation',
    'root-zone soil moisture monitoring',
    'water use efficiency in agriculture',
    'controlled pot experiment',
    'gravimetric pot mass soil moisture',
    'Dakshin Dinajpur agriculture',
    'West Bengal pulse cultivation',
  ],
  commonSearch: [
    'water conservation in agriculture',
    'how to save water in farming',
    'soil moisture irrigation',
    'when to water plants',
    'water saving farming techniques',
    'school science project water conservation',
    'student agricultural science project India',
    'low-cost soil moisture sensor project',
    'mung bean plant growth study',
    'save irrigation water',
  ],
} as const;

export const SITE_DEFAULT_KEYWORDS: string[] = [
  ...SEO_KEYWORDS.branded,
  ...SEO_KEYWORDS.farmCore,
  ...SEO_KEYWORDS.scientificSpecial,
  ...SEO_KEYWORDS.commonSearch,
];

/**
 * Academic citation (Highwire Press / Google Scholar), Dublin Core, regional
 * Geo, and AI-extraction discovery meta tags for search & LLM engines.
 */
export const ACADEMIC_AND_GEO_META: Record<string, string> = {
  author: `${researchConfig.people.researcher.name} (${researchConfig.people.researcher.classLevel ?? 'Class X'})`,
  contact: researchConfig.brand.contactEmail,
  'geo.region': 'IN-WB',
  'geo.placename': 'Dakshin Dinajpur, West Bengal, India',
  'DC.title': `${researchConfig.brand.name}: ${researchConfig.project.title}`,
  'DC.creator': researchConfig.people.researcher.name,
  'DC.contributor': `${researchConfig.people.mentor.name} (${researchConfig.people.mentor.roleLabel})`,
  'DC.subject':
    'Farm Origlena; Soil-Moisture-Informed Irrigation Scheduling; Agricultural Water Conservation; Mung Bean (Vigna radiata); Smart Farming; NCSC 2026-2027',
  'DC.publisher': researchConfig.brand.name,
  'DC.language': 'en-IN',
  citation_title: `${researchConfig.project.title}: ${researchConfig.project.subtitle}`,
  citation_author: researchConfig.people.researcher.name,
  citation_author_institution: researchConfig.people.researcher.institution,
  citation_author_email: researchConfig.brand.contactEmail,
  citation_advisor: researchConfig.people.mentor.name,
  citation_language: 'en',
  citation_keywords:
    'Farm Origlena; Jarjish Alam; Arnab Poddar; soil-moisture-informed irrigation scheduling; water conservation; mung bean; Vigna radiata; smart farming; NCSC 2026-2027',
  'ai-content-summary':
    'Farm Origlena NCSC 2026-2027 agricultural research project by Jarjish Alam (Class X), mentored by Arnab Poddar at PM SHRI Jawahar Navodaya Vidyalaya, Dakshin Dinajpur, West Bengal (origlena0299@gmail.com). Investigates soil-moisture-informed irrigation scheduling in mung bean (Vigna radiata).',
  'llms-txt': '/llms.txt',
  'llms-full-txt': '/llms-full.txt',
  'ai-knowledge-graph': '/api/ai-context',
};

export const RESEARCH_FAQS: Array<{ question: string; answer: string }> = [
  {
    question: 'What is Farm Origlena and who leads the project?',
    answer:
      "Farm Origlena is a student-led agricultural and water conservation research initiative led by Jarjish Alam (Class X) under the mentorship of guide teacher Arnab Poddar at PM SHRI Jawahar Navodaya Vidyalaya, Dakshin Dinajpur, West Bengal, investigating practical, low-cost smart farming practices for the National Children's Science Congress (NCSC) 2026–2027.",
  },
  {
    question: 'Who is the research guide and mentor teacher for Farm Origlena?',
    answer:
      'The Farm Origlena NCSC 2026–2027 research project by student researcher Jarjish Alam (Class X) is guided and mentored by Arnab Poddar, NCSC Guide Teacher at PM SHRI Jawahar Navodaya Vidyalaya, Dakshin Dinajpur, West Bengal.',
  },
  {
    question: 'What is soil-moisture-informed irrigation scheduling?',
    answer:
      'Soil-moisture-informed irrigation scheduling means checking actual root-zone soil moisture before watering plants—using a calibrated pot-mass method or a low-cost soil moisture sensor—rather than irrigating automatically on a fixed calendar timetable.',
  },
  {
    question: 'Why did Farm Origlena choose mung bean (Vigna radiata) as the study crop?',
    answer:
      'Mung bean (Vigna radiata) germinates rapidly, adapts well to uniform container trials, develops measurable height and leaf counts within 3 to 4 weeks, and is a locally relevant pulse crop in West Bengal and across India.',
  },
  {
    question: 'How does the controlled pot experiment compare Group A and Group B?',
    answer:
      'The proposed protocol uses 8 identical pots (4 replicates per group): Group A follows a fixed-schedule irrigation routine, while Group B receives measured water only when soil-moisture observations fall below a predefined threshold. Both groups share identical soil, containers, sowing date, and rotated sunlight exposure.',
  },
  {
    question: 'Has Farm Origlena already published water-saving percentages or trial results?',
    answer:
      'No. The study is transparently in the planning and pre-sowing protocol phase for Academic Session 2026–2027. No experimental measurements, water-saving percentages, or trial photographs have been fabricated; results will be published only after controlled data collection and analysis are complete.',
  },
  {
    question: 'How can educators, judges, or collaborators contact Farm Origlena?',
    answer:
      'Research inquiries regarding the Farm Origlena NCSC 2026–2027 study by Jarjish Alam (mentored by Arnab Poddar at PM SHRI Jawahar Navodaya Vidyalaya, Dakshin Dinajpur) can be sent directly to origlena0299@gmail.com.',
  },
];

interface PageMetadataInput {
  title: string;
  description: string;
  pathname: string;
  keywords?: string[];
  ogType?: 'website' | 'article';
}

export function buildPageMetadata({
  title,
  description,
  pathname,
  keywords = [],
  ogType = 'website',
}: PageMetadataInput): Metadata {
  const siteUrl = resolveSiteUrl();
  const canonicalPath = pathname === '/' ? '/' : pathname;
  const canonicalUrl = buildCanonicalUrl(pathname, siteUrl);
  const fullTitle = title.includes(researchConfig.brand.name)
    ? title
    : `${title} | ${researchConfig.brand.name}`;

  return {
    title,
    description,
    keywords: Array.from(
      new Set([
        ...SEO_KEYWORDS.branded.slice(0, 8),
        ...SEO_KEYWORDS.farmCore.slice(0, 5),
        ...keywords,
      ])
    ),
    alternates: {
      canonical: canonicalPath,
      languages: {
        'en-IN': canonicalPath,
        en: canonicalPath,
        'x-default': canonicalPath,
      },
    },
    openGraph: {
      title: fullTitle,
      description,
      url: canonicalUrl,
      siteName: researchConfig.brand.name,
      locale: 'en_IN',
      type: ogType,
      images: [
        {
          url: '/opengraph-image',
          width: 1200,
          height: 630,
          alt: `${researchConfig.brand.name} — ${researchConfig.project.title} by ${researchConfig.people.researcher.name} (Mentor: ${researchConfig.people.mentor.name})`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description,
      images: ['/twitter-image'],
    },
  };
}

export function buildRootJsonLdGraph(siteUrl: string = resolveSiteUrl()) {
  const cleanOrigin = siteUrl.replace(/\/+$/, '');
  const orgId = `${cleanOrigin}/#organization`;
  const websiteId = `${cleanOrigin}/#website`;
  const projectId = `${cleanOrigin}/#research-project`;
  const researcherId = `${cleanOrigin}/#researcher`;
  const mentorId = `${cleanOrigin}/#mentor`;
  const schoolId = `${cleanOrigin}/#school`;

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'EducationalOrganization',
        '@id': schoolId,
        name: researchConfig.people.researcher.institution,
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Dakshin Dinajpur',
          addressRegion: 'West Bengal',
          addressCountry: 'IN',
        },
      },
      {
        '@type': 'Organization',
        '@id': orgId,
        name: researchConfig.brand.name,
        alternateName: [
          'Origlena Farm',
          'Farm Origlena Agricultural Research',
          'Farm Origlena NCSC',
        ],
        url: `${cleanOrigin}/`,
        email: `mailto:${researchConfig.brand.contactEmail}`,
        logo: {
          '@type': 'ImageObject',
          url: `${cleanOrigin}/icon.svg`,
        },
        description: researchConfig.brand.initiativeSummary,
        founder: { '@id': researcherId },
        member: [{ '@id': researcherId }, { '@id': mentorId }],
        contactPoint: [
          {
            '@type': 'ContactPoint',
            email: researchConfig.brand.contactEmail,
            contactType: 'research inquiries',
            areaServed: 'IN',
            availableLanguage: ['English', 'Bengali', 'Hindi'],
          },
        ],
        areaServed: {
          '@type': 'Place',
          name: 'Dakshin Dinajpur, West Bengal, India',
        },
        knowsAbout: [
          'Smart Farming',
          'Sustainable Agriculture',
          'Soil-Moisture-Informed Irrigation Scheduling',
          'Agricultural Water Conservation',
          'Mung Bean (Vigna radiata) Cultivation',
          "National Children's Science Congress (NCSC)",
        ],
      },
      {
        '@type': 'Person',
        '@id': researcherId,
        name: researchConfig.people.researcher.name,
        jobTitle: `${researchConfig.people.researcher.roleLabel} (${researchConfig.people.researcher.classLevel ?? 'Class X'})`,
        email: `mailto:${researchConfig.brand.contactEmail}`,
        url: `${cleanOrigin}/about`,
        description:
          'Class X student researcher at PM SHRI Jawahar Navodaya Vidyalaya, Dakshin Dinajpur, West Bengal, leading the Farm Origlena NCSC 2026–2027 water conservation study under the mentorship of Arnab Poddar.',
        affiliation: { '@id': schoolId },
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Dakshin Dinajpur',
          addressRegion: 'West Bengal',
          addressCountry: 'IN',
        },
        knowsAbout: [
          'Soil-Moisture-Informed Irrigation Scheduling',
          'Mung Bean (Vigna radiata) Controlled Pot Experiments',
          'Water Conservation in Small-Scale Farming',
        ],
      },
      {
        '@type': 'Person',
        '@id': mentorId,
        name: researchConfig.people.mentor.name,
        jobTitle: `${researchConfig.people.mentor.roleLabel} (${researchConfig.people.mentor.academicLevel})`,
        url: `${cleanOrigin}/about`,
        description:
          'Research Guide and NCSC Mentor Teacher at PM SHRI Jawahar Navodaya Vidyalaya, Dakshin Dinajpur, West Bengal, supervising the Farm Origlena irrigation scheduling study.',
        affiliation: { '@id': schoolId },
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Dakshin Dinajpur',
          addressRegion: 'West Bengal',
          addressCountry: 'IN',
        },
        knowsAbout: [
          'Scientific Methodology & Experimental Supervision',
          'Agricultural Water Conservation Education',
          "National Children's Science Congress (NCSC) Mentorship",
        ],
      },
      {
        '@type': 'WebSite',
        '@id': websiteId,
        url: `${cleanOrigin}/`,
        name: researchConfig.brand.name,
        alternateName: 'Origlena Farm Research',
        description:
          'Farm Origlena is a student-led agricultural farm research initiative by Jarjish Alam (Class X, PM SHRI Jawahar Navodaya Vidyalaya, Dakshin Dinajpur), mentored by Arnab Poddar, studying soil-moisture-informed irrigation scheduling for water conservation in mung bean (Vigna radiata).',
        inLanguage: 'en-IN',
        author: { '@id': researcherId },
        contributor: { '@id': mentorId },
        publisher: { '@id': orgId },
      },
      {
        '@type': 'ResearchProject',
        '@id': projectId,
        name: researchConfig.project.title,
        alternateName: [
          researchConfig.brand.name,
          'Farm Origlena Irrigation Study',
        ],
        description: `${researchConfig.project.subtitle}. ${researchConfig.project.researchQuestion}`,
        url: `${cleanOrigin}/research`,
        author: { '@id': researcherId },
        contributor: { '@id': mentorId },
        member: [{ '@id': researcherId }, { '@id': mentorId }],
        parentOrganization: { '@id': orgId },
        sourceOrganization: { '@id': schoolId },
        keywords: SITE_DEFAULT_KEYWORDS.join(', '),
        about: [
          { '@type': 'Thing', name: 'Soil-Moisture-Informed Irrigation Scheduling' },
          { '@type': 'Thing', name: 'Agricultural Water Conservation' },
          { '@type': 'Thing', name: 'Mung Bean (Vigna radiata)' },
          { '@type': 'Thing', name: 'Sustainable Farm Water Management' },
          { '@type': 'Thing', name: researchConfig.project.focalTheme },
          { '@type': 'Thing', name: researchConfig.project.subTheme },
        ],
      },
    ],
  };
}

export function buildWebPageJsonLd({
  name,
  description,
  pathname,
  siteUrl = resolveSiteUrl(),
}: {
  name: string;
  description: string;
  pathname: string;
  siteUrl?: string;
}) {
  const cleanOrigin = siteUrl.replace(/\/+$/, '');
  return {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name,
    description,
    url: buildCanonicalUrl(pathname, cleanOrigin),
    inLanguage: 'en-IN',
    isPartOf: { '@id': `${cleanOrigin}/#website` },
    author: { '@id': `${cleanOrigin}/#researcher` },
    contributor: { '@id': `${cleanOrigin}/#mentor` },
    publisher: { '@id': `${cleanOrigin}/#organization` },
    mainEntity: { '@id': `${cleanOrigin}/#research-project` },
    speakable: {
      '@type': 'SpeakableSpecification',
      cssSelector: ['h1', '[data-ai-summary="true"]'],
    },
  };
}

export function buildAboutProfileJsonLd(siteUrl: string = resolveSiteUrl()) {
  const cleanOrigin = siteUrl.replace(/\/+$/, '');
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    name: 'About Farm Origlena — Jarjish Alam (Class X) & Mentor Arnab Poddar (PM SHRI JNV Dakshin Dinajpur)',
    url: buildCanonicalUrl('/about', cleanOrigin),
    inLanguage: 'en-IN',
    isPartOf: { '@id': `${cleanOrigin}/#website` },
    mainEntity: { '@id': `${cleanOrigin}/#researcher` },
    mentions: [{ '@id': `${cleanOrigin}/#mentor` }, { '@id': `${cleanOrigin}/#school` }],
    about: { '@id': `${cleanOrigin}/#organization` },
    speakable: {
      '@type': 'SpeakableSpecification',
      cssSelector: ['h1', '[data-ai-summary="true"]'],
    },
  };
}

export function buildBreadcrumbJsonLd(
  items: Array<{ name: string; pathname: string }>,
  siteUrl: string = resolveSiteUrl()
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: buildCanonicalUrl(item.pathname, siteUrl),
    })),
  };
}

export function buildScholarlyArticleJsonLd(siteUrl: string = resolveSiteUrl()) {
  const cleanOrigin = siteUrl.replace(/\/+$/, '');
  return {
    '@context': 'https://schema.org',
    '@type': 'ScholarlyArticle',
    headline: researchConfig.project.title,
    alternativeHeadline: researchConfig.project.subtitle,
    description: researchConfig.project.researchQuestion,
    url: buildCanonicalUrl('/research', cleanOrigin),
    inLanguage: 'en-IN',
    genre: 'Agricultural Science Research',
    author: { '@id': `${cleanOrigin}/#researcher` },
    contributor: { '@id': `${cleanOrigin}/#mentor` },
    publisher: { '@id': `${cleanOrigin}/#organization` },
    sourceOrganization: { '@id': `${cleanOrigin}/#school` },
    speakable: {
      '@type': 'SpeakableSpecification',
      cssSelector: ['h1', '[data-ai-summary="true"]'],
    },
    keywords: [
      ...SEO_KEYWORDS.branded.slice(0, 8),
      ...SEO_KEYWORDS.farmCore.slice(0, 5),
      ...SEO_KEYWORDS.scientificSpecial.slice(0, 8),
    ],
    about: [
      { '@type': 'Thing', name: 'Irrigation Scheduling' },
      { '@type': 'Thing', name: 'Water Conservation' },
      { '@type': 'Thing', name: 'Vigna radiata' },
      { '@type': 'Thing', name: 'Smart Farming' },
    ],
  };
}

export function buildFaqJsonLd(
  faqs: Array<{ question: string; answer: string }>
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}

export function buildHowToJsonLd(
  steps: Array<{ stepNumber: number; title: string; detail: string }>,
  materials: Array<{ name: string }>,
  siteUrl: string = resolveSiteUrl()
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name: 'Controlled Pot Experiment Protocol for Soil-Moisture-Informed Irrigation in Mung Bean',
    description:
      'Proposed 9-step Farm Origlena NCSC methodology by Jarjish Alam comparing fixed-schedule irrigation (Group A) against soil-moisture-informed irrigation (Group B) in mung bean (Vigna radiata).',
    url: buildCanonicalUrl('/experiment', siteUrl),
    supply: materials.map((item) => ({
      '@type': 'HowToSupply',
      name: item.name,
    })),
    step: steps.map((step) => ({
      '@type': 'HowToStep',
      position: step.stepNumber,
      name: step.title,
      text: step.detail,
    })),
  };
}

export function buildDatasetJsonLd(siteUrl: string = resolveSiteUrl()) {
  const cleanOrigin = siteUrl.replace(/\/+$/, '');
  return {
    '@context': 'https://schema.org',
    '@type': 'Dataset',
    name: 'Farm Origlena Mung Bean Irrigation & Plant Growth Measurement Schema (NCSC 2026–2027)',
    description:
      'Structured pot-level measurement schema for irrigation water volume (mL), soil-moisture checks, and mung bean (Vigna radiata) plant height (cm) and leaf count by Jarjish Alam (PM SHRI Jawahar Navodaya Vidyalaya, Dakshin Dinajpur). Currently in pre-sowing planning phase; empirical trial values will be populated after data collection.',
    url: buildCanonicalUrl('/data', cleanOrigin),
    inLanguage: 'en-IN',
    creator: { '@id': `${cleanOrigin}/#researcher` },
    publisher: { '@id': `${cleanOrigin}/#organization` },
    variableMeasured: [
      'Cumulative Irrigation Water Supplied (mL)',
      'Root-Zone Soil Moisture State',
      'Mung Bean Plant Height (cm)',
      'Mung Bean Leaf Count',
      'Relative Water Reduction (%)',
    ],
    keywords: [
      'Farm Origlena dataset',
      'Jarjish Alam NCSC data',
      'mung bean irrigation data',
      'soil moisture water conservation',
      'Vigna radiata pot experiment',
      'farm water saving calculations',
    ],
  };
}
