'use client';

import { useState } from 'react';
import { motion } from 'motion/react';
import { useSafeReducedMotion } from '@/hooks/use-safe-reduced-motion';
import { Droplets, Sun, Waves } from 'lucide-react';

type SoilStateId = 'dry' | 'optimal' | 'overwatered';

interface SoilStateConfig {
  id: SoilStateId;
  label: string;
  shortLabel: string;
  wettingOpacity: number;
  wettingHeight: number;
  soilTint: string;
  showEvaporation: boolean;
  showPercolation: boolean;
  showRootUptake: boolean;
  groupADecision: string;
  groupBDecision: string;
  explanation: string;
  icon: typeof Sun;
}

const SOIL_STATES: SoilStateConfig[] = [
  {
    id: 'dry',
    label: 'Dry Soil (Below Threshold)',
    shortLabel: 'Dry Soil',
    wettingOpacity: 0.16,
    wettingHeight: 28,
    soilTint: '#DFD2BC',
    showEvaporation: true,
    showPercolation: false,
    showRootUptake: false,
    groupADecision: 'Waters only if it is a scheduled calendar day',
    groupBDecision: 'Triggers measured irrigation (threshold reached)',
    explanation:
      'When root-zone moisture drops below the calibrated threshold, Group B triggers measured replenishment to prevent moisture stress.',
    icon: Sun,
  },
  {
    id: 'optimal',
    label: 'Optimal Root-Zone Moisture',
    shortLabel: 'Optimal Moisture',
    wettingOpacity: 0.62,
    wettingHeight: 74,
    soilTint: '#D2C2A8',
    showEvaporation: false,
    showPercolation: false,
    showRootUptake: true,
    groupADecision: 'Still waters if fixed calendar interval arrives',
    groupBDecision: 'Holds irrigation (adequate root-zone moisture)',
    explanation:
      'Moisture remains evenly distributed around the active mung bean roots. Group B withholds unnecessary watering while plant uptake continues.',
    icon: Droplets,
  },
  {
    id: 'overwatered',
    label: 'Excess Water (Percolation Risk)',
    shortLabel: 'Excess / Runoff',
    wettingOpacity: 0.88,
    wettingHeight: 124,
    soilTint: '#C3B295',
    showEvaporation: false,
    showPercolation: true,
    showRootUptake: true,
    groupADecision: 'Risk under rigid schedule during cool or humid periods',
    groupBDecision: 'Avoided by holding irrigation until soil dries',
    explanation:
      'Applying fixed water volumes to already-moist soil pushes excess water past the root zone into the drainage layer without benefiting plant growth.',
    icon: Waves,
  },
];

