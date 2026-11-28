'use client';

import { motion } from 'motion/react';
import { useSafeReducedMotion } from '@/hooks/use-safe-reduced-motion';
import { researchConfig } from '@/lib/research-config';

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function ExperimentDiagram() {
  const prefersReducedMotion = useSafeReducedMotion();
  const groupAPots = researchConfig.experiment.groupA.potIds;
  const groupBPots = researchConfig.experiment.groupB.potIds;

  return (
    <motion.figure
      initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
      animate={prefersReducedMotion ? { opacity: 1, y: 0 } : undefined}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={
        prefersReducedMotion ? { duration: 0 } : { duration: 0.5, ease: EASE }
      }
      className="overflow-hidden rounded-xl border border-[#202A23]/12 bg-[#FFFFFF] p-5 sm:p-8"
    >
      <div className="mb-4 flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-mono text-xs text-[#5B685E]">
            Fig. 2 — Proposed Controlled Pot Layout &amp; Measurement Workflow
          </p>
          <h3 className="mt-1 font-serif text-xl text-[#202A23]">
            Group A vs. Group B Experimental Setup
          </h3>
        </div>
        <span className="font-mono text-xs text-[#5B685E] tabular-nums">
          Total Proposed Replicates: n = {researchConfig.experiment.proposedTotalPots} pots
        </span>
      </div>

      <div className="overflow-x-auto">
        <svg
          viewBox="0 0 880 430"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          role="img"
          aria-label="Experimental diagram comparing Group A fixed-schedule irrigation pots A1 through A4 against Group B soil-moisture-informed irrigation pots B1 through B4, leading into shared volume, height, and leaf-count measurements."
          className="h-auto w-full min-w-[640px]"
        >
          {/* Outer frame */}
          <rect x="8" y="8" width="864" height="414" rx="10" fill="#F8F6EF" stroke="#202A23" strokeOpacity="0.12" />

          {/* Group A Box */}
          <rect x="28" y="28" width="398" height="246" rx="8" fill="#FFFFFF" stroke="#202A23" strokeOpacity="0.15" />
          <text x="48" y="56" fontSize="14" fontWeight="600" fill="#202A23" fontFamily="var(--font-sans)">
            Group A: Fixed-Schedule Irrigation
          </text>
          <text x="48" y="75" fontSize="11" fill="#5B685E" fontFamily="var(--font-sans)">
            Control baseline · Predetermined volume at fixed calendar intervals
          </text>

          {/* Group A Schedule Bar */}
          <rect x="48" y="92" width="358" height="32" rx="5" fill="#F8F6EF" stroke="#202A23" strokeOpacity="0.12" />
          <text x="58" y="112" fontSize="10" fill="#202A23" fontFamily="var(--font-mono)">
            RULE: Fixed interval -&gt; Apply measured volume (mL)
          </text>

          {/* Group A Pots */}
          {groupAPots.slice(0, 4).map((potId, idx) => {
            const x = 60 + idx * 88;
            return (
              <motion.g
                key={potId}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                animate={prefersReducedMotion ? { opacity: 1, y: 0 } : undefined}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={
                  prefersReducedMotion
                    ? { duration: 0 }
                    : { duration: 0.4, delay: 0.08 * idx, ease: EASE }
                }
              >
                {/* Animated rhythmic falling droplet above Group A pots */}
                <motion.path
                  d={`M${x + 34} 138 C${x + 31} 143, ${x + 29} 146, ${x + 29} 149 C${x + 29} 152, ${x + 31.2} 154, ${x + 34} 154 C${x + 36.8} 154, ${x + 39} 152, ${x + 39} 149 C${x + 39} 146, ${x + 37} 143, ${x + 34} 138 Z`}
                  fill="#DCECF0"
                  stroke="#285B3A"
                  strokeWidth="1.2"
                  animate={
                    prefersReducedMotion
                      ? undefined
                      : { y: [0, 8, 0], opacity: [0.5, 1, 0.5] }
                  }
                  transition={
                    prefersReducedMotion
                      ? undefined
                      : {
                          duration: 2.6,
                          delay: idx * 0.25,
                          repeat: Infinity,
                          ease: 'easeInOut',
                        }
                  }
                />
                {/* Mung bean sprout */}
                <line x1={x + 34} y1="194" x2={x + 34} y2="168" stroke="#285B3A" strokeWidth="2" />
                <ellipse cx={x + 27} cy="172" rx="7" ry="4" transform={`rotate(-25 ${x + 27} 172)`} fill="#E5F1E7" stroke="#285B3A" strokeWidth="1.2" />
                <ellipse cx={x + 41} cy="170" rx="7" ry="4" transform={`rotate(25 ${x + 41} 170)`} fill="#285B3A" />
                {/* Pot trapezoid */}
                <path
                  d={`M${x + 8} 194 H${x + 60} L${x + 54} 244 H${x + 14} Z`}
                  fill="#E8DFCE"
                  stroke="#202A23"
                  strokeOpacity="0.45"
                  strokeWidth="1.4"
                />
                <rect x={x + 5} y="190" width="58" height="7" rx="2" fill="#D9CCB6" stroke="#202A23" strokeOpacity="0.45" strokeWidth="1.2" />
                <text
                  x={x + 34}
                  y="225"
                  textAnchor="middle"
                  fontSize="12"
                  fontWeight="600"
                  fill="#202A23"
                  fontFamily="var(--font-mono)"
                >
                  {potId}
                </text>
              </motion.g>
            );
          })}

          {/* Group B Box */}
          <rect x="454" y="28" width="398" height="246" rx="8" fill="#FFFFFF" stroke="#285B3A" strokeOpacity="0.35" />
          <text x="474" y="56" fontSize="14" fontWeight="600" fill="#285B3A" fontFamily="var(--font-sans)">
            Group B: Soil-Moisture-Informed Irrigation
          </text>
          <text x="474" y="75" fontSize="11" fill="#5B685E" fontFamily="var(--font-sans)">
            Treatment group · Water supplied only when soil falls below threshold
          </text>

          {/* Group B Schedule Bar */}
          <rect x="474" y="92" width="358" height="32" rx="5" fill="#DCECF0" fillOpacity="0.55" stroke="#285B3A" strokeOpacity="0.25" />
          <text x="488" y="112" fontSize="11" fill="#202A23" fontFamily="var(--font-mono)">
            RULE: Check soil moisture -&gt; Water only if dry
          </text>

          {/* Group B Pots with Probe Indicator */}
          {groupBPots.slice(0, 4).map((potId, idx) => {
            const x = 486 + idx * 88;
            return (
              <motion.g
                key={potId}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                animate={prefersReducedMotion ? { opacity: 1, y: 0 } : undefined}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={
                  prefersReducedMotion
                    ? { duration: 0 }
                    : { duration: 0.4, delay: 0.2 + 0.08 * idx, ease: EASE }
                }
              >
                {/* Probe marker above pot */}
                <rect x={x + 44} y="168" width="8" height="10" rx="1.5" fill="#202A23" />
                <line x1={x + 48} y1="178" x2={x + 48} y2="206" stroke="#202A23" strokeWidth="1.5" />
                {/* Subtle sensing pulse ring at probe tip */}
                {!prefersReducedMotion && (
                  <motion.circle
                    cx={x + 48}
                    cy="206"
                    r="5"
                    stroke="#285B3A"
                    strokeWidth="1"
                    fill="none"
                    animate={{ scale: [0.8, 1.8, 0.8], opacity: [0.55, 0, 0.55] }}
                    transition={{
                      duration: 3.2,
                      delay: idx * 0.45,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                    style={{ transformOrigin: `${x + 48}px 206px` }}
                  />
                )}
                {/* Conditional droplet outline */}
                <path
                  d={`M${x + 26} 138 C${x + 23} 143, ${x + 21} 146, ${x + 21} 149 C${x + 21} 152, ${x + 23.2} 154, ${x + 26} 154 C${x + 28.8} 154, ${x + 31} 152, ${x + 31} 149 C${x + 31} 146, ${x + 29} 143, ${x + 26} 138 Z`}
                  fill="#DCECF0"
                  stroke="#285B3A"
                  strokeWidth="1.2"
                  strokeDasharray="2 1.5"
                />
                {/* Mung bean sprout */}
                <line x1={x + 28} y1="194" x2={x + 28} y2="168" stroke="#285B3A" strokeWidth="2" />
                <ellipse cx={x + 21} cy="172" rx="7" ry="4" transform={`rotate(-25 ${x + 21} 172)`} fill="#E5F1E7" stroke="#285B3A" strokeWidth="1.2" />
                <ellipse cx={x + 35} cy="170" rx="7" ry="4" transform={`rotate(25 ${x + 35} 170)`} fill="#285B3A" />
                {/* Pot trapezoid */}
                <path
                  d={`M${x + 8} 194 H${x + 60} L${x + 54} 244 H${x + 14} Z`}
                  fill="#E5F1E7"
                  stroke="#285B3A"
                  strokeOpacity="0.55"
                  strokeWidth="1.4"
                />
                <rect x={x + 5} y="190" width="58" height="7" rx="2" fill="#DCECF0" stroke="#285B3A" strokeOpacity="0.5" strokeWidth="1.2" />
                <text
                  x={x + 34}
                  y="225"
                  textAnchor="middle"
                  fontSize="12"
                  fontWeight="600"
                  fill="#285B3A"
                  fontFamily="var(--font-mono)"
                >
                  {potId}
                </text>
              </motion.g>
            );
          })}

          {/* Scroll-Drawn Connector Paths down to Measurement Process */}
          <motion.path
            d="M227 274 V302 H440 V320"
            stroke="#202A23"
            strokeOpacity="0.45"
            strokeWidth="1.6"
            initial={prefersReducedMotion ? false : { pathLength: 0 }}
            animate={prefersReducedMotion ? { pathLength: 1 } : undefined}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={
              prefersReducedMotion
                ? { duration: 0 }
                : { duration: 0.85, delay: 0.25, ease: EASE }
            }
          />
          <motion.path
            d="M653 274 V302 H440 V320"
            stroke="#285B3A"
            strokeOpacity="0.7"
            strokeWidth="1.6"
            initial={prefersReducedMotion ? false : { pathLength: 0 }}
            animate={prefersReducedMotion ? { pathLength: 1 } : undefined}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={
              prefersReducedMotion
                ? { duration: 0 }
                : { duration: 0.85, delay: 0.35, ease: EASE }
            }
          />
          <polygon points="435,317 445,317 440,325" fill="#285B3A" />

          {/* Unified Measurement & Comparison Pipeline */}
          <rect x="28" y="328" width="824" height="74" rx="8" fill="#FFFFFF" stroke="#202A23" strokeOpacity="0.15" />

          {/* Step 1: Water Volume */}
          <text x="52" y="354" fontSize="11" fontWeight="600" fill="#285B3A" fontFamily="var(--font-mono)">
            01. WATER VOLUME (mL)
          </text>
          <text x="52" y="374" fontSize="11" fill="#5B685E" fontFamily="var(--font-sans)">
            Measuring cylinder log per pot
          </text>
          <text x="52" y="390" fontSize="10" fill="#5B685E" fontFamily="var(--font-sans)">
            Summed for cumulative totals
          </text>

          <line x1="298" y1="342" x2="298" y2="390" stroke="#202A23" strokeOpacity="0.12" />

          {/* Step 2: Plant Growth */}
          <text x="322" y="354" fontSize="11" fontWeight="600" fill="#285B3A" fontFamily="var(--font-mono)">
            02. GROWTH METRICS
          </text>
          <text x="322" y="374" fontSize="11" fill="#5B685E" fontFamily="var(--font-sans)">
            Plant height (cm) &amp; leaf count
          </text>
          <text x="322" y="390" fontSize="10" fill="#5B685E" fontFamily="var(--font-sans)">
            Logged at identical intervals
          </text>

          <line x1="572" y1="342" x2="572" y2="390" stroke="#202A23" strokeOpacity="0.12" />

          {/* Step 3: Quantitative Comparison */}
          <text x="596" y="354" fontSize="11" fontWeight="600" fill="#285B3A" fontFamily="var(--font-mono)">
            03. GROUP ANALYSIS
          </text>
          <text x="596" y="374" fontSize="11" fill="#5B685E" fontFamily="var(--font-sans)">
            Compare Group A vs. Group B means
          </text>
          <text x="596" y="390" fontSize="10" fill="#5B685E" fontFamily="var(--font-sans)">
            Evaluate water difference &amp; parity
          </text>
        </svg>
      </div>

      <figcaption className="mt-4 border-t border-[#202A23]/8 pt-3 text-xs leading-relaxed text-[#5B685E]">
        Both groups share the same crop variety, soil batch, pot geometry,
        planting date, and ambient exposure. Only the irrigation scheduling
        decision rule differs between Group A and Group B.
      </figcaption>
    </motion.figure>
  );
}
