import type { Metadata } from 'next';
import { ShieldCheck } from 'lucide-react';
import { ResourceLibrary } from '@/components/resource-cards/ResourceLibrary';
import { researchConfig } from '@/lib/research-config';

export const metadata: Metadata = {
  title: 'Resources, Reports & Official NCSC Links',
  description:
    'Downloadable research documents (when published), verified references, and official National Children’s Science Congress (NCSC) resources for Farm Origlena.',
};

export default function ResourcesPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      {/* Page Header */}
      <header className="max-w-3xl border-b border-[#202A23]/12 pb-8">
        <p className="text-xs font-medium text-[#285B3A]">
          Documentation Library · {researchConfig.status.label}
        </p>
        <h1 className="mt-2 font-serif text-4xl leading-tight text-[#202A23] sm:text-5xl">
          Resources &amp; References
        </h1>
        <p className="mt-3 text-base leading-relaxed text-[#5B685E] sm:text-lg">
          Central archive for the final NCSC report, abstract, research poster,
          methodology documentation, raw dataset exports, and official NCSC
          guidance.
        </p>
      </header>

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
    </div>
  );
}
