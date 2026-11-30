import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import {
  HeroTextReveal,
  ScrollRule,
  StaggerGroup,
  StaggerItem,
} from '@/components/motion/MotionPrimitives';
import { LiteratureReviewSection } from '@/components/research-cards/LiteratureReviewSection';
import { Breadcrumbs } from '@/components/seo/Breadcrumbs';
import { JsonLd } from '@/components/seo/JsonLd';
import { EditorialFigure } from '@/components/ui/EditorialFigure';
import { SectionReveal } from '@/components/ui/SectionReveal';
import { researchContent } from '@/content/research';
import { researchConfig } from '@/lib/research-config';
import {
  RESEARCH_FAQS,
  SEO_KEYWORDS,
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  buildPageMetadata,
  buildScholarlyArticleJsonLd,
} from '@/lib/seo';
import botanicalMungBeanPlate from '@/src/assets/images/botanical_mung_bean_plate_1795846275922.jpg';
import westBengalLandscape from '@/src/assets/images/west_bengal_agriculture_landscape_1795846278520.jpg';

export const metadata: Metadata = buildPageMetadata({
  title: 'Research Overview & Literature Review',
  description:
    'Explore the Farm Origlena NCSC water conservation study, farm irrigation problem statement, literature review, and mung bean (Vigna radiata) hypotheses.',
  pathname: '/research',
  ogType: 'article',
  keywords: [
    ...SEO_KEYWORDS.scientificSpecial,
    'soil moisture literature review',
    'NCSC water conservation hypotheses',
    'farm water productivity research',
  ],
});

const researchBreadcrumbs = [
  { name: 'Farm Origlena', pathname: '/' },
  { name: 'Research Overview', pathname: '/research' },
];
const breadcrumbJsonLd = buildBreadcrumbJsonLd(researchBreadcrumbs);
const articleJsonLd = buildScholarlyArticleJsonLd();
const faqJsonLd = buildFaqJsonLd(RESEARCH_FAQS);

