'use client';

import { useState, type ReactNode } from 'react';
import { usePathname } from 'next/navigation';
import { ArrowUp } from 'lucide-react';
import {
  AnimatePresence,
  MotionConfig,
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
} from 'motion/react';
import { useSafeReducedMotion } from '@/hooks/use-safe-reduced-motion';

export const EDITORIAL_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

export function PageTransition({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const prefersReducedMotion = useSafeReducedMotion();

  return (
    <motion.div
      key={pathname}
      initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={
        prefersReducedMotion
          ? { duration: 0 }
          : { duration: 0.36, ease: EDITORIAL_EASE }
      }
    >
      {children}
    </motion.div>
  );
}

interface HeroTextRevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

export function HeroTextReveal({
  children,
  delay = 0,
  className = '',
}: HeroTextRevealProps) {
  const prefersReducedMotion = useSafeReducedMotion();

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={
        prefersReducedMotion
          ? { duration: 0 }
          : { duration: 0.55, delay, ease: EDITORIAL_EASE }
      }
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface StaggerGroupProps {
  children: ReactNode;
  className?: string;
  staggerDelay?: number;
}

export function StaggerGroup({
  children,
  className = '',
  staggerDelay = 0.06,
}: StaggerGroupProps) {
  const prefersReducedMotion = useSafeReducedMotion();

  return (
    <motion.div
      initial={prefersReducedMotion ? false : 'hidden'}
      animate={prefersReducedMotion ? 'visible' : undefined}
      whileInView="visible"
      viewport={{ once: true, amount: 0.08 }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: prefersReducedMotion ? 0 : staggerDelay,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface StaggerItemProps {
  children: ReactNode;
  className?: string;
  hoverLift?: boolean;
}

export function StaggerItem({
  children,
  className = '',
  hoverLift = false,
}: StaggerItemProps) {
  const prefersReducedMotion = useSafeReducedMotion();

  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 16 },
        visible: {
          opacity: 1,
          y: 0,
          transition: prefersReducedMotion
            ? { duration: 0 }
            : { duration: 0.45, ease: EDITORIAL_EASE },
        },
      }}
      whileHover={
        hoverLift && !prefersReducedMotion
          ? {
              y: -3,
              transition: { duration: 0.2, ease: EDITORIAL_EASE },
            }
          : undefined
      }
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function ScrollRule({ className = '' }: { className?: string }) {
  const prefersReducedMotion = useSafeReducedMotion();

  return (
    <motion.div
      aria-hidden="true"
      initial={prefersReducedMotion ? false : { scaleX: 0 }}
      animate={prefersReducedMotion ? { scaleX: 1 } : undefined}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={
        prefersReducedMotion
          ? { duration: 0 }
          : { duration: 0.7, ease: EDITORIAL_EASE }
      }
      className={`h-px w-full origin-left bg-[#202A23]/14 ${className}`}
    />
  );
}

export function BackToTopButton() {
  const prefersReducedMotion = useSafeReducedMotion();
  const { scrollY, scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });
  const [visible, setVisible] = useState(false);

  useMotionValueEvent(scrollY, 'change', (latest) => {
    setVisible(latest > 420);
  });

  const handleScrollTop = () => {
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          onClick={handleScrollTop}
          aria-label="Scroll back to top"
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.85, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.85, y: 12 }}
          whileHover={prefersReducedMotion ? undefined : { scale: 1.06, y: -2 }}
          whileTap={prefersReducedMotion ? undefined : { scale: 0.96 }}
          transition={
            prefersReducedMotion
              ? { duration: 0 }
              : { duration: 0.24, ease: EDITORIAL_EASE }
          }
          className="fixed bottom-6 right-6 z-40 flex h-11 w-11 items-center justify-center rounded-full bg-[#FFFFFF] text-[#285B3A] shadow-md ring-1 ring-[#202A23]/12 transition-colors hover:bg-[#E5F1E7]"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 44 44"
            className="pointer-events-none absolute inset-0 h-full w-full -rotate-90"
          >
            <circle
              cx="22"
              cy="22"
              r="20"
              fill="none"
              stroke="#202A23"
              strokeOpacity="0.08"
              strokeWidth="2"
            />
            <motion.circle
              cx="22"
              cy="22"
              r="20"
              fill="none"
              stroke="#285B3A"
              strokeWidth="2"
              strokeLinecap="round"
              pathLength={prefersReducedMotion ? 1 : undefined}
              style={prefersReducedMotion ? undefined : { pathLength: smoothProgress }}
            />
          </svg>
          <ArrowUp className="relative h-4 w-4" aria-hidden="true" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
