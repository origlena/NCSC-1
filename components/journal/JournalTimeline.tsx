'use client';

import { useState } from 'react';
import Image from 'next/image';
import { BookOpen, FileText } from 'lucide-react';
import type { JournalEntry, JournalStage } from '@/content/journal';

const STAGE_FILTERS: Array<'All' | JournalStage> = [
  'All',
  'Problem Identification',
  'Literature Review',
  'Research Question',
  'Experimental Design',
  'Data Collection',
  'Data Analysis',
  'Conclusion',
];

interface JournalTimelineProps {
  entries: JournalEntry[];
}

export function JournalTimeline({ entries }: JournalTimelineProps) {
  const [selectedStage, setSelectedStage] = useState<'All' | JournalStage>('All');

  const filteredEntries =
    selectedStage === 'All'
      ? entries
      : entries.filter((entry) => entry.stage === selectedStage);

  return (
    <div>
      {/* Stage filter bar */}
      <div
        role="group"
        aria-label="Filter journal entries by research stage"
        className="mb-8 flex flex-wrap gap-1.5 border-b border-[#202A23]/10 pb-4"
      >
        {STAGE_FILTERS.map((stage) => {
          const isActive = selectedStage === stage;
          return (
            <button
              key={stage}
              type="button"
              onClick={() => setSelectedStage(stage)}
              aria-pressed={isActive}
              className={`min-h-[38px] rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                isActive
                  ? 'bg-[#285B3A] text-white'
                  : 'border border-[#202A23]/12 bg-white text-[#5B685E] hover:border-[#285B3A]/40 hover:text-[#202A23]'
              }`}
            >
              {stage}
            </button>
          );
        })}
      </div>

      {/* Empty state when no verified entries exist */}
      {filteredEntries.length === 0 ? (
        <div className="rounded-xl border border-[#202A23]/12 bg-[#FFFFFF] p-8 sm:p-12">
          <div className="mx-auto max-w-xl text-center">
            <div
              className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#E5F1E7] text-[#285B3A]"
              aria-hidden="true"
            >
              <BookOpen className="h-5 w-5" />
            </div>
            <h2 className="mt-5 font-serif text-2xl text-[#202A23]">
              {entries.length === 0
                ? 'Research Documentation Pending'
                : `No Verified Entries for ${selectedStage}`}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#5B685E]">
              {entries.length === 0
                ? 'Research documentation will appear here as the experiment progresses. To preserve scientific integrity, Farm Origlena does not publish fabricated dates, simulated trial logs, or placeholder photographs.'
                : `No verified entries have been recorded under the "${selectedStage}" stage yet.`}
            </p>
            <div className="mt-6 border-t border-[#202A23]/10 pt-5 text-left text-xs leading-relaxed text-[#5B685E]">
              <p className="font-semibold text-[#202A23]">
                What each future journal entry will document:
              </p>
              <ul className="mt-2 grid gap-1.5 sm:grid-cols-2">
                <li>· Verified calendar date of activity</li>
                <li>· Linked NCSC research stage</li>
                <li>· Procedural notes and field observations</li>
                <li>· Optional verified trial photo or log PDF</li>
              </ul>
            </div>
          </div>
        </div>
      ) : (
        <ol className="space-y-6">
          {filteredEntries.map((entry) => (
            <li
              key={entry.id}
              className="rounded-xl border border-[#202A23]/12 bg-[#FFFFFF] p-6 sm:p-8"
            >
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#5B685E]">
                <time dateTime={entry.date} className="font-mono tabular-nums text-[#202A23]">
                  {entry.date}
                </time>
                <span aria-hidden="true">·</span>
                <span className="font-medium text-[#285B3A]">{entry.stage}</span>
              </div>

              <h3 className="mt-2 font-serif text-2xl text-[#202A23]">
                {entry.title}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-[#5B685E]">
                {entry.description}
              </p>

              {entry.observation && (
                <div className="mt-4 rounded-lg border border-[#202A23]/10 bg-[#F8F6EF] p-4 text-sm text-[#202A23]">
                  <p className="text-xs font-semibold text-[#285B3A]">
                    Recorded Observation
                  </p>
                  <p className="mt-1 leading-relaxed text-[#5B685E]">
                    {entry.observation}
                  </p>
                </div>
              )}

              {entry.imageUrl && (
                <div className="mt-5 overflow-hidden rounded-lg border border-[#202A23]/10">
                  <div className="relative aspect-[16/9] w-full bg-[#F8F6EF]">
                    <Image
                      src={entry.imageUrl}
                      alt={entry.imageAlt || entry.title}
                      fill
                      referrerPolicy="no-referrer"
                      className="object-cover"
                    />
                  </div>
                </div>
              )}

              {entry.documentUrl && (
                <div className="mt-4">
                  <a
                    href={entry.documentUrl}
                    className="inline-flex items-center gap-2 text-sm font-medium text-[#285B3A] hover:underline"
                  >
                    <FileText className="h-4 w-4" aria-hidden="true" />
                    <span>{entry.documentLabel || 'View attached document'}</span>
                  </a>
                </div>
              )}
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}
