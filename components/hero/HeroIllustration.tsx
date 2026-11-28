'use client';

import { motion } from 'motion/react';
import { useSafeReducedMotion } from '@/hooks/use-safe-reduced-motion';

export function HeroIllustration() {
  const prefersReducedMotion = useSafeReducedMotion();

  return (
    <figure className="relative w-full overflow-hidden rounded-xl border border-[#202A23]/12 bg-[#FFFFFF] p-5 sm:p-6">
      <div className="mb-3 flex flex-col gap-0.5 text-xs text-[#5B685E] sm:flex-row sm:items-center sm:justify-between">
        <span>Fig. 1 — Controlled Root-Zone Moisture Observation</span>
        <span className="font-mono italic whitespace-nowrap tabular-nums">
          Vigna radiata
        </span>
      </div>

      <svg
        viewBox="0 0 560 440"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="Scientific botanical diagram of a mung bean plant growing in layered soil with roots, falling water droplets, and a root-zone soil moisture indicator probe."
        className="h-auto w-full"
      >
        <defs>
          <linearGradient id="skyBackdrop" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#F8F6EF" />
            <stop offset="100%" stopColor="#FFFFFF" />
          </linearGradient>
          <linearGradient id="moistureZone" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#DCECF0" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#DCECF0" stopOpacity="0.15" />
          </linearGradient>
        </defs>

        {/* Background canvas */}
        <rect x="0" y="0" width="560" height="440" rx="8" fill="url(#skyBackdrop)" />

        {/* Subtle botanical reference scale lines on left */}
        <g stroke="#202A23" strokeOpacity="0.12" strokeWidth="1">
          <line x1="28" y1="70" x2="42" y2="70" />
          <line x1="28" y1="120" x2="38" y2="120" />
          <line x1="28" y1="170" x2="42" y2="170" />
          <line x1="28" y1="220" x2="38" y2="220" />
          <line x1="28" y1="270" x2="42" y2="270" />
          <line x1="28" y1="330" x2="42" y2="330" />
          <line x1="28" y1="380" x2="42" y2="380" />
          <line x1="28" y1="70" x2="28" y2="380" />
        </g>
        <text x="24" y="56" fontSize="10" fill="#5B685E" fontFamily="var(--font-mono)">
          HEIGHT / DEPTH
        </text>

        {/* Soil cross-section layers */}
        {/* Layer 1: Surface mulch / topsoil horizon */}
        <rect x="58" y="232" width="444" height="58" fill="#E8DFCE" />
        {/* Layer 2: Active root-zone loam */}
        <rect x="58" y="290" width="444" height="72" fill="#D9CCB6" />
        {/* Layer 3: Subsoil & drainage base */}
        <rect x="58" y="362" width="444" height="48" rx="4" fill="#C7B89E" />

        {/* Subtle moisture wetting front around roots */}
        <motion.ellipse
          cx="268"
          cy="296"
          rx="92"
          ry="52"
          fill="url(#moistureZone)"
          animate={
            prefersReducedMotion
              ? undefined
              : { scale: [0.97, 1.03, 0.97], opacity: [0.82, 1, 0.82] }
          }
          style={{ transformOrigin: '268px 296px' }}
          transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
        />

        {/* Soil horizon boundary lines */}
        <line x1="58" y1="232" x2="502" y2="232" stroke="#285B3A" strokeWidth="1.5" strokeOpacity="0.45" />
        <line x1="58" y1="290" x2="502" y2="290" stroke="#202A23" strokeWidth="1" strokeDasharray="4 4" strokeOpacity="0.25" />
        <line x1="58" y1="362" x2="502" y2="362" stroke="#202A23" strokeWidth="1" strokeDasharray="4 4" strokeOpacity="0.25" />

        {/* Soil texture speckles (mineral grains & pebbles) */}
        <g fill="#202A23" fillOpacity="0.16">
          <circle cx="96" cy="256" r="1.5" />
          <circle cx="134" cy="268" r="1.2" />
          <circle cx="178" cy="249" r="1.5" />
          <circle cx="348" cy="261" r="1.3" />
          <circle cx="430" cy="252" r="1.6" />
          <circle cx="115" cy="322" r="1.8" />
          <circle cx="195" cy="340" r="1.5" />
          <circle cx="332" cy="334" r="1.6" />
          <circle cx="452" cy="316" r="1.4" />
        </g>
        {/* Drainage pebbles */}
        <g fill="#9E8F76" fillOpacity="0.45">
          <ellipse cx="95" cy="386" rx="9" ry="5" />
          <ellipse cx="142" cy="390" rx="7" ry="4" />
          <ellipse cx="215" cy="388" rx="10" ry="5" />
          <ellipse cx="290" cy="392" rx="8" ry="4" />
          <ellipse cx="364" cy="386" rx="9" ry="5" />
          <ellipse cx="445" cy="390" rx="10" ry="5" />
        </g>

        {/* Soil layer labels on right */}
        <g fontFamily="var(--font-sans)" fontSize="11" fill="#202A23" fillOpacity="0.72">
          <text x="418" y="258">Topsoil</text>
          <text x="418" y="328">Root Zone</text>
          <text x="418" y="390">Drainage Base</text>
        </g>

        {/* Mung bean fibrous root system */}
        <g stroke="#5A4A36" strokeLinecap="round" fill="none">
          {/* Primary taproot */}
          <path d="M268 232 C267 265, 270 302, 266 346" strokeWidth="2.6" />
          {/* Lateral roots left */}
          <path d="M267 254 C244 264, 224 274, 204 294" strokeWidth="1.6" />
          <path d="M236 268 C228 282, 218 292, 210 308" strokeWidth="1.1" />
          <path d="M267 282 C242 294, 220 314, 198 332" strokeWidth="1.4" />
          <path d="M267 308 C252 320, 238 332, 226 348" strokeWidth="1.1" />
          {/* Lateral roots right */}
          <path d="M269 258 C294 268, 314 282, 330 302" strokeWidth="1.6" />
          <path d="M302 276 C312 290, 318 302, 326 318" strokeWidth="1.1" />
          <path d="M268 292 C292 304, 312 318, 334 334" strokeWidth="1.3" />
          <path d="M267 316 C282 328, 294 338, 304 352" strokeWidth="1.1" />
        </g>

        {/* Subtle root nodules characteristic of legumes (Vigna radiata) */}
        <g fill="#E5F1E7" stroke="#5A4A36" strokeWidth="1">
          <circle cx="242" cy="266" r="2.8" />
          <circle cx="294" cy="272" r="2.8" />
          <circle cx="248" cy="296" r="2.5" />
          <circle cx="288" cy="306" r="2.5" />
        </g>

        {/* Mung bean stem and foliage */}
        <motion.g
          animate={
            prefersReducedMotion
              ? undefined
              : { rotate: [-0.8, 0.8, -0.8] }
          }
          style={{ transformOrigin: '268px 232px' }}
          transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
        >
          {/* Main upright stem */}
          <path
            d="M268 232 C268 194, 266 156, 268 106"
            stroke="#285B3A"
            strokeWidth="3.4"
            strokeLinecap="round"
          />

          {/* Lower primary opposite leaves */}
          <path
            d="M268 186 C246 184, 226 174, 210 160"
            stroke="#285B3A"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <path
            d="M210 160 C186 156, 174 170, 184 186 C198 194, 224 188, 240 174 Z"
            fill="#E5F1E7"
            stroke="#285B3A"
            strokeWidth="1.8"
          />
          <path
            d="M268 184 C290 180, 310 170, 326 156"
            stroke="#285B3A"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <path
            d="M326 156 C350 152, 362 166, 352 182 C338 190, 312 184, 296 170 Z"
            fill="#E5F1E7"
            stroke="#285B3A"
            strokeWidth="1.8"
          />

          {/* Upper trifoliate leaf cluster (left branch) */}
          <path
            d="M268 144 C244 134, 226 120, 212 106"
            stroke="#285B3A"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M212 106 C190 92, 166 96, 162 114 C174 128, 198 124, 212 106 Z"
            fill="#285B3A"
            fillOpacity="0.88"
          />
          <path
            d="M224 114 C214 90, 224 72, 240 76 C248 92, 240 108, 224 114 Z"
            fill="#3C754F"
          />
          <path
            d="M220 116 C200 120, 188 136, 200 144 C216 144, 226 132, 220 116 Z"
            fill="#E5F1E7"
            stroke="#285B3A"
            strokeWidth="1.6"
          />

          {/* Upper trifoliate leaf cluster (right branch) */}
          <path
            d="M268 134 C292 124, 310 112, 324 98"
            stroke="#285B3A"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M324 98 C346 84, 370 88, 374 106 C362 120, 338 116, 324 98 Z"
            fill="#285B3A"
            fillOpacity="0.9"
          />
          <path
            d="M312 106 C322 82, 312 64, 296 68 C288 84, 296 100, 312 106 Z"
            fill="#3C754F"
          />

          {/* Apical emerging shoot */}
          <path
            d="M268 106 C256 84, 262 62, 272 56 C280 68, 278 90, 268 106 Z"
            fill="#285B3A"
          />
          <path
            d="M268 106 C282 88, 286 72, 278 62"
            stroke="#E5F1E7"
            strokeWidth="1.2"
            strokeLinecap="round"
          />
        </motion.g>

        {/* Water droplets indicating controlled measured irrigation */}
        <motion.g
          animate={
            prefersReducedMotion
              ? undefined
              : { y: [0, 7, 0], opacity: [0.85, 1, 0.85] }
          }
          transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
        >
          <path
            d="M192 64 C186 74, 182 80, 182 86 C182 92, 186.5 96, 192 96 C197.5 96, 202 92, 202 86 C202 80, 198 74, 192 64 Z"
            fill="#DCECF0"
            stroke="#285B3A"
            strokeWidth="1.4"
          />
          <path
            d="M148 134 C144 141, 141 145, 141 149 C141 153, 144 156, 148 156 C152 156, 155 153, 155 149 C155 145, 152 141, 148 134 Z"
            fill="#DCECF0"
            stroke="#285B3A"
            strokeWidth="1.3"
          />
          <path
            d="M188 192 C184.5 198, 182 202, 182 205.5 C182 209, 184.7 211.5, 188 211.5 C191.3 211.5, 194 209, 194 205.5 C194 202, 191.5 198, 188 192 Z"
            fill="#DCECF0"
            stroke="#285B3A"
            strokeWidth="1.3"
          />
        </motion.g>

        {/* Subtle Soil Moisture Observation Probe & Readout Card */}
        <g>
          {/* Probe prongs inserted into active root zone */}
          <rect x="358" y="212" width="16" height="24" rx="3" fill="#202A23" />
          <line x1="362" y1="236" x2="362" y2="318" stroke="#202A23" strokeWidth="2.4" strokeLinecap="round" />
          <line x1="370" y1="236" x2="370" y2="318" stroke="#202A23" strokeWidth="2.4" strokeLinecap="round" />

          {/* Wire leading to indicator module */}
          <path
            d="M374 222 C398 222, 404 198, 412 184"
            stroke="#202A23"
            strokeOpacity="0.45"
            strokeWidth="1.4"
            strokeDasharray="3 3"
          />

          {/* Minimal indicator display card (no fake reading — labeled 'Moisture Check') */}
          <rect
            x="386"
            y="126"
            width="126"
            height="64"
            rx="6"
            fill="#FFFFFF"
            stroke="#202A23"
            strokeOpacity="0.16"
            strokeWidth="1.2"
          />
          <text
            x="398"
            y="146"
            fontSize="10"
            fontWeight="600"
            fill="#285B3A"
            fontFamily="var(--font-sans)"
          >
            Soil Moisture Check
          </text>
          {/* Conceptual scale bar (Dry -> Target -> Wet) */}
          <rect x="398" y="156" width="102" height="8" rx="4" fill="#F8F6EF" stroke="#202A23" strokeOpacity="0.12" />
          <rect x="434" y="156" width="38" height="8" rx="2" fill="#DCECF0" />
          <line x1="452" y1="153" x2="452" y2="167" stroke="#285B3A" strokeWidth="2" />
          <text x="398" y="179" fontSize="9" fill="#5B685E" fontFamily="var(--font-mono)">
            DRY
          </text>
          <text x="434" y="179" fontSize="9" fill="#285B3A" fontFamily="var(--font-mono)">
            TARGET
          </text>
          <text x="482" y="179" fontSize="9" fill="#5B685E" fontFamily="var(--font-mono)">
            WET
          </text>
        </g>

        {/* Caption callout lines */}
        <g fontFamily="var(--font-sans)" fontSize="11" fill="#5B685E">
          <text x="56" y="80" fill="#202A23" fontWeight="600">Measured Supply</text>
          <text x="56" y="96" fontSize="10">Logged in mL per pot</text>
        </g>
      </svg>

      <figcaption className="mt-3 border-t border-[#202A23]/8 pt-3 text-xs leading-relaxed text-[#5B685E]">
        Conceptual diagram illustrating root-zone moisture inspection prior to
        irrigation in controlled mung bean pots. Threshold calibration will be
        finalized before sowing.
      </figcaption>
    </figure>
  );
}
