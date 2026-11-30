import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ArrowRight,
  BookOpen,
  ClipboardList,
  Database,
  FlaskConical,
  HelpCircle,
} from 'lucide-react';
import { SoilWaterCycleDiagram } from '@/components/diagrams/SoilWaterCycleDiagram';
import { HeroIllustration } from '@/components/hero/HeroIllustration';
import {
  HeroTextReveal,
  StaggerGroup,
  StaggerItem,
} from '@/components/motion/MotionPrimitives';
import { ScrollSoilStory } from '@/components/motion/ScrollSoilStory';
import { AtAGlanceCards } from '@/components/research-cards/AtAGlanceCards';
import { GroupComparisonVisual } from '@/components/research-cards/GroupComparisonVisual';
import { ResearchTimeline } from '@/components/timeline/ResearchTimeline';
import { JsonLd } from '@/components/seo/JsonLd';
import { EditorialFigure } from '@/components/ui/EditorialFigure';
import { SectionReveal } from '@/components/ui/SectionReveal';
import { journalEntries } from '@/content/journal';
import { researchConfig } from '@/lib/research-config';
import {
  SEO_KEYWORDS,
  buildPageMetadata,
  buildWebPageJsonLd,
} from '@/lib/seo';
import soilMoisturePlate from '@/src/assets/images/soil_moisture_profile_plate_1795846275884.jpg';

const homeBaseMeta = buildPageMetadata({
  title: 'Farm Origlena — Soil-Moisture Farm Irrigation Research',
  description:
    'Farm Origlena is a student-led NCSC 2026–2027 smart farm study testing soil-moisture-informed irrigation for water conservation in mung bean (Vigna radiata).',
  pathname: '/',
  keywords: [
    ...SEO_KEYWORDS.branded,
    ...SEO_KEYWORDS.farmCore,
    ...SEO_KEYWORDS.commonSearch.slice(0, 6),
  ],
});

export const metadata: Metadata = {
  ...homeBaseMeta,
  title: {
    absolute: 'Farm Origlena — Soil-Moisture Farm Irrigation Research',
  },
};

const RESEARCH_HIGHLIGHTS = [
  {
    title: 'Research Question',
    description:
      'Explore the formal inquiry, NCSC theme alignment, verified literature synthesis, and testable hypotheses.',
    href: '/research',
    icon: HelpCircle,
    cta: 'Read Research Overview',
  },
  {
    title: 'Experimental Design',
    description:
      'Review the proposed two-group controlled pot layout, replicate configuration, and schematic workflow.',
    href: '/experiment',
    icon: FlaskConical,
    cta: 'Inspect Setup',
  },
  {
    title: 'Methodology',
    description:
      'Follow the 9-step protocol, proposed materials checklist, and 8 controlled experimental variables.',
    href: '/experiment#methodology',
    icon: ClipboardList,
    cta: 'View Methodology',
  },
  {
    title: 'Data Collection',
    description:
      'Inspect the measurement tables, water-reduction calculation rules, and real-data chart architecture.',
    href: '/data',
    icon: Database,
    cta: 'Open Data Framework',
  },
  {
    title: 'Research Journal',
    description:
      'Track transparent, dated project progress and field observations as the controlled trial unfolds.',
    href: '/journal',
    icon: BookOpen,
    cta: 'View Research Journal',
  },
] as const;

const homeWebPageJsonLd = buildWebPageJsonLd({
  name: 'Farm Origlena — Soil-Moisture Farm Irrigation Research',
  description:
    'Farm Origlena is a student-led NCSC 2026–2027 smart farm study by Jarjish Alam (Class X, PM SHRI Jawahar Navodaya Vidyalaya, Dakshin Dinajpur) testing soil-moisture-informed irrigation in mung bean (Vigna radiata).',
  pathname: '/',
});

