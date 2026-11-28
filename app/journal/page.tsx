import type { Metadata } from 'next';
import { JournalTimeline } from '@/components/journal/JournalTimeline';
import { HeroTextReveal, ScrollRule } from '@/components/motion/MotionPrimitives';
import { Breadcrumbs } from '@/components/seo/Breadcrumbs';
import { JsonLd } from '@/components/seo/JsonLd';
import { ResearchTimeline } from '@/components/timeline/ResearchTimeline';
import { journalEntries } from '@/content/journal';
import { researchConfig } from '@/lib/research-config';
import { buildBreadcrumbJsonLd, buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Research Journal & Experiment Log',
  description:
    'Follow the Farm Origlena student farm research timeline, calibration milestones, and transparent dated experiment progress log for NCSC 2026–2027.',
  pathname: '/journal',
  keywords: [
    'Farm Origlena research journal',
    'NCSC experiment progress log',
    'agricultural experiment field notebook',
    'student farm research updates',
  ],
});

const journalBreadcrumbs = [
  { name: 'Farm Origlena', pathname: '/' },
  { name: 'Research Journal', pathname: '/journal' },
];
const breadcrumbJsonLd = buildBreadcrumbJsonLd(journalBreadcrumbs);

export default function JournalPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <JsonLd data={breadcrumbJsonLd} />
      <Breadcrumbs items={journalBreadcrumbs} />
      {/* Page Header */}
      <HeroTextReveal>
        <header className="max-w-3xl pb-8">
          <p className="text-xs font-medium text-[#285B3A]">
            Experiment Documentation · {researchConfig.status.label}
          </p>
          <h1 className="mt-2 font-serif text-4xl leading-tight text-[#202A23] sm:text-5xl">
            Research Journal
          </h1>
          <p className="mt-3 text-base leading-relaxed text-[#5B685E] sm:text-lg">
            A transparent, chronological record of experimental milestones,
            calibration notes, field observations, and verified photographs as
            this study progresses.
          </p>
        </header>
      </HeroTextReveal>
      <ScrollRule />

      {/* Current Stage Snapshot */}
      <section aria-labelledby="stage-snapshot-heading" className="mt-10">
        <div className="mb-5 flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-medium text-[#285B3A]">
              01. Milestone Tracker
            </p>
            <h2
              id="stage-snapshot-heading"
              className="mt-1 font-serif text-2xl text-[#202A23]"
            >
              Current Research Stage Status
            </h2>
          </div>
          <p className="font-mono text-xs text-[#5B685E] tabular-nums">
            Published journal entries: {journalEntries.length}
          </p>
        </div>

        <ResearchTimeline />
      </section>

      {/* Chronological Entries */}
      <section
        aria-labelledby="entries-heading"
        className="mt-14 border-t border-[#202A23]/12 pt-12"
      >
        <div className="mb-6 max-w-3xl">
          <p className="text-xs font-medium text-[#285B3A]">
            02. Dated Documentation
          </p>
          <h2
            id="entries-heading"
            className="mt-1 font-serif text-3xl text-[#202A23]"
          >
            Chronological Research Entries
          </h2>
        </div>

        <JournalTimeline entries={journalEntries} />
      </section>
    </div>
  );
}
