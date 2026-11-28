import Link from 'next/link';
import { ArrowRight, Clock, Download, ExternalLink } from 'lucide-react';
import { researchConfig } from '@/lib/research-config';

export function ResourceLibrary() {
  return (
    <div className="grid gap-6 md:grid-cols-2">
      {researchConfig.resources.map((item) => {
        const isDownloadableLocal =
          item.available &&
          item.href &&
          !item.isExternal &&
          item.href.startsWith('/documents/');

        return (
          <article
            key={item.id}
            className="flex flex-col justify-between rounded-xl border border-[#202A23]/12 bg-[#FFFFFF] p-6"
          >
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#5B685E]">
                <span className="font-medium text-[#285B3A]">{item.category}</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono">{item.format}</span>
                <span aria-hidden="true">·</span>
                <span>{item.available ? 'Available' : 'Pending'}</span>
              </div>

              <h2 className="mt-3 font-serif text-2xl text-[#202A23]">
                {item.title}
              </h2>

              <p className="mt-2.5 text-sm leading-relaxed text-[#5B685E]">
                {item.description}
              </p>
            </div>

            <div className="mt-6 border-t border-[#202A23]/10 pt-4">
              {item.available && item.href ? (
                item.isExternal ? (
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[40px] items-center gap-2 rounded-md bg-[#285B3A] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#1E462C]"
                  >
                    <span>Visit Official Resource</span>
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </a>
                ) : isDownloadableLocal ? (
                  <a
                    href={item.href}
                    download
                    className="inline-flex min-h-[40px] items-center gap-2 rounded-md bg-[#285B3A] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#1E462C]"
                  >
                    <Download className="h-4 w-4" aria-hidden="true" />
                    <span>Download File</span>
                  </a>
                ) : (
                  <Link
                    href={item.href}
                    className="inline-flex min-h-[40px] items-center gap-2 rounded-md border border-[#285B3A] px-4 py-2 text-sm font-medium text-[#285B3A] transition-colors hover:bg-[#E5F1E7]"
                  >
                    <span>View Verified Section</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                )
              ) : (
                <div className="flex items-start gap-2.5 text-xs leading-relaxed text-[#5B685E]">
                  <Clock
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#5B685E]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-semibold text-[#202A23]">
                      File Not Yet Published (Pending)
                    </p>
                    <p className="mt-0.5">{item.pendingNote}</p>
                  </div>
                </div>
              )}
            </div>
          </article>
        );
      })}
    </div>
  );
}
