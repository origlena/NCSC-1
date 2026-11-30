import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ArrowRight,
  CheckCircle2,
  GraduationCap,
  Mail,
  Sprout,
  User,
} from 'lucide-react';
import {
  HeroTextReveal,
  ScrollRule,
  StaggerGroup,
  StaggerItem,
} from '@/components/motion/MotionPrimitives';
import { Breadcrumbs } from '@/components/seo/Breadcrumbs';
import { JsonLd } from '@/components/seo/JsonLd';
import { EditorialFigure } from '@/components/ui/EditorialFigure';
import { researchContent } from '@/content/research';
import { researchConfig } from '@/lib/research-config';
import {
  buildAboutProfileJsonLd,
  buildBreadcrumbJsonLd,
  buildPageMetadata,
} from '@/lib/seo';
import westBengalLandscape from '@/src/assets/images/west_bengal_agriculture_landscape_1795846278520.jpg';

const aboutBaseMeta = buildPageMetadata({
  title: 'About Farm Origlena — Student Farm Research',
  description:
    'Meet Farm Origlena student researcher Jarjish Alam (Class X) and mentor Arnab Poddar at PM SHRI Jawahar Navodaya Vidyalaya, Dakshin Dinajpur—NCSC 2026–2027.',
  pathname: '/about',
  keywords: [
    'About Farm Origlena',
    'Jarjish Alam',
    'Arnab Poddar',
    'PM SHRI Jawahar Navodaya Vidyalaya Dakshin Dinajpur',
    'West Bengal student agricultural research',
    'smart farm research initiative India',
  ],
});

export const metadata: Metadata = {
  ...aboutBaseMeta,
  title: {
    absolute: 'About Farm Origlena — Student Farm Research Initiative',
  },
};

const aboutBreadcrumbs = [
  { name: 'Farm Origlena', pathname: '/' },
  { name: 'About Farm Origlena', pathname: '/about' },
];
const breadcrumbJsonLd = buildBreadcrumbJsonLd(aboutBreadcrumbs);
const profilePageJsonLd = buildAboutProfileJsonLd();

