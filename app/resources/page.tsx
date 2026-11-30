import type { Metadata } from 'next';
import { CheckSquare, ShieldCheck } from 'lucide-react';
import { HeroTextReveal, ScrollRule } from '@/components/motion/MotionPrimitives';
import { ResourceLibrary } from '@/components/resource-cards/ResourceLibrary';
import { Breadcrumbs } from '@/components/seo/Breadcrumbs';
import { JsonLd } from '@/components/seo/JsonLd';
import { SectionReveal } from '@/components/ui/SectionReveal';
import { researchContent } from '@/content/research';
import { researchConfig } from '@/lib/research-config';
import { buildBreadcrumbJsonLd, buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Resources, Project Abstract & NCSC Links',
  description:
    'Access the Farm Origlena project abstract, documentation archive, FAO irrigation scheduling handbook, and official DST NCSC 2026–27 guidebook links.',
  pathname: '/resources',
  keywords: [
    'NCSC 2026-27 activity guidebook',
    'FAO irrigation scheduling handbook',
    'Farm Origlena project abstract',
    'water conservation project report resources',
  ],
});

const resourcesBreadcrumbs = [
  { name: 'Farm Origlena', pathname: '/' },
  { name: 'Resources & References', pathname: '/resources' },
];
const breadcrumbJsonLd = buildBreadcrumbJsonLd(resourcesBreadcrumbs);

export default function ResourcesPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <JsonLd data={breadcrumbJsonLd} />
      <Breadcrumbs items={resourcesBreadcrumbs} />
      {/* Page Header */}
      <HeroTextReveal>
        <header className="max-w-3xl pb-8">
          <p className="text-xs font-medium text-[#285B3A]">
            Documentation Library · {researchConfig.project.academicSession} ·{' '}
            {researchConfig.status.label}
          </p>
          <h1 className="mt-2 font-serif text-4xl leading-tight text-[#202A23] sm:text-5xl">
            Resources &amp; References
          </h1>
          <p className="mt-3 text-base leading-relaxed text-[#5B685E] sm:text-lg">
            Central archive for the NCSC 2026–27 project report, project abstract,
            research poster, methodology documentation, measurement dataset, and
            official DST / FAO technical guidance.
          </p>
        </header>
      </HeroTextReveal>
      <ScrollRule />

      {/* Independent Website Clarification */}
      <div className="mt-8 rounded-xl border border-[#202A23]/12 bg-[#FFFFFF] p-5 text-sm leading-relaxed text-[#5B685E]">
        <div className="flex items-start gap-3">
          <ShieldCheck
            className="mt-0.5 h-5 w-5 shrink-0 text-[#285B3A]"
            aria-hidden="true"
          />
          <div>
            <p className="font-semibold text-[#202A23]">
              Document Availability &amp; Official Portal Notice
            </p>
            <p className="mt-1">
              Download buttons appear strictly when the corresponding verified
              file exists in the repository. Items awaiting completion of the
              controlled experiment remain clearly marked as pending. This
              website is an independent student documentation site for{' '}
              <strong className="font-semibold text-[#202A23]">
                Farm Origlena
              </strong>{' '}
              and is not an official National Children&apos;s Science Congress
              (NCSC) submission portal.
            </p>
          </div>
        </div>
      </div>

      {/* Resource Cards */}
      <section aria-label="Research resource library" className="mt-10">
        <ResourceLibrary />
      </section>

      {/* Project Abstract & Provisional Conclusion */}
      <SectionReveal>
        <section
          id="project-abstract"
          aria-labelledby="abstract-heading"
          data-ai-summary="true"
          className="mt-16 scroll-mt-24 pt-12"
        >
          <ScrollRule className="mb-12" />
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="rounded-xl border border-[#202A23]/12 bg-[#FFFFFF] p-6 sm:p-8 lg:col-span-7">
            <p className="text-xs font-medium text-[#285B3A]">
              Section 14.1 · Report Summary
            </p>
            <h2
              id="abstract-heading"
              className="mt-1 font-serif text-3xl text-[#202A23]"
            >
              Project Abstract
            </h2>
            <div className="mt-4 space-y-3.5 text-sm leading-relaxed text-[#5B685E] sm:text-base">
              {researchContent.abstractAndConclusion.abstractParagraphs.map(
                (paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                )
              )}
            </div>
            <div className="mt-6 border-t border-[#202A23]/10 pt-5">
              <p className="text-xs font-semibold text-[#202A23]">
                Provisional Conclusion
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-[#5B685E]">
                {researchContent.abstractAndConclusion.provisionalConclusion}
              </p>
            </div>
          </div>

          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-xl border border-[#202A23]/12 bg-[#FFFFFF] p-6 sm:p-7">
              <p className="text-xs font-medium text-[#285B3A]">
                Section 15.3 · Archive Protocol
              </p>
              <h3 className="mt-1 font-serif text-2xl text-[#202A23]">
                Research Documentation Record
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[#5B685E]">
                Documents maintained as part of the verified project record:
              </p>
              <ul className="mt-4 space-y-2 text-sm text-[#202A23]">
                {researchConfig.documentationChecklist.map((doc) => (
                  <li key={doc} className="flex items-start gap-2.5">
                    <CheckSquare
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#285B3A]"
                      aria-hidden="true"
                    />
                    <span>{doc}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-[#202A23]/12 bg-[#E5F1E7]/50 p-6">
              <h3 className="font-serif text-xl text-[#202A23]">
                Potential Educational &amp; Practical Impact
              </h3>
              <ul className="mt-3 grid gap-1.5 text-xs text-[#202A23]/85 sm:grid-cols-2">
                {researchContent.abstractAndConclusion.potentialImpact.map(
                  (impact) => (
                    <li key={impact}>· {impact}</li>
                  )
                )}
              </ul>
            </div>
          </div>
        </div>
      </section>
      </SectionReveal>
    </div>
  );
}
