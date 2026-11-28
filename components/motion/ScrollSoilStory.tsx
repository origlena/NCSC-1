'use client';

import { useRef, useState } from 'react';
import { Droplets, Gauge, Sun } from 'lucide-react';
import {
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import { useSafeReducedMotion } from '@/hooks/use-safe-reduced-motion';

const STORY_CHAPTERS = [
  {
    id: 'surface',
    step: 'Phase 01',
    title: 'Surface Evaporation Shifts Daily',
    summary:
      'Sunlight, ambient warmth, and humidity change how quickly the upper soil horizon dries. A fixed timetable assumes identical daily moisture loss even when weather fluctuates.',
    metricLabel: 'Topsoil Horizon (0–3 cm)',
    icon: Sun,
  },
  {
    id: 'root-zone',
    step: 'Phase 02',
    title: 'Moisture Reaches the Active Root Zone',
    summary:
      'Mung bean (Vigna radiata) draws water primarily from its shallow fibrous root zone. Checking root-zone moisture—via calibrated pot mass or sensor reading—reveals whether available water is already present.',
    metricLabel: 'Active Root Zone (3–12 cm)',
    icon: Gauge,
  },
  {
    id: 'drainage',
    step: 'Phase 03',
    title: 'Preventing Excess Percolation Loss',
    summary:
      'Irrigating already moist soil pushes water past the roots into the drainage base. Soil-moisture-informed scheduling tests whether holding unnecessary watering reduces total supplied volume (mL) while sustaining plant growth.',
    metricLabel: 'Subsoil & Drainage Base',
    icon: Droplets,
  },
] as const;

export function ScrollSoilStory() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const prefersReducedMotion = useSafeReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 75%', 'end 65%'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    restDelta: 0.001,
  });

  useMotionValueEvent(smoothProgress, 'change', (v) => {
    if (v < 0.36) {
      setActiveIndex(0);
    } else if (v < 0.72) {
      setActiveIndex(1);
    } else {
      setActiveIndex(2);
    }
  });

  // Scroll-scrubbed transforms for the botanical cross-section SVG
  const wettingHeight = useTransform(smoothProgress, [0, 0.45, 0.9], [28, 128, 198]);
  const wettingOpacity = useTransform(smoothProgress, [0, 0.25, 0.75, 1], [0.35, 0.78, 0.9, 0.95]);
  const rootDraw = useTransform(smoothProgress, [0.1, 0.65], [0.25, 1]);
  const needleX = useTransform(smoothProgress, [0, 0.5, 1], [358, 412, 460]);
  const dropletY = useTransform(smoothProgress, [0, 0.45], [88, 152]);
  const dropletOpacity = useTransform(smoothProgress, [0, 0.15, 0.42, 0.55], [0.85, 1, 0.75, 0]);
  const runoffOpacity = useTransform(smoothProgress, [0.72, 0.9], [0, 1]);
  const runoffY = useTransform(smoothProgress, [0.72, 1], [326, 350]);
  const sunOpacity = useTransform(smoothProgress, [0, 0.35, 0.6], [1, 0.7, 0.28]);

  return (
    <section
      ref={containerRef}
      aria-labelledby="scroll-soil-story-heading"
      className="border-b border-[#202A23]/10 bg-[#FFFFFF]"
    >
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="max-w-3xl">
          <p className="font-mono text-xs text-[#285B3A]">
            Scroll-Guided Scientific Visual · Conceptual Soil Physics
          </p>
          <h2
            id="scroll-soil-story-heading"
            className="mt-2 font-serif text-3xl text-[#202A23] sm:text-4xl"
          >
            Follow Water Movement Through the Soil Profile
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#5B685E] sm:text-base">
            Scroll gently through the three soil-water phases below to trace how
            irrigation water enters the topsoil, hydrates the mung bean root
            zone, and drains away if applied beyond root capacity.
          </p>
        </div>

        <div className="mt-10 grid items-start gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left: Sticky Scrubbed Botanical Cross-Section */}
          <div className="lg:sticky lg:top-24 lg:col-span-7">
            <figure className="overflow-hidden rounded-xl border border-[#202A23]/12 bg-[#F8F6EF] p-5 sm:p-6">
              <div className="mb-4 flex items-center justify-between text-xs text-[#5B685E]">
                <span className="font-mono text-[#285B3A]">
                  Scroll-Linked Model · Phase 0{activeIndex + 1} / 03
                </span>
                <span className="font-mono">Illustrative Only</span>
              </div>

              <svg
                viewBox="0 0 540 390"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                role="img"
                aria-label="Scroll-animated soil cross-section illustrating surface evaporation, mung bean root-zone infiltration, and deep percolation drainage."
                className="h-auto w-full rounded-lg border border-[#202A23]/8 bg-[#FAF9F4]"
              >
                {/* Warm sun rays (Phase 1) */}
                <motion.g style={{ opacity: prefersReducedMotion ? 0.65 : sunOpacity }}>
                  <circle cx="82" cy="48" r="15" fill="#E8DFCE" stroke="#285B3A" strokeWidth="1.2" />
                  <line x1="82" y1="24" x2="82" y2="14" stroke="#285B3A" strokeWidth="1.2" strokeLinecap="round" />
                  <line x1="106" y1="48" x2="116" y2="48" stroke="#285B3A" strokeWidth="1.2" strokeLinecap="round" />
                  <line x1="99" y1="31" x2="107" y2="23" stroke="#285B3A" strokeWidth="1.2" strokeLinecap="round" />
                  <text
                    x="82"
                    y="82"
                    textAnchor="middle"
                    fontSize="9.5"
                    fill="#5B685E"
                    fontFamily="var(--font-mono)"
                  >
                    EVAPORATION
                  </text>
                </motion.g>

                {/* Soil Horizons */}
                <rect x="28" y="156" width="484" height="50" fill="#D5C8B3" />
                <rect x="28" y="206" width="484" height="104" fill="#DDD2BE" />
                <rect x="28" y="310" width="484" height="58" rx="6" fill="#C7B9A1" />

                {/* Horizon Dividers */}
                <line x1="28" y1="156" x2="512" y2="156" stroke="#202A23" strokeOpacity="0.3" strokeWidth="1.2" />
                <line x1="28" y1="206" x2="512" y2="206" stroke="#202A23" strokeOpacity="0.18" strokeDasharray="4 4" />
                <line x1="28" y1="310" x2="512" y2="310" stroke="#202A23" strokeOpacity="0.22" strokeDasharray="4 4" />

                {/* Scrubbed Wetting Front */}
                <motion.rect
                  x="130"
                  y="156"
                  width="206"
                  rx="24"
                  fill="#6BA6BA"
                  style={{
                    height: prefersReducedMotion ? 128 : wettingHeight,
                    opacity: prefersReducedMotion ? 0.52 : wettingOpacity,
                  }}
                />

                {/* Descending Surface Droplets (Phase 1 -> 2) */}
                <motion.g
                  style={{
                    y: prefersReducedMotion ? 0 : dropletY,
                    opacity: prefersReducedMotion ? 0.7 : dropletOpacity,
                  }}
                >
                  {[196, 232, 268].map((dx, i) => (
                    <path
                      key={dx}
                      d={`M${dx} ${i % 2 === 0 ? 0 : 12} C${dx - 4} ${i % 2 === 0 ? 7 : 19}, ${dx - 6} ${i % 2 === 0 ? 11 : 23}, ${dx - 6} ${i % 2 === 0 ? 14 : 26} C${dx - 6} ${i % 2 === 0 ? 17.5 : 29.5}, ${dx - 3.3} ${i % 2 === 0 ? 20 : 32}, ${dx} ${i % 2 === 0 ? 20 : 32} C${dx + 3.3} ${i % 2 === 0 ? 20 : 32}, ${dx + 6} ${i % 2 === 0 ? 17.5 : 29.5}, ${dx + 6} ${i % 2 === 0 ? 14 : 26} C${dx + 6} ${i % 2 === 0 ? 11 : 23}, ${dx + 4} ${i % 2 === 0 ? 7 : 19}, ${dx} ${i % 2 === 0 ? 0 : 12} Z`}
                      fill="#DCECF0"
                      stroke="#285B3A"
                      strokeWidth="1.2"
                    />
                  ))}
                </motion.g>

                {/* Mung Bean Plant Stem & Leaves */}
                <path
                  d="M232 156 C232 128, 232 104, 232 72"
                  stroke="#285B3A"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                />
                <path
                  d="M232 114 C214 102, 198 100, 186 88 C206 86, 222 96, 232 114 Z"
                  fill="#285B3A"
                />
                <path
                  d="M232 104 C250 92, 268 88, 282 74 C262 74, 244 86, 232 104 Z"
                  fill="#285B3A"
                />
                <path
                  d="M232 76 C224 58, 224 44, 232 34 C240 44, 240 58, 232 76 Z"
                  fill="#E5F1E7"
                  stroke="#285B3A"
                  strokeWidth="1.5"
                />

                {/* Root System Drawn Progressively on Scroll */}
                <motion.path
                  d="M232 156 C232 192, 230 236, 230 296"
                  stroke="#202A23"
                  strokeOpacity="0.72"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  pathLength={prefersReducedMotion ? 1 : undefined}
                  style={prefersReducedMotion ? undefined : { pathLength: rootDraw }}
                />
                <motion.path
                  d="M231 182 C210 198, 188 214, 168 238"
                  stroke="#202A23"
                  strokeOpacity="0.6"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  pathLength={prefersReducedMotion ? 1 : undefined}
                  style={prefersReducedMotion ? undefined : { pathLength: rootDraw }}
                />
                <motion.path
                  d="M232 190 C254 206, 276 220, 294 244"
                  stroke="#202A23"
                  strokeOpacity="0.6"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  pathLength={prefersReducedMotion ? 1 : undefined}
                  style={prefersReducedMotion ? undefined : { pathLength: rootDraw }}
                />
                <motion.path
                  d="M230 222 C208 242, 192 260, 178 282"
                  stroke="#202A23"
                  strokeOpacity="0.52"
                  strokeWidth="1.3"
                  strokeLinecap="round"
                  pathLength={prefersReducedMotion ? 1 : undefined}
                  style={prefersReducedMotion ? undefined : { pathLength: rootDraw }}
                />
                <motion.path
                  d="M230 228 C252 246, 268 264, 282 286"
                  stroke="#202A23"
                  strokeOpacity="0.52"
                  strokeWidth="1.3"
                  strokeLinecap="round"
                  pathLength={prefersReducedMotion ? 1 : undefined}
                  style={prefersReducedMotion ? undefined : { pathLength: rootDraw }}
                />

                {/* Deep Percolation Loss Droplets (Phase 3) */}
                <motion.g
                  style={{
                    opacity: prefersReducedMotion ? 0.5 : runoffOpacity,
                    y: prefersReducedMotion ? 0 : runoffY,
                  }}
                >
                  {[182, 232, 280].map((rx) => (
                    <circle
                      key={rx}
                      cx={rx}
                      cy="0"
                      r="4.5"
                      fill="#DCECF0"
                      stroke="#285B3A"
                      strokeWidth="1.2"
                    />
                  ))}
                  <text
                    x="232"
                    y="20"
                    textAnchor="middle"
                    fontSize="9.5"
                    fill="#202A23"
                    fontFamily="var(--font-mono)"
                  >
                    EXCESS PERCOLATION BELOW ROOTS
                  </text>
                </motion.g>

                {/* Live Moisture Gauge Callout */}
                <g>
                  <rect
                    x="342"
                    y="42"
                    width="154"
                    height="78"
                    rx="8"
                    fill="#FFFFFF"
                    stroke="#202A23"
                    strokeOpacity="0.14"
                  />
                  <text
                    x="354"
                    y="62"
                    fontSize="10"
                    fontWeight="600"
                    fill="#202A23"
                    fontFamily="var(--font-mono)"
                  >
                    ROOT-ZONE GAUGE
                  </text>
                  <rect x="354" y="74" width="130" height="8" rx="4" fill="#F1EDE3" />
                  <rect x="394" y="74" width="46" height="8" rx="4" fill="#E5F1E7" />
                  <rect x="440" y="74" width="44" height="8" rx="4" fill="#DCECF0" />
                  <motion.circle
                    cy="78"
                    r="5.5"
                    fill="#285B3A"
                    stroke="#FFFFFF"
                    strokeWidth="2"
                    style={{ cx: prefersReducedMotion ? 414 : needleX }}
                  />
                  <text x="354" y="102" fontSize="9" fill="#5B685E" fontFamily="var(--font-mono)">
                    DRY
                  </text>
                  <text
                    x="418"
                    y="102"
                    textAnchor="middle"
                    fontSize="9"
                    fontWeight="600"
                    fill="#285B3A"
                    fontFamily="var(--font-mono)"
                  >
                    TARGET
                  </text>
                  <text
                    x="484"
                    y="102"
                    textAnchor="end"
                    fontSize="9"
                    fill="#5B685E"
                    fontFamily="var(--font-mono)"
                  >
                    EXCESS
                  </text>
                </g>

                {/* Horizon Labels */}
                <g fontFamily="var(--font-mono)" fontSize="9.5" fill="#202A23" fillOpacity="0.65">
                  <text x="42" y="185">TOPSOIL</text>
                  <text x="42" y="256">ROOT ZONE</text>
                  <text x="42" y="344">DRAINAGE</text>
                </g>
              </svg>

              {/* Continuous Scrub Progress Bar */}
              <div className="mt-4 flex items-center gap-3">
                <span className="font-mono text-[11px] text-[#5B685E]">SCROLL</span>
                <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-[#202A23]/10">
                  <motion.div
                    className="h-full origin-left bg-[#285B3A]"
                    style={{ scaleX: prefersReducedMotion ? 1 : smoothProgress }}
                  />
                </div>
                <span className="font-mono text-[11px] text-[#285B3A] tabular-nums">
                  0{activeIndex + 1}/03
                </span>
              </div>
            </figure>
          </div>

          {/* Right: 3 Scroll-Synced Editorial Narrative Chapters */}
          <div className="space-y-6 lg:col-span-5 lg:py-4">
            {STORY_CHAPTERS.map((chapter, index) => {
              const Icon = chapter.icon;
              const isActive = activeIndex === index;

              return (
                <motion.article
                  key={chapter.id}
                  initial={prefersReducedMotion ? false : { opacity: 0.65, y: 12 }}
                  animate={prefersReducedMotion ? { opacity: 1, y: 0 } : undefined}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={
                    prefersReducedMotion
                      ? { duration: 0 }
                      : { duration: 0.4, ease: [0.16, 1, 0.3, 1] }
                  }
                  className={`rounded-xl border p-6 transition-all duration-300 ${
                    isActive
                      ? 'border-[#285B3A]/40 bg-[#F8F6EF] shadow-sm'
                      : 'border-[#202A23]/10 bg-[#FFFFFF] opacity-80'
                  }`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono text-xs font-semibold text-[#285B3A]">
                      {chapter.step} · {chapter.metricLabel}
                    </span>
                    <div
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border transition-colors ${
                        isActive
                          ? 'border-[#285B3A]/30 bg-[#E5F1E7] text-[#285B3A]'
                          : 'border-[#202A23]/10 bg-[#F8F6EF] text-[#5B685E]'
                      }`}
                      aria-hidden="true"
                    >
                      <Icon className="h-4 w-4" />
                    </div>
                  </div>
                  <h3 className="mt-4 font-serif text-2xl leading-snug text-[#202A23]">
                    {chapter.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#5B685E]">
                    {chapter.summary}
                  </p>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
