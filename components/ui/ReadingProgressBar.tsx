'use client';

import { motion, useScroll, useSpring } from 'motion/react';
import { useSafeReducedMotion } from '@/hooks/use-safe-reduced-motion';

export function ReadingProgressBar() {
  const prefersReducedMotion = useSafeReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className={`fixed inset-x-0 top-16 z-30 h-[2px] origin-left bg-[#285B3A] ${
        prefersReducedMotion ? 'hidden' : ''
      }`}
    />
  );
}