export default function HomePage() {
  const latestEntries = journalEntries.slice(0, 3);

  return (
    <div>
      <JsonLd data={homeWebPageJsonLd} />
      {/* Section A — Hero */}
      <section className="mx-auto max-w-6xl px-4 pb-16 pt-12 sm:px-6 sm:pt-16 lg:px-8 lg:pb-20 lg:pt-20">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <HeroTextReveal delay={0}>
              <p className="text-xs font-medium tracking-wide text-[#5B685E]">
                {researchConfig.brand.name} · {researchConfig.project.context}
              </p>
            </HeroTextReveal>

            <HeroTextReveal delay={0.07}>
              <h1 className="mt-4 font-serif text-4xl leading-[1.12] tracking-tight text-[#285B3A] sm:text-5xl lg:text-[3.35rem]">
                Can We Irrigate Smarter, Using Less Water?
              </h1>
            </HeroTextReveal>

            <HeroTextReveal delay={0.14}>
              <p
                data-ai-summary="true"
                className="mt-5 max-w-xl text-base leading-relaxed text-[#202A23]/85 sm:text-lg"
              >
                A controlled study by Farm Origlena investigating whether
                soil-moisture-informed irrigation can reduce water supplied while
                maintaining comparable mung bean growth.
              </p>
            </HeroTextReveal>

            <HeroTextReveal delay={0.21}>
              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <Link
                  href="/research"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#285B3A] px-6 py-3 text-sm font-medium text-white whitespace-nowrap transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1E462C] hover:shadow-sm"
                >
                  <span>Explore the Research</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>

                <Link
                  href="/experiment"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-[#285B3A] bg-white px-6 py-3 text-sm font-medium text-[#285B3A] whitespace-nowrap transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#E5F1E7]"
                >
                  <span>View Experimental Design</span>
                </Link>
              </div>
            </HeroTextReveal>

            <HeroTextReveal delay={0.28}>
              <div
                data-ai-summary="true"
                className="mt-8 border-t border-[#202A23]/12 pt-5 text-xs leading-relaxed text-[#5B685E]"
              >
                <p>
                  <span className="font-semibold text-[#202A23]">Project Title:</span>{' '}
                  {researchConfig.project.title}
                </p>
                <p className="mt-1">
                  <span className="font-semibold text-[#202A23]">Focal Theme:</span>{' '}
                  {researchConfig.project.focalTheme} ·{' '}
                  <span className="font-semibold text-[#202A23]">Sub-theme:</span>{' '}
                  {researchConfig.project.subTheme}
                </p>
                <p className="mt-1">
                  <span className="font-semibold text-[#202A23]">Researcher:</span>{' '}
                  {researchConfig.people.researcher.name} (
                  {researchConfig.people.researcher.classLevel}) ·{' '}
                  <span className="font-semibold text-[#202A23]">Guide / Mentor:</span>{' '}
                  {researchConfig.people.mentor.name} ·{' '}
                  {researchConfig.people.researcher.institution}
                </p>
              </div>
            </HeroTextReveal>
          </div>

          <div className="lg:col-span-6">
            <HeroIllustration />
          </div>
        </div>
      </section>

      {/* Section B — Research at a Glance */}
      <AtAGlanceCards />

      {/* Section B2 — Scroll-Scrubbed Soil-Water Physics Story */}
      <ScrollSoilStory />

      {/* Section C — The Research Problem */}
      <SectionReveal>
        <section
          aria-labelledby="research-problem-heading"
          className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20"
        >
          <div className="max-w-3xl">
            <p className="text-xs font-medium text-[#285B3A]">
              01. The Research Problem
            </p>
            <h2
              id="research-problem-heading"
              className="mt-2 font-serif text-3xl text-[#202A23] sm:text-4xl"
            >
              Fixed Schedules Do Not Measure Soil Moisture
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#5B685E]">
              Watering plants strictly on a fixed calendar schedule assumes that
              soil loses moisture at the same rate every day. In reality,
              temperature, sunlight, humidity, and plant stage constantly shift
              root-zone drying rates. This controlled pot study directly compares{' '}
              <strong className="font-semibold text-[#202A23]">
                total water supplied (mL)
              </strong>{' '}
              and{' '}
              <strong className="font-semibold text-[#202A23]">
                observed mung bean plant growth
              </strong>{' '}
              between two irrigation rules.
            </p>
          </div>

          <div className="mt-10">
            <GroupComparisonVisual />
          </div>

          <div className="mt-10 grid gap-8">
            <EditorialFigure
              src={soilMoisturePlate}
              alt="Illustrative botanical cross-section showing topsoil, active mung bean root zone, subsoil, and pale blue moisture wetting front"
              plateNumber="Plate I · Conceptual Cross-Section"
              title="Soil Horizon & Root-Zone Wetting Profile"
              caption="Illustrative botanical cross-section showing topsoil, active root zone, and subsoil moisture distribution. Conceptual reference visual—not an observed trial measurement."
              aspectClass="aspect-[16/9]"
            />

            <SoilWaterCycleDiagram />
          </div>
        </section>
      </SectionReveal>

      {/* Section D — Research Journey */}
      <SectionReveal>
        <section
          aria-labelledby="research-journey-heading"
          className="border-y border-[#202A23]/10 bg-[#FFFFFF]"
        >
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div className="max-w-2xl">
                <p className="text-xs font-medium text-[#285B3A]">
                  02. Research Journey
                </p>
                <h2
                  id="research-journey-heading"
                  className="mt-2 font-serif text-3xl text-[#202A23] sm:text-4xl"
                >
                  Transparent Stage-by-Stage Progress
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#5B685E]">
                  Only verified milestones completed to date are marked complete.
                  Experimental setup, data collection, quantitative analysis, and
                  conclusions remain transparently pending until measurements are
                  conducted.
                </p>
              </div>
              <Link
                href="/journal"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#285B3A] whitespace-nowrap hover:underline"
              >
                <span>Open Research Journal</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="mt-10">
              <ResearchTimeline />
            </div>
          </div>
        </section>
      </SectionReveal>

      {/* Section E — Research Highlights */}
      <SectionReveal>
        <section
          aria-labelledby="research-highlights-heading"
          className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20"
        >
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-[#285B3A]">
              03. Research Highlights
            </p>
            <h2
              id="research-highlights-heading"
              className="mt-2 font-serif text-3xl text-[#202A23] sm:text-4xl"
            >
              Navigate the Scientific Documentation
            </h2>
          </div>

          <StaggerGroup className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {RESEARCH_HIGHLIGHTS.map((card) => {
              const Icon = card.icon;
              return (
                <StaggerItem key={card.title} hoverLift className="h-full">
                  <Link
                    href={card.href}
                    className="group flex h-full flex-col justify-between rounded-xl border border-[#202A23]/12 bg-[#FFFFFF] p-6 transition-all duration-200 hover:border-[#285B3A]/45 hover:shadow-md"
                  >
                    <div>
                      <div
                        className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#E5F1E7] text-[#285B3A] transition-transform duration-200 group-hover:scale-105"
                        aria-hidden="true"
                      >
                        <Icon className="h-5 w-5" />
                      </div>
                      <h3 className="mt-4 font-serif text-2xl text-[#202A23] group-hover:text-[#285B3A]">
                        {card.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#5B685E]">
                        {card.description}
                      </p>
                    </div>

                    <div className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-[#285B3A]">
                      <span>{card.cta}</span>
                      <ArrowRight
                        className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </div>
                  </Link>
                </StaggerItem>
              );
            })}
          </StaggerGroup>
        </section>
      </SectionReveal>

      {/* Section F — Latest Research Updates */}
      <SectionReveal>
        <section
          aria-labelledby="latest-updates-heading"
          className="border-t border-[#202A23]/10 bg-[#E5F1E7]/45"
        >
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-xs font-medium text-[#285B3A]">
                  04. Latest Research Updates
                </p>
                <h2
                  id="latest-updates-heading"
                  className="mt-2 font-serif text-3xl text-[#202A23] sm:text-4xl"
                >
                  Experiment Documentation Log
                </h2>
              </div>
              <Link
                href="/journal"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#285B3A] whitespace-nowrap hover:underline"
              >
                <span>View Full Journal</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            {latestEntries.length === 0 ? (
              <div className="mt-8 rounded-xl border border-[#202A23]/12 bg-[#FFFFFF] p-8 sm:p-10">
                <p className="font-serif text-xl text-[#202A23]">
                  Research documentation will appear here as the experiment
                  progresses.
                </p>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#5B685E]">
                  No field or pot-trial dates have been recorded yet. Verified
                  entries—including pot preparation, sowing date, sensor
                  calibration, and scheduled measurements—will be published in
                  chronological order once conducted.
                </p>
              </div>
            ) : (
              <div className="mt-8 grid gap-6 md:grid-cols-3">
                {latestEntries.map((entry) => (
                  <article
                    key={entry.id}
                    className="rounded-xl border border-[#202A23]/12 bg-[#FFFFFF] p-6"
                  >
                    <div className="flex items-center gap-2 text-xs text-[#5B685E]">
                      <time dateTime={entry.date} className="font-mono tabular-nums">
                        {entry.date}
                      </time>
                      <span aria-hidden="true">·</span>
                      <span className="text-[#285B3A]">{entry.stage}</span>
                    </div>
                    <h3 className="mt-2 font-serif text-xl text-[#202A23]">
                      {entry.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#5B685E]">
                      {entry.description}
                    </p>
                  </article>
                ))}
              </div>
            )}
          </div>
        </section>
      </SectionReveal>
    </div>
  );
}
