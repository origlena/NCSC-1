'use client';

import { motion } from 'motion/react';
import { useSafeReducedMotion } from '@/hooks/use-safe-reduced-motion';
import { Calculator, Droplets, Gauge, Ruler } from 'lucide-react';

const PIPELINE_STEPS = [
  {
    step: '01',
    title: 'Soil-Moisture Check',
    unit: 'Pot Mass (g) / Sensor',
    detail:
      'Calibrated observation determines whether Group B requires irrigation or holds.',
    icon: Gauge,
  },
  {
    step: '02',
    title: 'Volumetric Supply Log',
    unit: 'Measuring Cylinder (mL)',
    detail:
      'Every watering event is measured separately per pot and entered in a dated notebook.',
    icon: Droplets,
  },
  {
    step: '03',
    title: 'Plant-Growth Metrics',
    unit: 'Height (cm) & Leaf Count',
    detail:
      'Uniform ruler measurements and plant condition notes recorded identically for both groups.',
    icon: Ruler,
  },
  {
    step: '04',
    title: 'Validated Calculations',
    unit: 'Means & % Difference',
    detail:
      'Computes pot totals, group means, and relative reduction alongside growth parity.',
    icon: Calculator,
  },
] as const;

export function MeasurementWorkflowDiagram() {
  const prefersReducedMotion = useSafeReducedMotion();

  return (
    <figure className="overflow-hidden rounded-xl border border-[#202A23]/12 bg-[#FFFFFF] p-5 sm:p-8">
      <div className="mb-6 flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-mono text-xs text-[#285B3A]">
            Fig. 5 — Data Integrity Pipeline
          </p>
          <h3 className="mt-1 font-serif text-2xl text-[#202A23]">
            From Field Notebook to Verified Quantitative Analysis
          </h3>
        </div>
        <span className="font-mono text-xs text-[#5B685E]">
          4-Stage Measurement Workflow
        </span>
      </div>

      {/* Animated connector line (desktop) */}
      <div className="relative">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-10 right-10 top-10 hidden h-[2px] bg-[#202A23]/10 lg:block"
        >
          {!prefersReducedMotion && (
            <motion.div
              className="h-full w-24 bg-gradient-to-r from-transparent via-[#285B3A] to-transparent"
              animate={{ x: ['0%', '420%'] }}
              transition={{ duration: 3.6, repeat: Infinity, ease: 'linear' }}
            />
          )}
        </div>

        <ol className="relative grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PIPELINE_STEPS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.li
                key={item.step}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                animate={prefersReducedMotion ? { opacity: 1, y: 0 } : undefined}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={
                  prefersReducedMotion
                    ? { duration: 0 }
                    : {
                        duration: 0.32,
                        delay: idx * 0.06,
                        ease: [0.16, 1, 0.3, 1],
                      }
                }
                className="relative z-10 flex flex-col justify-between rounded-xl border border-[#202A23]/10 bg-[#FAF9F4] p-5"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-semibold text-[#285B3A]">
                      Step {item.step}
                    </span>
                    <div
                      className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#285B3A]/20 bg-[#FFFFFF] text-[#285B3A]"
                      aria-hidden="true"
                    >
                      <Icon className="h-4 w-4" />
                    </div>
                  </div>
                  <h4 className="mt-4 font-serif text-xl text-[#202A23]">
                    {item.title}
                  </h4>
                  <p className="mt-2 text-xs leading-relaxed text-[#5B685E]">
                    {item.detail}
                  </p>
                </div>

                <p className="mt-4 border-t border-[#202A23]/10 pt-2.5 font-mono text-[11px] text-[#285B3A]">
                  {item.unit}
                </p>
              </motion.li>
            );
          })}
        </ol>
      </div>

      <figcaption className="mt-5 border-t border-[#202A23]/8 pt-3 text-xs leading-relaxed text-[#5B685E]">
        Every recorded figure preserves its original notebook audit trail;
        corrections, if required, are documented transparently with reasons.
      </figcaption>
    </figure>
  );
}
