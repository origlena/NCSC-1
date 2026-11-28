import test from 'node:test';
import assert from 'node:assert/strict';
import {
  RESEARCH_FAQS,
  SITE_DEFAULT_KEYWORDS,
  buildBreadcrumbJsonLd,
  buildCanonicalUrl,
  buildDatasetJsonLd,
  buildFaqJsonLd,
  buildHowToJsonLd,
  buildPageMetadata,
  buildRootJsonLdGraph,
  resolveSiteUrl,
} from './seo';

test('resolveSiteUrl prioritizes explicit domain and strips trailing slash', () => {
  assert.equal(
    resolveSiteUrl({ NEXT_PUBLIC_SITE_URL: 'https://farmoriglena.org/' }),
    'https://farmoriglena.org'
  );
  assert.equal(
    resolveSiteUrl({ APP_URL: 'https://example-run.app/path' }),
    'https://example-run.app'
  );
  assert.equal(
    resolveSiteUrl({ VERCEL_PROJECT_PRODUCTION_URL: 'farm-origlena.vercel.app' }),
    'https://farm-origlena.vercel.app'
  );
  assert.equal(
    resolveSiteUrl({ VERCEL_URL: 'farm-origlena-git-main.vercel.app' }),
    'https://farm-origlena-git-main.vercel.app'
  );
  assert.equal(resolveSiteUrl({}), 'http://localhost:3000');
});

test('buildCanonicalUrl avoids double slashes and normalizes root and subpaths', () => {
  assert.equal(
    buildCanonicalUrl('/', 'https://farmoriglena.org/'),
    'https://farmoriglena.org/'
  );
  assert.equal(
    buildCanonicalUrl('/research/', 'https://farmoriglena.org/'),
    'https://farmoriglena.org/research'
  );
  assert.equal(
    buildCanonicalUrl('experiment', 'https://farmoriglena.org'),
    'https://farmoriglena.org/experiment'
  );
});

test('SITE_DEFAULT_KEYWORDS covers Farm Origlena, farm, special, and common keywords', () => {
  const joined = SITE_DEFAULT_KEYWORDS.join(' ').toLowerCase();
  assert.ok(joined.includes('farm origlena'));
  assert.ok(joined.includes('smart farming'));
  assert.ok(joined.includes('vigna radiata'));
  assert.ok(joined.includes('water conservation in agriculture'));
  assert.ok(joined.includes('ncsc'));
});

test('buildPageMetadata creates complete OpenGraph, Twitter, and canonical metadata', () => {
  const meta = buildPageMetadata({
    title: 'Research Overview & Literature Review',
    description:
      'Explore the Farm Origlena NCSC water conservation study, literature review, and testable hypotheses for mung bean irrigation.',
    pathname: '/research',
    keywords: ['NCSC literature review'],
    ogType: 'article',
  });

  assert.equal(meta.alternates?.canonical, '/research');
  assert.equal(meta.openGraph?.siteName, 'Farm Origlena');
  assert.equal(
    meta.openGraph?.title,
    'Research Overview & Literature Review | Farm Origlena'
  );
  assert.equal(meta.twitter?.title, 'Research Overview & Literature Review | Farm Origlena');
  assert.ok(Array.isArray(meta.keywords) && meta.keywords.includes('Farm Origlena'));
});

test('JSON-LD builders produce valid Schema.org graphs and page schemas', () => {
  const rootGraph = buildRootJsonLdGraph('https://farmoriglena.org');
  assert.equal(rootGraph['@context'], 'https://schema.org');
  assert.equal(rootGraph['@graph'].length, 4);

  const breadcrumbs = buildBreadcrumbJsonLd(
    [
      { name: 'Farm Origlena', pathname: '/' },
      { name: 'Experiment', pathname: '/experiment' },
    ],
    'https://farmoriglena.org'
  );
  assert.equal(breadcrumbs['@type'], 'BreadcrumbList');
  assert.equal(breadcrumbs.itemListElement[1].position, 2);
  assert.equal(
    breadcrumbs.itemListElement[1].item,
    'https://farmoriglena.org/experiment'
  );

  const faqSchema = buildFaqJsonLd(RESEARCH_FAQS);
  assert.equal(faqSchema['@type'], 'FAQPage');
  assert.equal(faqSchema.mainEntity.length, RESEARCH_FAQS.length);

  const howTo = buildHowToJsonLd(
    [{ stepNumber: 1, title: 'Prepare Pots', detail: 'Fill 8 pots equally.' }],
    [{ name: 'Measuring Cylinder' }],
    'https://farmoriglena.org'
  );
  assert.equal(howTo['@type'], 'HowTo');
  assert.equal(howTo.step.length, 1);

  const dataset = buildDatasetJsonLd('https://farmoriglena.org');
  assert.equal(dataset['@type'], 'Dataset');
  assert.ok(dataset.variableMeasured.length >= 4);
});
