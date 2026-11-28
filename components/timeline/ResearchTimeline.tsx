'use client';

import { Check, Clock, CircleDashed } from 'lucide-react';
import { motion } from 'motion/react';
import { useSafeReducedMotion } from '@/hooks/use-safe-reduced-motion';
import { researchConfig, type JourneyStageStatus } from '@/lib/research-config';

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

const STATUS_META: Record<
  JourneyStageStatus,
  { label: string; icon: typeof Check; textClass: string; surfaceClass: string }
> = {
  completed: {
    label: 'Completed',
    icon: Check,
    textClass: 'text-[#285B3A]',
    surfaceClass: 'bg-[#E5F1E7] text-[#285B3A] border-[#285B3A]/30',
  },
  in_progress: {
    label: 'In Progress',
    icon: Clock,
    textClass: 'text-[#202A23]',
    surfaceClass: 'bg-[#DCECF0] text-[#202A23] border-[#285B3A]/30',
  },
  pending: {
    label: 'Pending',
    icon: CircleDashed,
    textClass: 'text-[#5B685E]',
    surfaceClass: 'bg-[#F8F6EF] text-[#5B685E] border-[#202A23]/15',
  },
};

export function ResearchTimeline() {
  const prefersReducedMotion = useSafeReducedMotion();
  const stages = researchConfig.journeyStages;
  const completedCount = stages.filter((s) => s.status === 'completed').length;
  const inProgressCount = stages.filter((s) => s.status === 'in_progress').length;
  const progressFraction = (completedCount + inProgressCount * 0.5) / stages.length;

  return (
    <div>
      {/* Animated Milestone Progress Track */}
      <div className="mb-6 hidden items-center gap-3 lg:flex" aria-hidden="true">
        <span className="font-mono text-[11px] text-[#5B685E]">
          Stage Progress ({completedCount} Completed · {inProgressCount} Active)
        </span>
        <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-[#202A23]/8">
          <motion.div
            initial={prefersReducedMotion ? false : { scaleX: 0 }}
            animate={prefersReducedMotion ? { scaleX: progressFraction } : undefined}
            whileInView={{ scaleX: progressFraction }}
            viewport={{ once: true, amount: 0.4 }}
            transition={
              prefersReducedMotion
                ? { duration: 0 }
                : { duration: 0.9, ease: EASE }
            }
            className="h-full origin-left rounded-full bg-gradient-to-r from-[#285B3A] to-[#4E8561]"
          />
        </div>
        <span className="font-mono text-[11px] text-[#285B3A] tabular-nums">
          {stages.length} Stages
        </span>
      </div>

      <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-7">
        {stages.map((stage, idx) => {
          const meta = STATUS_META[stage.status];
          const StatusIcon = meta.icon;

          return (
            <motion.li
              key={stage.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              animate={prefersReducedMotion ? { opacity: 1, y: 0 } : undefined}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={
                prefersReducedMotion
                  ? { duration: 0 }
                  : { duration: 0.45, delay: idx * 0.06, ease: EASE }
              }
              whileHover={
                prefersReducedMotion
                  ? undefined
                  : { y: -3, transition: { duration: 0.2, ease: EASE } }
              }
              className={`flex flex-col justify-between rounded-lg border p-4 transition-shadow duration-200 hover:shadow-sm ${
                stage.status === 'completed'
                  ? 'border-[#285B3A]/25 bg-[#FFFFFF]'
                  : stage.status === 'in_progress'
                    ? 'border-[#285B3A]/45 bg-[#FFFFFF] ring-1 ring-[#285B3A]/10'
                    : 'border-[#202A23]/10 bg-[#F8F6EF]/70'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs text-[#5B685E] tabular-nums">
                    Stage {stage.stepNumber}
                  </span>
                  <motion.span
                    animate={
                      !prefersReducedMotion && stage.status === 'in_progress'
                        ? { scale: [1, 1.1, 1] }
                        : undefined
                    }
                    transition={
                      !prefersReducedMotion && stage.status === 'in_progress'
                        ? { duration: 2.8, repeat: Infinity, ease: 'easeInOut' }
                        : undefined
                    }
                    className={`inline-flex h-6 w-6 items-center justify-center rounded-full border ${meta.surfaceClass}`}
                    aria-hidden="true"
                  >
                    <StatusIcon className="h-3.5 w-3.5" />
                  </motion.span>
                </div>

                <h3 className="mt-3 font-serif text-lg leading-snug text-[#202A23]">
                  {stage.title}
                </h3>

                <p className="mt-2 text-xs leading-relaxed text-[#5B685E]">
                  {stage.shortDescription}
                </p>
              </div>

              <div className="mt-4 border-t border-[#202A23]/8 pt-2.5 text-xs font-medium">
                <span className={meta.textClass}>{meta.label}</span>
              </div>
            </motion.li>
          );
        })}
      </ol>
    </div>
  );
}
