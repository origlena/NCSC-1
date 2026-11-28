'use client';

import { CalendarClock, Droplets } from 'lucide-react';
import { motion } from 'motion/react';
import { useSafeReducedMotion } from '@/hooks/use-safe-reduced-motion';
import { researchConfig } from '@/lib/research-config';

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function GroupComparisonVisual() {
  const prefersReducedMotion = useSafeReducedMotion();

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      {/* Group A */}
      <motion.article
        initial={prefersReducedMotion ? false : { opacity: 0, x: -16 }}
        animate={prefersReducedMotion ? { opacity: 1, x: 0 } : undefined}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={
          prefersReducedMotion ? { duration: 0 } : { duration: 0.5, ease: EASE }
        }
        whileHover={
          prefersReducedMotion
            ? undefined
            : { y: -3, transition: { duration: 0.22, ease: EASE } }
        }
        className="flex flex-col justify-between rounded-xl border border-[#202A23]/12 bg-[#FFFFFF] p-6 transition-shadow duration-300 hover:shadow-md sm:p-8"
      >
        <div>
          <div className="flex items-start justify-between gap-4 border-b border-[#202A23]/10 pb-4">
            <div>
              <p className="font-mono text-xs text-[#5B685E]">
                Group A · Control Baseline
              </p>
              <h3 className="mt-1 font-serif text-2xl text-[#202A23]">
                {researchConfig.experiment.groupA.shortName}
              </h3>
            </div>
            <div
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#F8F6EF] text-[#202A23]"
              aria-hidden="true"
            >
              <CalendarClock className="h-5 w-5" />
            </div>
          </div>

          <p className="mt-5 text-sm leading-relaxed text-[#5B685E]">
            {researchConfig.experiment.groupA.ruleSummary}
          </p>

          {/* Minimal schematic showing fixed calendar watering */}
          <div className="mt-6 rounded-lg border border-[#202A23]/8 bg-[#F8F6EF] p-4">
            <p className="text-xs font-medium text-[#202A23]">
              Decision Logic: Time-Driven Schedule
            </p>
            <div className="mt-3 grid grid-cols-4 gap-2 text-center font-mono text-xs">
              {['Day 1', 'Day 2', 'Day 3', 'Day 4'].map((day, idx) => (
                <motion.div
                  key={day}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                  animate={prefersReducedMotion ? { opacity: 1, y: 0 } : undefined}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={
                    prefersReducedMotion
                      ? { duration: 0 }
                      : {
                          duration: 0.35,
                          delay: 0.12 + idx * 0.08,
                          ease: EASE,
                        }
                  }
                  className="rounded border border-[#202A23]/12 bg-white px-2 py-2.5"
                >
                  <div className="text-[#5B685E]">{day}</div>
                  <div className="mt-1 font-semibold text-[#202A23]">Water</div>
                </motion.div>
              ))}
            </div>
            <p className="mt-3 text-xs text-[#5B685E]">
              Applied even when cool or humid conditions keep soil moist between
              intervals.
            </p>
          </div>
        </div>

        <div className="mt-6 flex items-center justify-between border-t border-[#202A23]/10 pt-4 text-xs text-[#5B685E]">
          <span>Proposed Replicates</span>
          <span className="font-mono font-medium text-[#202A23] tabular-nums">
            Pots {researchConfig.experiment.groupA.potIds.join(', ')} (n ={' '}
            {researchConfig.experiment.proposedPotsPerGroup})
          </span>
        </div>
      </motion.article>

      {/* Group B */}
      <motion.article
        initial={prefersReducedMotion ? false : { opacity: 0, x: 16 }}
        animate={prefersReducedMotion ? { opacity: 1, x: 0 } : undefined}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={
          prefersReducedMotion
            ? { duration: 0 }
            : { duration: 0.5, delay: 0.08, ease: EASE }
        }
        whileHover={
          prefersReducedMotion
            ? undefined
            : { y: -3, transition: { duration: 0.22, ease: EASE } }
        }
        className="flex flex-col justify-between rounded-xl border border-[#285B3A]/25 bg-[#FFFFFF] p-6 transition-shadow duration-300 hover:shadow-md sm:p-8"
      >
        <div>
          <div className="flex items-start justify-between gap-4 border-b border-[#202A23]/10 pb-4">
            <div>
              <p className="font-mono text-xs text-[#285B3A]">
                Group B · Experimental Treatment
              </p>
              <h3 className="mt-1 font-serif text-2xl text-[#285B3A]">
                {researchConfig.experiment.groupB.shortName}
              </h3>
            </div>
            <div
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#DCECF0] text-[#285B3A]"
              aria-hidden="true"
            >
              <Droplets className="h-5 w-5" />
            </div>
          </div>

          <p className="mt-5 text-sm leading-relaxed text-[#5B685E]">
            {researchConfig.experiment.groupB.ruleSummary}
          </p>

          {/* Minimal schematic showing soil-moisture-informed decision */}
          <div className="mt-6 rounded-lg border border-[#285B3A]/15 bg-[#DCECF0]/35 p-4">
            <p className="text-xs font-medium text-[#202A23]">
              Decision Logic: Moisture-Threshold Check
            </p>
            <div className="mt-3 grid grid-cols-4 gap-2 text-center font-mono text-xs">
              {[
                { day: 'Day 1', state: 'Dry', action: 'Water' },
                { day: 'Day 2', state: 'Moist', action: 'Hold' },
                { day: 'Day 3', state: 'Moist', action: 'Hold' },
                { day: 'Day 4', state: 'Dry', action: 'Water' },
              ].map((step, idx) => (
                <motion.div
                  key={step.day}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                  animate={prefersReducedMotion ? { opacity: 1, y: 0 } : undefined}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={
                    prefersReducedMotion
                      ? { duration: 0 }
                      : {
                          duration: 0.35,
                          delay: 0.2 + idx * 0.08,
                          ease: EASE,
                        }
                  }
                  className={`rounded border px-2 py-2.5 ${
                    step.action === 'Water'
                      ? 'border-[#285B3A]/30 bg-white'
                      : 'border-[#202A23]/10 bg-[#E5F1E7]/70'
                  }`}
                >
                  <div className="text-[#5B685E]">{step.day}</div>
                  <div
                    className={`mt-1 font-semibold ${
                      step.action === 'Water' ? 'text-[#285B3A]' : 'text-[#5B685E]'
                    }`}
                  >
                    {step.action}
                  </div>
                </motion.div>
              ))}
            </div>
            <p className="mt-3 text-xs text-[#5B685E]">
              Illustrative decision flow only — actual watering days will depend
              solely on recorded soil-moisture observations.
            </p>
          </div>
        </div>

        <div className="mt-6 flex items-center justify-between border-t border-[#202A23]/10 pt-4 text-xs text-[#5B685E]">
          <span>Proposed Replicates</span>
          <span className="font-mono font-medium text-[#285B3A] tabular-nums">
            Pots {researchConfig.experiment.groupB.potIds.join(', ')} (n ={' '}
            {researchConfig.experiment.proposedPotsPerGroup})
          </span>
        </div>
      </motion.article>
    </div>
  );
}
