'use client';

import { useState } from 'react';
import { ExternalLink } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useSafeReducedMotion } from '@/hooks/use-safe-reduced-motion';
import {
  literatureReferences,
  type ReferenceCategory,
} from '@/content/references';

const CATEGORIES: Array<'All' | ReferenceCategory> = [
  'All',
  'Indian Research',
  'International Research',
  'Official Technical Guidance',
];

export function LiteratureReviewSection() {
  const [selectedCategory, setSelectedCategory] = useState<
    'All' | ReferenceCategory
  >('All');
  const prefersReducedMotion = useSafeReducedMotion();

  const visibleCategories: ReferenceCategory[] =
    selectedCategory === 'All'
      ? [
          'Indian Research',
          'International Research',
          'Official Technical Guidance',
        ]
      : [selectedCategory];

  return (
    <div>
      {/* Interactive filter controls with spring highlight */}
      <div
        role="group"
        aria-label="Filter literature review by source category"
        className="mb-8 flex flex-wrap gap-1.5"
      >
        {CATEGORIES.map((category) => {
          const isActive = selectedCategory === category;
          return (
            <button
              key={category}
              type="button"
              onClick={() => setSelectedCategory(category)}
              aria-pressed={isActive}
              className={`relative min-h-[40px] rounded-md px-3.5 py-2 text-xs font-medium whitespace-nowrap transition-colors sm:text-sm ${
                isActive
                  ? 'text-white'
                  : 'border border-[#202A23]/12 bg-white text-[#5B685E] hover:border-[#285B3A]/40 hover:text-[#202A23]'
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="lit-filter-active"
                  transition={
                    prefersReducedMotion
                      ? { duration: 0 }
                      : { type: 'spring', stiffness: 420, damping: 32 }
                  }
                  className="absolute inset-0 rounded-md bg-[#285B3A]"
                  aria-hidden="true"
                />
              )}
              <span className="relative z-10">{category}</span>
            </button>
          );
        })}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={selectedCategory}
          initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="space-y-10"
        >
          {visibleCategories.map((category) => {
            const items = literatureReferences.filter(
              (ref) => ref.category === category
            );

            return (
              <div key={category}>
                <h3 className="border-b border-[#202A23]/12 pb-3 font-serif text-2xl text-[#285B3A]">
                  {category}
                </h3>

                <div className="mt-5 divide-y divide-[#202A23]/10 rounded-xl border border-[#202A23]/12 bg-[#FFFFFF]">
                  {items.map((ref) => (
                    <article
                      key={ref.id}
                      className="p-6 transition-colors duration-200 hover:bg-[#F8F6EF]/45"
                    >
                      <div className="flex flex-wrap items-center gap-2 text-xs text-[#5B685E]">
                        <span className="font-medium text-[#202A23]">
                          {ref.publication}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono tabular-nums">{ref.year}</span>
                        {ref.doi && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="font-mono">DOI: {ref.doi}</span>
                          </>
                        )}
                      </div>

                      <h4 className="mt-2 font-serif text-xl leading-snug text-[#202A23]">
                        {ref.title}
                      </h4>

                      <p className="mt-1.5 text-sm text-[#5B685E]">
                        {ref.authors}
                      </p>

                      <p className="mt-3 text-sm leading-relaxed text-[#202A23]/85">
                        {ref.relevanceNote}
                      </p>

                      {ref.url && (
                        <div className="mt-4">
                          <a
                            href={ref.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#285B3A] hover:underline"
                          >
                            <span>
                              {ref.doi
                                ? 'Open Verified DOI Record'
                                : 'Open Official Source'}
                            </span>
                            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                          </a>
                        </div>
                      )}
                    </article>
                  ))}
                </div>
              </div>
            );
          })}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