export default function ResearchPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <JsonLd data={breadcrumbJsonLd} />
      <JsonLd data={articleJsonLd} />
      <JsonLd data={faqJsonLd} />
      <Breadcrumbs items={researchBreadcrumbs} />
      {/* Page Header */}
      <HeroTextReveal>
        <header className="max-w-3xl pb-8">
          <p className="text-xs font-medium text-[#285B3A]">
            Scientific Inquiry · {researchConfig.status.label}
          </p>
          <h1 className="mt-2 font-serif text-4xl leading-tight text-[#202A23] sm:text-5xl">
            {researchConfig.project.title}
          </h1>
          <p className="mt-3 text-base leading-relaxed text-[#5B685E] sm:text-lg">
            {researchConfig.project.subtitle}
          </p>
        </header>
      </HeroTextReveal>
      <ScrollRule />

      {/* Research Question Statement */}
      <SectionReveal>
        <section
          aria-labelledby="research-question-heading"
          data-ai-summary="true"
          className="mt-10 rounded-xl border border-[#285B3A]/20 bg-[#FFFFFF] p-6 sm:p-8"
        >
          <p className="text-xs font-medium text-[#285B3A]">
            Central Research Question
          </p>
          <h2
            id="research-question-heading"
            className="mt-3 font-serif text-2xl italic leading-relaxed text-[#202A23] sm:text-3xl"
          >
            &ldquo;{researchConfig.project.researchQuestion}&rdquo;
          </h2>
        </section>
      </SectionReveal>

      {/* Research Overview + NCSC Theme Alignment */}
      <div className="mt-12 grid gap-10 lg:grid-cols-12">
        <section
          aria-labelledby="research-overview-heading"
          className="lg:col-span-7"
        >
          <p className="text-xs font-medium text-[#285B3A]">01. Foundation</p>
          <h2
            id="research-overview-heading"
            className="mt-1 font-serif text-3xl text-[#202A23]"
          >
            {researchContent.overview.heading}
          </h2>
          <p className="mt-4 text-base font-medium leading-relaxed text-[#202A23]">
            {researchContent.overview.lead}
          </p>
          <div className="mt-4 space-y-4 text-sm leading-relaxed text-[#5B685E] sm:text-base">
            {researchContent.overview.paragraphs.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>

          <div className="mt-8">
            <EditorialFigure
              src={botanicalMungBeanPlate}
              alt="Botanical illustration of Vigna radiata (mung bean) showing trifoliate leaves, yellow blossoms, seed pods, and fibrous root nodules"
              plateNumber="Plate II · Study Crop Botanical Reference"
              title="Mung Bean (Vigna radiata)"
              caption="Botanical specimen plate illustrating the morphology of Vigna radiata—trifoliate leaves, pods, and shallow fibrous root system suitable for 3–4 week controlled pot trials. Illustrative plate, not a photograph of trial plants."
              aspectClass="aspect-[4/3]"
            />
          </div>
        </section>

        <aside
          aria-labelledby="ncsc-alignment-heading"
          className="rounded-xl border border-[#202A23]/12 bg-[#FFFFFF] p-6 sm:p-7 lg:col-span-5"
        >
          <p className="text-xs font-medium text-[#285B3A]">
            {researchConfig.project.context}
          </p>
          <h2
            id="ncsc-alignment-heading"
            className="mt-1 font-serif text-2xl text-[#202A23]"
          >
            {researchContent.themeAlignment.heading}
          </h2>

          <dl className="mt-5 space-y-3.5 border-y border-[#202A23]/10 py-4 text-sm">
            <div>
              <dt className="text-xs font-semibold text-[#5B685E]">
                Focal Theme ({researchConfig.project.academicSession})
              </dt>
              <dd className="mt-0.5 font-serif text-lg text-[#285B3A]">
                {researchContent.themeAlignment.focalTheme}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-semibold text-[#5B685E]">
                NCSC Theme / Sub-theme
              </dt>
              <dd className="mt-0.5 font-serif text-lg text-[#202A23]">
                {researchContent.themeAlignment.subTheme}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-semibold text-[#5B685E]">
                Project Focus
              </dt>
              <dd className="mt-0.5 text-sm font-medium text-[#202A23]">
                {researchContent.themeAlignment.researchSubFocus}
              </dd>
            </div>
          </dl>

          <div className="mt-4 space-y-3 text-sm leading-relaxed text-[#5B685E]">
            <p>
              <strong className="font-semibold text-[#202A23]">
                Water Conservation:{' '}
              </strong>
              {researchContent.themeAlignment.conservationConnection}
            </p>
            <p>
              <strong className="font-semibold text-[#202A23]">
                Water Harnessing:{' '}
              </strong>
              {researchContent.themeAlignment.harnessingConnection}
            </p>
          </div>

          <div className="mt-4 border-t border-[#202A23]/10 pt-3.5">
            <p className="text-xs font-semibold text-[#202A23]">
              Direct Experimental Scope
            </p>
            <ul className="mt-2 space-y-1 text-xs text-[#5B685E]">
              {researchContent.themeAlignment.inScopeItems.map((item) => (
                <li key={item}>· {item}</li>
              ))}
            </ul>
          </div>

          <p className="mt-4 rounded-lg bg-[#F8F6EF] p-3.5 text-xs leading-relaxed text-[#202A23]/85">
            {researchContent.themeAlignment.scopeBoundaryNote}
          </p>
        </aside>
      </div>

      {/* Problem Statement & Local Relevance */}
      <section
        aria-labelledby="problem-statement-heading"
        className="mt-16 border-t border-[#202A23]/12 pt-12"
      >
        <div className="max-w-3xl">
          <p className="text-xs font-medium text-[#285B3A]">
            02. Problem Statement
          </p>
          <h2
            id="problem-statement-heading"
            className="mt-1 font-serif text-3xl text-[#202A23]"
          >
            {researchContent.problemStatement.heading}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#5B685E]">
            {researchContent.problemStatement.summary}
          </p>
        </div>

        <StaggerGroup className="mt-8 grid gap-6 md:grid-cols-3">
          {researchContent.problemStatement.points.map((point, index) => (
            <StaggerItem key={point.title} hoverLift className="h-full">
              <article className="h-full rounded-xl border border-[#202A23]/12 bg-[#FFFFFF] p-6 transition-shadow duration-200 hover:shadow-md">
                <p className="font-mono text-xs text-[#285B3A]">
                  0{index + 1}
                </p>
                <h3 className="mt-2 font-serif text-xl text-[#202A23]">
                  {point.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#5B685E]">
                  {point.detail}
                </p>
              </article>
            </StaggerItem>
          ))}
        </StaggerGroup>

        <div className="mt-10">
          <EditorialFigure
            src={westBengalLandscape}
            alt="Editorial watercolor-and-ink landscape illustrating small-scale eastern Indian pulse and vegetable plots with gentle irrigation channels"
            plateNumber="Plate III · Regional Agricultural Context"
            title="Small-Scale Cultivation & Irrigation Stewardship"
            caption="Editorial landscape illustration reflecting small-scale eastern Indian kitchen gardens and pulse plots where practical, low-cost irrigation scheduling is most relevant. Conceptual artwork—not a field-site photograph."
            aspectClass="aspect-[16/9]"
          />
        </div>

        {/* Local Relevance & Why This Problem Matters */}
        <div className="mt-8 grid gap-6 lg:grid-cols-12">
          <div className="rounded-xl border border-[#202A23]/12 bg-[#E5F1E7]/50 p-6 sm:p-8 lg:col-span-7">
            <h3 className="font-serif text-2xl text-[#202A23]">
              {researchContent.localRelevance.heading}
            </h3>
            <div className="mt-3 space-y-3 text-sm leading-relaxed text-[#202A23]/85 sm:text-base">
              {researchContent.localRelevance.paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-[#202A23]/12 bg-[#FFFFFF] p-6 sm:p-8 lg:col-span-5">
            <h3 className="font-serif text-2xl text-[#202A23]">
              Why This Problem Matters
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-[#5B685E]">
              Efficient irrigation scheduling can contribute to:
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-[#202A23]">
              {researchContent.problemStatement.whyItMatters.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span
                    aria-hidden="true"
                    className="font-mono text-xs text-[#285B3A]"
                  >
                    —
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Literature Review */}
      <section
        id="literature-review"
        aria-labelledby="literature-review-heading"
        className="mt-16 scroll-mt-24 border-t border-[#202A23]/12 pt-12"
      >
        <div className="mb-8 max-w-3xl">
          <p className="text-xs font-medium text-[#285B3A]">
            03. Scientific Literature
          </p>
          <h2
            id="literature-review-heading"
            className="mt-1 font-serif text-3xl text-[#202A23]"
          >
            Literature Review
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#5B685E] sm:text-base">
            The study protocol is grounded in peer-reviewed Indian agronomic
            studies, international irrigation scheduling reviews, and official
            technical guidance. Only verified titles, authors, publication
            years, and DOIs or official institutional URLs are listed below.
          </p>
        </div>

        <LiteratureReviewSection />
      </section>

      {/* Research Gap */}
      <section
        aria-labelledby="research-gap-heading"
        className="mt-16 border-t border-[#202A23]/12 pt-12"
      >
        <p className="text-xs font-medium text-[#285B3A]">
          04. Positioning &amp; Scope
        </p>
        <h2
          id="research-gap-heading"
          className="mt-1 font-serif text-3xl text-[#202A23]"
        >
          {researchContent.researchGap.heading}
        </h2>

        <div className="mt-6 grid gap-6 md:grid-cols-2">
          <div className="rounded-xl border border-[#202A23]/12 bg-[#FFFFFF] p-6">
            <h3 className="font-serif text-xl text-[#202A23]">
              Established Scientific Basis
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[#5B685E]">
              {researchContent.researchGap.establishedContext}
            </p>
          </div>

          <div className="rounded-xl border border-[#285B3A]/25 bg-[#FFFFFF] p-6">
            <h3 className="font-serif text-xl text-[#285B3A]">
              Proposed Innovation &amp; Contribution
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[#5B685E]">
              {researchContent.researchGap.studentContribution}
            </p>
            <p className="mt-3 border-t border-[#202A23]/10 pt-3 text-xs leading-relaxed text-[#5B685E]">
              {researchContent.researchGap.practicalSignificance}
            </p>
          </div>
        </div>
      </section>

      {/* Objectives */}
      <section
        aria-labelledby="objectives-heading"
        className="mt-16 border-t border-[#202A23]/12 pt-12"
      >
        <p className="text-xs font-medium text-[#285B3A]">
          05. Measurable Goals
        </p>
        <h2
          id="objectives-heading"
          className="mt-1 font-serif text-3xl text-[#202A23]"
        >
          Research Objectives
        </h2>

        <StaggerGroup className="mt-6 space-y-3" staggerDelay={0.05}>
          {researchContent.objectives.map((objective, idx) => (
            <StaggerItem key={idx}>
              <div className="flex gap-4 rounded-xl border border-[#202A23]/12 bg-[#FFFFFF] p-5 transition-colors hover:border-[#285B3A]/35">
                <span className="font-mono text-sm font-semibold text-[#285B3A] tabular-nums">
                  {String(idx + 1).padStart(2, '0')}.
                </span>
                <p className="text-sm leading-relaxed text-[#202A23] sm:text-base">
                  {objective}
                </p>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </section>

      {/* Hypotheses */}
      <section
        aria-labelledby="hypothesis-heading"
        className="mt-16 pt-12"
      >
        <ScrollRule className="mb-12" />
        <p className="text-xs font-medium text-[#285B3A]">
          06. Testable Propositions
        </p>
        <h2
          id="hypothesis-heading"
          className="mt-1 font-serif text-3xl text-[#202A23]"
        >
          Research &amp; Null Hypotheses
        </h2>

        <StaggerGroup className="mt-6 grid gap-6 md:grid-cols-2">
          <StaggerItem hoverLift className="h-full">
            <article className="h-full rounded-xl border border-[#285B3A]/25 bg-[#FFFFFF] p-6 transition-shadow duration-200 hover:shadow-md sm:p-8">
              <p className="font-mono text-xs font-medium text-[#285B3A]">
                H1 · Research Hypothesis
              </p>
              <p className="mt-3 font-serif text-xl leading-relaxed text-[#202A23]">
                &ldquo;{researchContent.hypotheses.researchHypothesis}&rdquo;
              </p>
            </article>
          </StaggerItem>

          <StaggerItem hoverLift className="h-full">
            <article className="h-full rounded-xl border border-[#202A23]/12 bg-[#FFFFFF] p-6 transition-shadow duration-200 hover:shadow-md sm:p-8">
              <p className="font-mono text-xs font-medium text-[#5B685E]">
                H0 · Null Hypothesis
              </p>
              <p className="mt-3 font-serif text-xl leading-relaxed text-[#202A23]">
                &ldquo;{researchContent.hypotheses.nullHypothesis}&rdquo;
              </p>
            </article>
          </StaggerItem>
        </StaggerGroup>

        {/* Research Frequently Asked Questions (visible content synced with FAQPage schema) */}
        <section
          aria-labelledby="research-faq-heading"
          className="mt-16 border-t border-[#202A23]/12 pt-12"
        >
          <div className="max-w-3xl">
            <p className="text-xs font-medium text-[#285B3A]">
              07. Research Q&amp;A
            </p>
            <h2
              id="research-faq-heading"
              className="mt-1 font-serif text-3xl text-[#202A23]"
            >
              Frequently Asked Questions About Farm Origlena
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#5B685E]">
              Concise answers summarizing the study crop, soil-moisture
              irrigation method, NCSC 2026–2027 alignment, and pre-sowing data
              status.
            </p>
          </div>

          <dl className="mt-6 space-y-4">
            {RESEARCH_FAQS.map((faq) => (
              <div
                key={faq.question}
                className="rounded-xl border border-[#202A23]/12 bg-[#FFFFFF] p-6"
              >
                <dt className="font-serif text-xl text-[#202A23]">
                  {faq.question}
                </dt>
                <dd className="mt-2 text-sm leading-relaxed text-[#5B685E]">
                  {faq.answer}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-[#202A23]/12 bg-[#FFFFFF] p-6">
          <div>
            <p className="font-serif text-xl text-[#202A23]">
              Next: Experimental Design &amp; Controlled Variables
            </p>
            <p className="mt-1 text-sm text-[#5B685E]">
              Examine how Group A and Group B are structured, configured, and
              measured.
            </p>
          </div>
          <Link
            href="/experiment"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#285B3A] px-5 py-2.5 text-sm font-medium text-white whitespace-nowrap transition-colors hover:bg-[#1E462C]"
          >
            <span>View Experimental Design</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  );
}
