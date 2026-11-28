'use client';

import { useState } from 'react';
import { motion } from 'motion/react';
import { useSafeReducedMotion } from '@/hooks/use-safe-reduced-motion';
import { RotateCw, Sun, Wind } from 'lucide-react';

interface PotUnit {
  id: string;
  group: 'A' | 'B';
}

const INITIAL_POTS: PotUnit[] = [
  { id: 'A1', group: 'A' },
  { id: 'B1', group: 'B' },
  { id: 'A2', group: 'A' },
  { id: 'B2', group: 'B' },
  { id: 'B3', group: 'B' },
  { id: 'A3', group: 'A' },
  { id: 'B4', group: 'B' },
  { id: 'A4', group: 'A' },
];

/**
 * Clockwise perimeter rotation mapping for a 2x4 bench grid:
 * Top row:    0 -> 1 -> 2 -> 3
 * Bottom row: 4 <- 5 <- 6 <- 7 (3 -> 7, 4 -> 0)
 */
const CLOCKWISE_ORDER = [0, 1, 2, 3, 7, 6, 5, 4];

function getRotatedGrid(step: number): PotUnit[] {
  const result = new Array<PotUnit>(8);
  for (let i = 0; i < CLOCKWISE_ORDER.length; i += 1) {
    const sourceIndex = CLOCKWISE_ORDER[i];
    const targetIndex = CLOCKWISE_ORDER[(i + step) % CLOCKWISE_ORDER.length];
    result[targetIndex] = INITIAL_POTS[sourceIndex];
  }
  return result;
}

export function PotRotationDiagram() {
  const [weekStep, setWeekStep] = useState(0);
  const prefersReducedMotion = useSafeReducedMotion();

  const pots = getRotatedGrid(weekStep);

  return (
    <figure className="overflow-hidden rounded-xl border border-[#202A23]/12 bg-[#FFFFFF] p-5 sm:p-8">
      <div className="flex flex-col gap-4 border-b border-[#202A23]/10 pb-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-mono text-xs text-[#285B3A]">
            Fig. 4 — Section 9.4 Bias-Control Schematic
          </p>
          <h3 className="mt-1 font-serif text-2xl text-[#202A23]">
            Periodic Pot Rotation for Fair Environmental Exposure
          </h3>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div
            role="group"
            aria-label="Select experimental week rotation step"
            className="inline-flex gap-1 rounded-lg bg-[#F8F6EF] p-1"
          >
            {[0, 1, 2, 3].map((step) => {
              const isActive = weekStep === step;
              return (
                <button
                  key={step}
                  type="button"
                  onClick={() => setWeekStep(step)}
                  aria-pressed={isActive}
                  className={`min-h-[36px] rounded-md px-3 py-1.5 font-mono text-xs font-medium whitespace-nowrap transition-colors ${
                    isActive
                      ? 'bg-[#285B3A] text-white'
                      : 'text-[#5B685E] hover:bg-white hover:text-[#202A23]'
                  }`}
                >
                  Week {step + 1}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => setWeekStep((prev) => (prev + 1) % 4)}
            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-md border border-[#285B3A] bg-white px-3.5 py-1.5 text-xs font-medium text-[#285B3A] whitespace-nowrap transition-colors hover:bg-[#E5F1E7]"
          >
            <RotateCw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Step Rotation</span>
          </button>
        </div>
      </div>

      {/* Environmental Direction Bar */}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-lg bg-[#F8F6EF] px-4 py-2.5 text-xs text-[#5B685E]">
        <div className="inline-flex items-center gap-2 text-[#202A23]">
          <Sun className="h-4 w-4 text-[#285B3A]" aria-hidden="true" />
          <span>Directional Sunlight Axis (Front-Left Exposure)</span>
        </div>
        <div className="inline-flex items-center gap-2">
          <Wind className="h-4 w-4 text-[#285B3A]" aria-hidden="true" />
          <span>Shared Ambient Airflow · Rotation Step {weekStep + 1} of 4</span>
        </div>
      </div>

      {/* Animated 2x4 Pot Grid */}
      <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
        {pots.map((pot, slotIndex) => {
          const isGroupB = pot.group === 'B';
          return (
            <motion.div
              key={pot.id}
              layout={!prefersReducedMotion}
              transition={{
                type: 'spring',
                stiffness: 260,
                damping: 26,
              }}
              className={`flex flex-col items-center justify-between rounded-xl border p-4 text-center ${
                isGroupB
                  ? 'border-[#285B3A]/35 bg-[#E5F1E7]/55'
                  : 'border-[#202A23]/15 bg-[#F8F6EF]'
              }`}
            >
              <span className="font-mono text-[11px] text-[#5B685E] tabular-nums">
                Position {slotIndex + 1}
              </span>

              <div
                className={`mt-2.5 flex h-12 w-12 items-center justify-center rounded-full border font-mono text-sm font-semibold ${
                  isGroupB
                    ? 'border-[#285B3A]/40 bg-[#FFFFFF] text-[#285B3A]'
                    : 'border-[#202A23]/20 bg-[#FFFFFF] text-[#202A23]'
                }`}
              >
                {pot.id}
              </div>

              <p className="mt-2.5 text-xs font-medium text-[#202A23]">
                {isGroupB ? 'Moisture-Informed' : 'Fixed Schedule'}
              </p>
            </motion.div>
          );
        })}
      </div>

      <figcaption className="mt-5 border-t border-[#202A23]/8 pt-3 text-xs leading-relaxed text-[#5B685E]">
        Alternating Group A and Group B positions and rotating pots clockwise on
        a documented schedule helps equalize sunlight, shade, and edge airflow
        effects across the planned 3–4 week trial.
      </figcaption>
    </figure>
  );
}
