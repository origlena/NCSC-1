import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { LiteratureReviewSection } from '@/components/research-cards/LiteratureReviewSection';
import { researchContent } from '@/content/research';
import { researchConfig } from '@/lib/research-config';

export const metadata: Metadata = {
  title: 'Research Overview & Literature Review',
  description:
    'Research overview, NCSC theme alignment, problem statement, verified literature review, research gap, objectives, and hypotheses for the Farm Origlena study.',
};

export default function ResearchPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      {/* Page Header */}
      <header className="max-w-3xl border-b border-[#202A23]/12 pb-8">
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

      {/* Research Question Statement */}
      <section
        aria-labelledby="research-question-heading"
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

          <dl className="mt-5 space-y-4 border-y border-[#202A23]/10 py-4 text-sm">
            <div>
              <dt className="text-xs font-semibold text-[#5B685E]">
                Focal Theme
              </dt>
              <dd className="mt-1 font-serif text-lg text-[#285B3A]">
                {researchContent.themeAlignment.focalTheme}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-semibold text-[#5B685E]">
                Sub-theme
              </dt>
              <dd className="mt-1 font-serif text-lg text-[#202A23]">
                {researchContent.themeAlignment.subTheme}
              </dd>
            </div>
          </dl>

          <p className="mt-4 text-sm leading-relaxed text-[#5B685E]">
            {researchContent.themeAlignment.scopeClarification}
          </p>
          <p className="mt-3 rounded-lg bg-[#F8F6EF] p-3.5 text-xs leading-relaxed text-[#202A23]/85">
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

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {researchContent.problemStatement.points.map((point, index) => (
            <article
              key={point.title}
              className="rounded-xl border border-[#202A23]/12 bg-[#FFFFFF] p-6"
            >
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
          ))}
        </div>

        {/* Local Relevance */}
        <div className="mt-10 rounded-xl border border-[#202A23]/12 bg-[#E5F1E7]/50 p-6 sm:p-8">
          <h3 className="font-serif text-2xl text-[#202A23]">
            {researchContent.localRelevance.heading}
          </h3>
          <div className="mt-3 max-w-3xl space-y-3 text-sm leading-relaxed text-[#202A23]/85 sm:text-base">
            {researchContent.localRelevance.paragraphs.map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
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
              Student Research Contribution
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[#5B685E]">
              {researchContent.researchGap.studentContribution}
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

        <ol className="mt-6 space-y-3">
          {researchContent.objectives.map((objective, idx) => (
            <li
              key={idx}
              className="flex gap-4 rounded-xl border border-[#202A23]/12 bg-[#FFFFFF] p-5"
            >
              <span className="font-mono text-sm font-semibold text-[#285B3A] tabular-nums">
                {String(idx + 1).padStart(2, '0')}.
              </span>
              <p className="text-sm leading-relaxed text-[#202A23] sm:text-base">
                {objective}
              </p>
            </li>
          ))}
        </ol>
      </section>

      {/* Hypotheses */}
      <section
        aria-labelledby="hypothesis-heading"
        className="mt-16 border-t border-[#202A23]/12 pt-12"
      >
        <p className="text-xs font-medium text-[#285B3A]">
          06. Testable Propositions
        </p>
        <h2
          id="hypothesis-heading"
          className="mt-1 font-serif text-3xl text-[#202A23]"
        >
          Research &amp; Null Hypotheses
        </h2>

        <div className="mt-6 grid gap-6 md:grid-cols-2">
          <article className="rounded-xl border border-[#285B3A]/25 bg-[#FFFFFF] p-6 sm:p-8">
            <p className="font-mono text-xs font-medium text-[#285B3A]">
              H1 · Research Hypothesis
            </p>
            <p className="mt-3 font-serif text-xl leading-relaxed text-[#202A23]">
              &ldquo;{researchContent.hypotheses.researchHypothesis}&rdquo;
            </p>
          </article>

          <article className="rounded-xl border border-[#202A23]/12 bg-[#FFFFFF] p-6 sm:p-8">
            <p className="font-mono text-xs font-medium text-[#5B685E]">
              H0 · Null Hypothesis
            </p>
            <p className="mt-3 font-serif text-xl leading-relaxed text-[#202A23]">
              &ldquo;{researchContent.hypotheses.nullHypothesis}&rdquo;
            </p>
          </article>
        </div>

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
