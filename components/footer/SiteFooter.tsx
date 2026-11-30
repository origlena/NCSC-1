import Link from 'next/link';
import { researchConfig } from '@/lib/research-config';

export function SiteFooter() {
  return (
    <footer className="border-t border-[#202A23]/12 bg-[#FFFFFF]">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          {/* Identity and project hierarchy */}
          <div className="md:col-span-5">
            <Link
              href="/"
              className="font-serif text-2xl text-[#285B3A] transition-opacity hover:opacity-85"
            >
              {researchConfig.brand.name}
            </Link>
            <p className="mt-3 text-sm font-medium leading-relaxed text-[#202A23]">
              {researchConfig.project.title}
            </p>
            <p className="mt-1.5 text-sm leading-relaxed text-[#5B685E]">
              {researchConfig.project.subtitle}
            </p>
            <dl className="mt-5 space-y-1.5 border-t border-[#202A23]/10 pt-4 text-xs text-[#5B685E]">
              <div>
                <dt className="inline font-semibold text-[#202A23]">Researcher: </dt>
                <dd className="inline">
                  {researchConfig.people.researcher.name} (
                  {researchConfig.people.researcher.classLevel}) ·{' '}
                  {researchConfig.people.researcher.institution}
                </dd>
              </div>
              <div>
                <dt className="inline font-semibold text-[#202A23]">
                  Guide / Mentor:{' '}
                </dt>
                <dd className="inline">
                  {researchConfig.people.mentor.name} (
                  {researchConfig.people.mentor.academicLevel})
                </dd>
              </div>
              <div>
                <dt className="inline font-semibold text-[#202A23]">Email: </dt>
                <dd className="inline">
                  <a
                    href={`mailto:${researchConfig.brand.contactEmail}`}
                    className="font-mono text-[#285B3A] hover:underline"
                  >
                    {researchConfig.brand.contactEmail}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="inline font-semibold text-[#202A23]">Context: </dt>
                <dd className="inline">
                  {researchConfig.project.context} · Session{' '}
                  {researchConfig.project.academicSession}
                </dd>
              </div>
              <div>
                <dt className="inline font-semibold text-[#202A23]">Focal Theme: </dt>
                <dd className="inline">{researchConfig.project.focalTheme}</dd>
              </div>
              <div>
                <dt className="inline font-semibold text-[#202A23]">Sub-theme: </dt>
                <dd className="inline">{researchConfig.project.subTheme}</dd>
              </div>
            </dl>
          </div>

          {/* Research navigation */}
          <div className="md:col-span-3">
            <h2 className="text-sm font-semibold text-[#202A23]">
              Research Sections
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-[#5B685E]">
              <li>
                <Link href="/" className="hover:text-[#285B3A] hover:underline">
                  Overview
                </Link>
              </li>
              <li>
                <Link href="/research" className="hover:text-[#285B3A] hover:underline">
                  Research &amp; Literature
                </Link>
              </li>
              <li>
                <Link href="/experiment" className="hover:text-[#285B3A] hover:underline">
                  Experimental Design
                </Link>
              </li>
              <li>
                <Link href="/data" className="hover:text-[#285B3A] hover:underline">
                  Data &amp; Results
                </Link>
              </li>
              <li>
                <Link href="/journal" className="hover:text-[#285B3A] hover:underline">
                  Research Journal
                </Link>
              </li>
              <li>
                <Link href="/resources" className="hover:text-[#285B3A] hover:underline">
                  Resources &amp; References
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-[#285B3A] hover:underline">
                  About Farm Origlena
                </Link>
              </li>
            </ul>
          </div>

          {/* Transparency note */}
          <div className="md:col-span-4">
            <h2 className="text-sm font-semibold text-[#202A23]">
              Research Transparency Note
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#5B685E]">
              {researchConfig.status.transparencyStatement}
            </p>
            <p className="mt-3 text-xs leading-relaxed text-[#5B685E]">
              This website documents an independent student-led research project
              prepared for the National Children&apos;s Science Congress (NCSC). It is
              not an official NCSC submission portal and claims no institutional
              endorsement or awards.
            </p>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-[#202A23]/10 pt-6 text-xs text-[#5B685E] sm:flex-row sm:items-center sm:justify-between">
          <p>
            {researchConfig.brand.name} · Study Status: {researchConfig.status.label}
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <p>
              Study Crop: {researchConfig.project.studyCropCommon} (
              <em>{researchConfig.project.studyCropScientific}</em>)
            </p>
            <a
              href="/llms.txt"
              className="text-[#285B3A] hover:underline"
            >
              LLMs.txt
            </a>
            <a
              href="/llms-full.txt"
              className="text-[#285B3A] hover:underline"
            >
              AI Corpus
            </a>
            <a
              href="/api/ai-context"
              className="text-[#285B3A] hover:underline"
            >
              AI JSON
            </a>
            <a
              href="/sitemap.xml"
              className="text-[#285B3A] hover:underline"
            >
              Sitemap
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
