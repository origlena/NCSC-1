'use client';

import { useRef, useState } from 'react';
import { Check, Clock } from 'lucide-react';
import {
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
} from 'motion/react';
import { useSafeReducedMotion } from '@/hooks/use-safe-reduced-motion';
import type { MethodologyStep } from '@/content/methodology';

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

interface MethodologyScrollStepsProps {
  steps: MethodologyStep[];
}

export function MethodologyScrollSteps({ steps }: MethodologyScrollStepsProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const prefersReducedMotion = useSafeReducedMotion();
  const [activeStepIndex, setActiveStepIndex] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 72%', 'end 68%'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 150,
    damping: 26,
    restDelta: 0.001,
  });

  useMotionValueEvent(smoothProgress, 'change', (progress) => {
    if (steps.length === 0) return;
    const clamped = Math.max(0, Math.min(0.9999, progress));
    const idx = Math.min(steps.length - 1, Math.floor(clamped * steps.length));
    setActiveStepIndex(idx);
  });

  const activeStepNumber = steps[activeStepIndex]?.stepNumber ?? 1;

  return (
    <div ref={containerRef} className="mt-8">
      {/* Live Protocol Reading Progress Strip */}
      <div className="mb-6 flex flex-col gap-2 rounded-lg border border-[#202A23]/10 bg-[#FFFFFF] px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2.5 text-xs">
          <span className="font-mono font-semibold text-[#285B3A] tabular-nums">
            Step {String(activeStepNumber).padStart(2, '0')} /{' '}
            {String(steps.length).padStart(2, '0')}
          </span>
          <span aria-hidden="true" className="text-[#202A23]/25">
            ·
          </span>
          <span className="font-medium text-[#202A23]">
            {steps[activeStepIndex]?.title}
          </span>
        </div>

        <div className="flex items-center gap-2.5 sm:w-56">
          <div
            className="h-1.5 flex-1 overflow-hidden rounded-full bg-[#202A23]/10"
            aria-hidden="true"
          >
            <motion.div
              className="h-full origin-left rounded-full bg-[#285B3A]"
              style={{
                scaleX: prefersReducedMotion ? 1 : smoothProgress,
              }}
            />
          </div>
          <span className="font-mono text-[11px] text-[#5B685E]">
            Scroll Guide
          </span>
        </div>
      </div>

      {/* Vertical Scroll-Progress Spine + Individual Step Cards */}
      <div className="relative pl-10 sm:pl-12">
        {/* Background Rail */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-6 left-[15px] top-6 w-[2px] rounded-full bg-[#202A23]/10 sm:left-[19px]"
        >
          {/* Animated Scroll-Linked Fill */}
          <motion.div
            className="h-full w-full origin-top rounded-full bg-[#285B3A]"
            style={{
              scaleY: prefersReducedMotion ? 1 : smoothProgress,
            }}
          />
        </div>

        <ol className="space-y-4">
          {steps.map((step, index) => {
            const isReached = prefersReducedMotion || index <= activeStepIndex;
            const isCurrent = !prefersReducedMotion && index === activeStepIndex;

            return (
              <motion.li
                key={step.stepNumber}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 26 }}
                animate={prefersReducedMotion ? { opacity: 1, y: 0 } : undefined}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.22 }}
                transition={
                  prefersReducedMotion
                    ? { duration: 0 }
                    : { duration: 0.5, ease: EASE }
                }
                className="relative"
              >
                {/* Step Number Node on the Vertical Progress Spine */}
                <motion.span
                  aria-hidden="true"
                  initial={
                    prefersReducedMotion ? false : { opacity: 0, scale: 0.68 }
                  }
                  animate={
                    prefersReducedMotion ? { opacity: 1, scale: 1 } : undefined
                  }
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, amount: 0.22 }}
                  transition={
                    prefersReducedMotion
                      ? { duration: 0 }
                      : {
                          type: 'spring',
                          stiffness: 380,
                          damping: 22,
                          delay: 0.06,
                        }
                  }
                  className="absolute -left-10 top-5 sm:-left-12"
                >
                  <span
                    className={`flex h-8 w-8 items-center justify-center rounded-full border font-mono text-xs font-semibold tabular-nums transition-all duration-300 sm:h-10 sm:w-10 ${
                      isCurrent
                        ? 'scale-105 border-[#285B3A] bg-[#285B3A] text-white shadow-sm ring-4 ring-[#E5F1E7]'
                        : isReached
                          ? 'border-[#285B3A] bg-[#E5F1E7] text-[#285B3A]'
                          : 'border-[#202A23]/18 bg-[#FFFFFF] text-[#5B685E]'
                    }`}
                  >
                    {step.status === 'completed' ? (
                      <Check className="h-4 w-4" />
                    ) : (
                      String(step.stepNumber).padStart(2, '0')
                    )}
                  </span>
                </motion.span>

                {/* Step Card */}
                <div
                  className={`flex flex-col gap-3 rounded-xl border bg-[#FFFFFF] p-5 transition-all duration-300 sm:flex-row sm:items-start sm:justify-between sm:p-6 ${
                    isCurrent
                      ? 'border-[#285B3A]/45 shadow-sm'
                      : 'border-[#202A23]/12 hover:border-[#285B3A]/30'
                  }`}
                >
                  <div className="max-w-2xl">
                    <p className="font-mono text-[11px] text-[#285B3A]">
                      Procedure Step {String(step.stepNumber).padStart(2, '0')}
                    </p>
                    <h3 className="mt-1 font-serif text-xl text-[#202A23]">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#5B685E]">
                      {step.detail}
                    </p>
                  </div>

                  <div className="flex shrink-0 items-center gap-1.5 font-mono text-xs text-[#5B685E] sm:pt-1">
                    <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>
                      {step.status === 'completed'
                        ? 'Completed'
                        : step.status === 'in_progress'
                          ? 'In Progress'
                          : 'Proposed'}
                    </span>
                  </div>
                </div>
              </motion.li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}