export default function AboutPage() {
  const { researcher, mentor } = researchConfig.people;

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <JsonLd data={breadcrumbJsonLd} />
      <JsonLd data={profilePageJsonLd} />
      <Breadcrumbs items={aboutBreadcrumbs} />
      {/* Page Header */}
      <HeroTextReveal>
        <header className="max-w-3xl pb-8">
          <p className="text-xs font-medium text-[#285B3A]">
            About the Initiative
          </p>
          <h1 className="mt-2 font-serif text-4xl leading-tight text-[#202A23] sm:text-5xl">
            About {researchConfig.brand.name}
          </h1>
          <p
            data-ai-summary="true"
            className="mt-4 text-base leading-relaxed text-[#202A23]/85 sm:text-lg"
          >
            {researchConfig.brand.initiativeSummary}
          </p>
        </header>
      </HeroTextReveal>
      <ScrollRule />

      {/* Regional Context Plate */}
      <div className="mt-10">
        <EditorialFigure
          src={westBengalLandscape}
          alt="Calm editorial watercolor-and-ink landscape illustrating small-scale eastern Indian pulse and vegetable plots"
          plateNumber="Plate · Farm Origlena Initiative"
          title="Rooted in Practical, Small-Scale Water Conservation"
          caption="Editorial illustration representing the eastern Indian agricultural context inspiring this student-led NCSC study in Dakshin Dinajpur, West Bengal. Conceptual artwork—not an experimental photograph."
          aspectClass="aspect-[16/9]"
          priority
        />
      </div>

      {/* Initiative Overview & Research Motivation */}
      <div className="mt-12 grid gap-10 lg:grid-cols-12">
        <section
          aria-labelledby="motivation-heading"
          className="lg:col-span-7"
        >
          <p className="text-xs font-medium text-[#285B3A]">
            01. Research Motivation
          </p>
          <h2
            id="motivation-heading"
            className="mt-1 font-serif text-3xl text-[#202A23]"
          >
            Why We Study Practical Irrigation Habits
          </h2>

          <div className="mt-4 space-y-4 text-sm leading-relaxed text-[#5B685E] sm:text-base">
            {researchContent.about.motivation.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>
        </section>

        <aside
          aria-labelledby="current-focus-heading"
          className="rounded-xl border border-[#285B3A]/20 bg-[#FFFFFF] p-6 sm:p-7 lg:col-span-5"
        >
          <div className="flex items-center gap-2 text-xs font-medium text-[#285B3A]">
            <Sprout className="h-4 w-4" aria-hidden="true" />
            <span>Current Project Focus</span>
          </div>
          <h2
            id="current-focus-heading"
            className="mt-2 font-serif text-2xl text-[#202A23]"
          >
            {researchConfig.project.title}
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-[#5B685E]">
            {researchConfig.project.subtitle}
          </p>

          <dl className="mt-5 space-y-2.5 border-t border-[#202A23]/10 pt-4 text-xs text-[#5B685E]">
            <div className="flex justify-between gap-4">
              <dt className="font-semibold text-[#202A23]">Programme</dt>
              <dd className="text-right">{researchConfig.project.context}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="font-semibold text-[#202A23]">Academic Session</dt>
              <dd className="text-right font-mono tabular-nums">
                {researchConfig.project.academicSession}
              </dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="font-semibold text-[#202A23]">Study Crop</dt>
              <dd className="text-right">
                {researchConfig.project.studyCropCommon} (
                <em>{researchConfig.project.studyCropScientific}</em>)
              </dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="font-semibold text-[#202A23]">Current Status</dt>
              <dd className="text-right text-[#285B3A] font-medium">
                {researchConfig.status.label}
              </dd>
            </div>
          </dl>

          <div className="mt-6">
            <Link
              href="/research"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#285B3A] hover:underline"
            >
              <span>Read Full Research Overview</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </aside>
      </div>

      {/* Researcher & Mentor Sections */}
      <section
        aria-labelledby="people-heading"
        className="mt-16 border-t border-[#202A23]/12 pt-12"
      >
        <div className="max-w-3xl">
          <p className="text-xs font-medium text-[#285B3A]">
            02. Project Team &amp; Guidance
          </p>
          <h2
            id="people-heading"
            className="mt-1 font-serif text-3xl text-[#202A23]"
          >
            Student Researcher &amp; Mentor Acknowledgement
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[#5B685E]">
            Student researcher and guidance details are maintained in{' '}
            <code className="font-mono text-xs text-[#202A23]">
              lib/research-config.ts
            </code>
            . Personal phone numbers, home addresses, and student roll numbers
            are intentionally omitted from public web pages.
          </p>
        </div>

        <StaggerGroup className="mt-8 grid gap-6 md:grid-cols-2">
          {/* Student Researcher Card */}
          <StaggerItem hoverLift className="h-full">
            <article className="h-full rounded-xl border border-[#202A23]/12 bg-[#FFFFFF] p-6 transition-shadow duration-200 hover:shadow-md sm:p-8">
              <div className="flex items-center gap-3">
                <div
                  className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#E5F1E7] text-[#285B3A]"
                  aria-hidden="true"
                >
                  <User className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-medium text-[#285B3A]">
                    {researcher.roleLabel}
                  </p>
                  <h3 className="font-serif text-xl text-[#202A23]">
                    {researcher.name}
                  </h3>
                </div>
              </div>

              <dl className="mt-5 space-y-2 border-t border-[#202A23]/10 pt-4 text-sm text-[#5B685E]">
                <div>
                  <dt className="inline font-semibold text-[#202A23]">
                    Class &amp; Session:{' '}
                  </dt>
                  <dd className="inline">{researcher.academicLevel}</dd>
                </div>
                <div>
                  <dt className="inline font-semibold text-[#202A23]">
                    School / Affiliation:{' '}
                  </dt>
                  <dd className="inline">{researcher.institution}</dd>
                </div>
                <div>
                  <dt className="inline font-semibold text-[#202A23]">
                    District &amp; Region:{' '}
                  </dt>
                  <dd className="inline">{researcher.location}</dd>
                </div>
                {researcher.email && (
                  <div className="pt-1">
                    <dt className="inline font-semibold text-[#202A23]">
                      Research Contact:{' '}
                    </dt>
                    <dd className="inline">
                      <a
                        href={`mailto:${researcher.email}`}
                        className="inline-flex items-center gap-1.5 font-mono text-xs text-[#285B3A] hover:underline"
                      >
                        <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{researcher.email}</span>
                      </a>
                    </dd>
                  </div>
                )}
              </dl>

              <p className="mt-4 text-sm leading-relaxed text-[#5B685E]">
                {researcher.note}
              </p>
            </article>
          </StaggerItem>

          {/* Guide / Mentor Acknowledgement Card */}
          <StaggerItem hoverLift className="h-full">
            <article className="h-full rounded-xl border border-[#202A23]/12 bg-[#FFFFFF] p-6 transition-shadow duration-200 hover:shadow-md sm:p-8">
              <div className="flex items-center gap-3">
                <div
                  className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#DCECF0] text-[#285B3A]"
                  aria-hidden="true"
                >
                  <GraduationCap className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-medium text-[#285B3A]">
                    {mentor.roleLabel}
                  </p>
                  <h3 className="font-serif text-xl text-[#202A23]">
                    {mentor.name}
                  </h3>
                </div>
              </div>

              <dl className="mt-5 space-y-2 border-t border-[#202A23]/10 pt-4 text-sm text-[#5B685E]">
                <div>
                  <dt className="inline font-semibold text-[#202A23]">
                    School / Affiliation:{' '}
                  </dt>
                  <dd className="inline">{mentor.institution}</dd>
                </div>
                <div>
                  <dt className="inline font-semibold text-[#202A23]">
                    Role:{' '}
                  </dt>
                  <dd className="inline">{mentor.academicLevel}</dd>
                </div>
                <div>
                  <dt className="inline font-semibold text-[#202A23]">
                    Region:{' '}
                  </dt>
                  <dd className="inline">{mentor.location}</dd>
                </div>
              </dl>

              <p className="mt-4 text-sm leading-relaxed text-[#5B685E]">
                {mentor.note}
              </p>
            </article>
          </StaggerItem>
        </StaggerGroup>
      </section>

      {/* Structured Entity Fact Sheet for Search & AI Extraction */}
      <section
        aria-labelledby="fact-sheet-heading"
        data-ai-summary="true"
        className="mt-16 border-t border-[#202A23]/12 pt-12"
      >
        <div className="rounded-xl border border-[#202A23]/12 bg-[#FFFFFF] p-6 sm:p-8">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-medium text-[#285B3A]">
                03. Structured Project Profile
              </p>
              <h2
                id="fact-sheet-heading"
                className="mt-1 font-serif text-3xl text-[#202A23]"
              >
                Canonical Research &amp; Identity Fact Sheet
              </h2>
            </div>
            <div className="flex flex-wrap items-center gap-3 text-xs font-mono">
              <a
                href="/llms.txt"
                className="rounded border border-[#285B3A]/25 bg-[#F8F6EF] px-2.5 py-1 text-[#285B3A] hover:bg-[#E5F1E7]"
              >
                /llms.txt
              </a>
              <a
                href="/llms-full.txt"
                className="rounded border border-[#285B3A]/25 bg-[#F8F6EF] px-2.5 py-1 text-[#285B3A] hover:bg-[#E5F1E7]"
              >
                /llms-full.txt
              </a>
              <a
                href="/api/ai-context"
                className="rounded border border-[#285B3A]/25 bg-[#F8F6EF] px-2.5 py-1 text-[#285B3A] hover:bg-[#E5F1E7]"
              >
                /api/ai-context
              </a>
            </div>
          </div>

          <dl className="mt-6 grid gap-4 border-t border-[#202A23]/10 pt-6 text-sm sm:grid-cols-2 lg:grid-cols-3">
            <div className="rounded-lg border border-[#202A23]/10 bg-[#F8F6EF]/60 p-4">
              <dt className="text-xs font-semibold uppercase tracking-wider text-[#5B685E]">
                Research Initiative
              </dt>
              <dd className="mt-1 font-medium text-[#202A23]">
                {researchConfig.brand.name}
              </dd>
            </div>
            <div className="rounded-lg border border-[#202A23]/10 bg-[#F8F6EF]/60 p-4">
              <dt className="text-xs font-semibold uppercase tracking-wider text-[#5B685E]">
                Student Researcher
              </dt>
              <dd className="mt-1 font-medium text-[#202A23]">
                {researcher.name} ({researcher.classLevel})
              </dd>
            </div>
            <div className="rounded-lg border border-[#202A23]/10 bg-[#F8F6EF]/60 p-4">
              <dt className="text-xs font-semibold uppercase tracking-wider text-[#5B685E]">
                Research Guide / Mentor
              </dt>
              <dd className="mt-1 font-medium text-[#202A23]">
                {mentor.name} ({mentor.academicLevel})
              </dd>
            </div>
            <div className="rounded-lg border border-[#202A23]/10 bg-[#F8F6EF]/60 p-4">
              <dt className="text-xs font-semibold uppercase tracking-wider text-[#5B685E]">
                School / Institution
              </dt>
              <dd className="mt-1 font-medium text-[#202A23]">
                {researcher.institution}
              </dd>
            </div>
            <div className="rounded-lg border border-[#202A23]/10 bg-[#F8F6EF]/60 p-4">
              <dt className="text-xs font-semibold uppercase tracking-wider text-[#5B685E]">
                District &amp; State
              </dt>
              <dd className="mt-1 font-medium text-[#202A23]">
                {researcher.location}
              </dd>
            </div>
            <div className="rounded-lg border border-[#202A23]/10 bg-[#F8F6EF]/60 p-4">
              <dt className="text-xs font-semibold uppercase tracking-wider text-[#5B685E]">
                Official Contact Email
              </dt>
              <dd className="mt-1 font-mono text-xs font-medium text-[#285B3A]">
                <a
                  href={`mailto:${researchConfig.brand.contactEmail}`}
                  className="hover:underline"
                >
                  {researchConfig.brand.contactEmail}
                </a>
              </dd>
            </div>
            <div className="rounded-lg border border-[#202A23]/10 bg-[#F8F6EF]/60 p-4 sm:col-span-2">
              <dt className="text-xs font-semibold uppercase tracking-wider text-[#5B685E]">
                Project Title &amp; Study Crop
              </dt>
              <dd className="mt-1 font-medium text-[#202A23]">
                {researchConfig.project.title} —{' '}
                {researchConfig.project.studyCropCommon} (
                <em>{researchConfig.project.studyCropScientific}</em>)
              </dd>
            </div>
            <div className="rounded-lg border border-[#202A23]/10 bg-[#F8F6EF]/60 p-4">
              <dt className="text-xs font-semibold uppercase tracking-wider text-[#5B685E]">
                Programme &amp; Session
              </dt>
              <dd className="mt-1 font-medium text-[#202A23]">
                {researchConfig.project.context} ({researchConfig.project.academicSession})
              </dd>
            </div>
          </dl>
        </div>
      </section>

      {/* Scientific Integrity & Acknowledgements */}
      <section
        aria-labelledby="integrity-heading"
        className="mt-16 border-t border-[#202A23]/12 pt-12"
      >
        <div className="rounded-xl border border-[#202A23]/12 bg-[#E5F1E7]/50 p-6 sm:p-8">
          <p className="text-xs font-medium text-[#285B3A]">
            04. Scientific Transparency Standards
          </p>
          <h2
            id="integrity-heading"
            className="mt-1 font-serif text-3xl text-[#202A23]"
          >
            Commitments &amp; Acknowledgements
          </h2>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[#202A23]/85">
            Farm Origlena operates as an independent student science initiative.
            No external institutional partnerships, awards, publications, or
            certifications are claimed. We gratefully acknowledge open-access
            agricultural research published by ICAR, FAO, and peer-reviewed
            water-management researchers whose public technical guides inform
            our experimental design.
          </p>

          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {researchContent.about.scientificIntegrityPrinciples.map(
              (principle) => (
                <li
                  key={principle}
                  className="flex items-start gap-2.5 rounded-lg border border-[#202A23]/10 bg-[#FFFFFF] p-4 text-sm text-[#202A23]"
                >
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#285B3A]"
                    aria-hidden="true"
                  />
                  <span className="leading-relaxed">{principle}</span>
                </li>
              )
            )}
          </ul>

          <blockquote className="mt-8 border-t border-[#202A23]/12 pt-6 text-center">
            <p className="font-serif text-xl italic leading-relaxed text-[#285B3A] sm:text-2xl">
              &ldquo;{researchConfig.brand.finalStatement}&rdquo;
            </p>
            <footer className="mt-2 text-xs text-[#5B685E]">
              {researchConfig.brand.name} · NCSC {researchConfig.project.academicSession}
            </footer>
          </blockquote>
        </div>
      </section>
    </div>
  );
}