export function SoilWaterCycleDiagram() {
  const [selectedId, setSelectedId] = useState<SoilStateId>('optimal');
  const prefersReducedMotion = useSafeReducedMotion();

  const current =
    SOIL_STATES.find((state) => state.id === selectedId) ?? SOIL_STATES[1];

  return (
    <figure className="overflow-hidden rounded-xl border border-[#202A23]/12 bg-[#FFFFFF] p-5 sm:p-8">
      <div className="flex flex-col gap-4 border-b border-[#202A23]/10 pb-5 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="font-mono text-xs text-[#285B3A]">
            Fig. 3 — Interactive Conceptual Model (Illustrative Only · Not Trial Data)
          </p>
          <h3 className="mt-1 font-serif text-2xl text-[#202A23]">
            How Soil-Moisture State Guides Irrigation Decisions
          </h3>
        </div>

        {/* Interactive Soil State Selector */}
        <div
          role="group"
          aria-label="Select conceptual soil moisture condition"
          className="inline-flex flex-wrap gap-1 rounded-lg bg-[#F8F6EF] p-1"
        >
          {SOIL_STATES.map((state) => {
            const Icon = state.icon;
            const isActive = state.id === selectedId;
            return (
              <button
                key={state.id}
                type="button"
                onClick={() => setSelectedId(state.id)}
                aria-pressed={isActive}
                className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                  isActive
                    ? 'bg-[#285B3A] text-white'
                    : 'text-[#5B685E] hover:bg-white hover:text-[#202A23]'
                }`}
              >
                <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{state.shortLabel}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-6 grid items-center gap-8 lg:grid-cols-12">
        {/* Interactive Animated Cross-Section SVG */}
        <div className="lg:col-span-7">
          <svg
            viewBox="0 0 560 320"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            role="img"
            aria-label={`Conceptual soil cross-section illustrating ${current.label}`}
            className="h-auto w-full rounded-lg border border-[#202A23]/10 bg-[#F8F6EF]"
          >
            {/* Sky & Surface */}
            <rect x="0" y="0" width="560" height="122" fill="#F8F6EF" />

            {/* Topsoil */}
            <rect x="30" y="122" width="500" height="44" fill={current.soilTint} />
            {/* Root Zone */}
            <rect x="30" y="166" width="500" height="84" fill="#D9CCB6" />
            {/* Drainage Base */}
            <rect x="30" y="250" width="500" height="52" rx="4" fill="#C7B89E" />

            {/* Animated Wetting Front */}
            <motion.rect
              x="126"
              y="122"
              width="308"
              rx="22"
              fill="#7FB7C7"
              initial={false}
              animate={{
                height: current.wettingHeight,
                fillOpacity: current.wettingOpacity,
              }}
              transition={
                prefersReducedMotion
                  ? { duration: 0 }
                  : { duration: 0.45, ease: [0.16, 1, 0.3, 1] }
              }
            />

            {/* Layer dividers */}
            <line x1="30" y1="122" x2="530" y2="122" stroke="#285B3A" strokeWidth="1.5" strokeOpacity="0.5" />
            <line x1="30" y1="166" x2="530" y2="166" stroke="#202A23" strokeWidth="1" strokeDasharray="4 4" strokeOpacity="0.24" />
            <line x1="30" y1="250" x2="530" y2="250" stroke="#202A23" strokeWidth="1" strokeDasharray="4 4" strokeOpacity="0.24" />

            {/* Mung Bean Seedling */}
            <g>
              <path d="M280 122 V52" stroke="#285B3A" strokeWidth="3.2" strokeLinecap="round" />
              <path d="M280 86 C258 80, 244 70, 234 58 C252 54, 272 68, 280 86 Z" fill="#E5F1E7" stroke="#285B3A" strokeWidth="1.6" />
              <path d="M280 82 C302 76, 316 66, 326 54 C308 50, 288 64, 280 82 Z" fill="#285B3A" />
              <path d="M280 56 C272 40, 276 28, 284 26 C290 36, 288 48, 280 56 Z" fill="#3C754F" />
            </g>

            {/* Roots */}
            <g stroke="#5A4A36" strokeLinecap="round" fill="none">
              <path d="M280 122 C279 156, 282 186, 278 228" strokeWidth="2.4" />
              <path d="M279 144 C256 154, 236 168, 218 188" strokeWidth="1.5" />
              <path d="M281 148 C304 158, 324 172, 342 192" strokeWidth="1.5" />
              <path d="M279 174 C254 186, 238 202, 224 220" strokeWidth="1.2" />
              <path d="M280 180 C306 192, 322 206, 336 222" strokeWidth="1.2" />
            </g>

            {/* Evaporation lines when Dry */}
            {current.showEvaporation && (
              <motion.g
                stroke="#B07D4F"
                strokeWidth="1.5"
                strokeLinecap="round"
                animate={
                  prefersReducedMotion
                    ? undefined
                    : { y: [0, -7, 0], opacity: [0.4, 0.9, 0.4] }
                }
                transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
              >
                <path d="M168 112 C164 102, 172 94, 168 84" />
                <path d="M204 112 C200 102, 208 94, 204 84" />
                <path d="M362 112 C358 102, 366 94, 362 84" />
                <path d="M396 112 C392 102, 400 94, 396 84" />
              </motion.g>
            )}

            {/* Active Root Uptake Indicators */}
            {current.showRootUptake && (
              <motion.g
                fill="#285B3A"
                animate={
                  prefersReducedMotion
                    ? undefined
                    : { y: [4, -4, 4], opacity: [0.55, 1, 0.55] }
                }
                transition={{ duration: 2.0, repeat: Infinity, ease: 'easeInOut' }}
              >
                <circle cx="256" cy="176" r="3" />
                <circle cx="304" cy="182" r="3" />
                <circle cx="268" cy="198" r="2.8" />
                <circle cx="294" cy="202" r="2.8" />
              </motion.g>
            )}

            {/* Deep Percolation Loss Droplets when Over-watered */}
            {current.showPercolation && (
              <motion.g
                animate={
                  prefersReducedMotion
                    ? undefined
                    : { y: [0, 12, 0], opacity: [0.45, 1, 0.45] }
                }
                transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
              >
                {[196, 250, 310, 364].map((x) => (
                  <path
                    key={x}
                    d={`M${x} 254 C${x - 4} 262, ${x - 6} 266, ${x - 6} 270 C${x - 6} 274, ${x - 3.3} 277, ${x} 277 C${x + 3.3} 277, ${x + 6} 274, ${x + 6} 270 C${x + 6} 266, ${x + 4} 262, ${x} 254 Z`}
                    fill="#DCECF0"
                    stroke="#285B3A"
                    strokeWidth="1.2"
                  />
                ))}
              </motion.g>
            )}

            {/* Horizon Labels */}
            <g fontFamily="var(--font-mono)" fontSize="10" fill="#202A23" fillOpacity="0.72">
              <text x="44" y="148">TOPSOIL</text>
              <text x="44" y="212">ROOT ZONE</text>
              <text x="44" y="280">DRAINAGE</text>
            </g>

            {/* State label inside top right */}
            <text
              x="522"
              y="32"
              textAnchor="end"
              fontSize="11"
              fontWeight="600"
              fill="#285B3A"
              fontFamily="var(--font-mono)"
            >
              STATE: {current.shortLabel.toUpperCase()}
            </text>
            {current.showPercolation && (
              <text
                x="522"
                y="280"
                textAnchor="end"
                fontSize="10"
                fontWeight="600"
                fill="#202A23"
                fontFamily="var(--font-mono)"
              >
                PERCOLATION LOSS ↓
              </text>
            )}
          </svg>
        </div>

        {/* Dynamic Scheduling Comparison Readout */}
        <div className="space-y-4 lg:col-span-5">
          <div>
            <p className="font-mono text-xs text-[#285B3A]">Selected Condition</p>
            <h4 className="mt-1 font-serif text-2xl text-[#202A23]">
              {current.label}
            </h4>
            <p className="mt-2 text-sm leading-relaxed text-[#5B685E]">
              {current.explanation}
            </p>
          </div>

          <div className="space-y-3 border-t border-[#202A23]/10 pt-4">
            <div className="rounded-lg border border-[#202A23]/10 bg-[#F8F6EF] p-4">
              <p className="font-mono text-xs text-[#5B685E]">
                Group A · Fixed Schedule
              </p>
              <p className="mt-1 text-sm font-medium text-[#202A23]">
                {current.groupADecision}
              </p>
            </div>

            <div className="rounded-lg border border-[#285B3A]/25 bg-[#E5F1E7]/55 p-4">
              <p className="font-mono text-xs text-[#285B3A]">
                Group B · Soil-Moisture-Informed
              </p>
              <p className="mt-1 text-sm font-medium text-[#202A23]">
                {current.groupBDecision}
              </p>
            </div>
          </div>
        </div>
      </div>

      <figcaption className="mt-5 border-t border-[#202A23]/8 pt-3 text-xs leading-relaxed text-[#5B685E]">
        Interactive conceptual diagram demonstrating why soil-moisture checks
        respond differently to root-zone dryness and excess moisture compared
        with a rigid timetable. Actual trial outcomes remain pending.
      </figcaption>
    </figure>
  );
}
