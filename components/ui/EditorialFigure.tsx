'use client';

import { useRef, useState } from 'react';
import Image, { type StaticImageData } from 'next/image';
import { Sprout } from 'lucide-react';
import { motion, useScroll, useTransform } from 'motion/react';
import { useSafeReducedMotion } from '@/hooks/use-safe-reduced-motion';

interface EditorialFigureProps {
  src: StaticImageData;
  alt: string;
  plateNumber: string;
  title: string;
  caption: string;
  aspectClass?: string;
  priority?: boolean;
}

export function EditorialFigure({
  src,
  alt,
  plateNumber,
  title,
  caption,
  aspectClass = 'aspect-[16/9]',
  priority = false,
}: EditorialFigureProps) {
  const [hasError, setHasError] = useState(false);
  const frameRef = useRef<HTMLDivElement | null>(null);
  const prefersReducedMotion = useSafeReducedMotion();

  const { scrollYProgress } = useScroll({
    target: frameRef,
    offset: ['start end', 'end start'],
  });

  const parallaxY = useTransform(scrollYProgress, [0, 1], ['-3.5%', '3.5%']);

  return (
    <motion.figure
      initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
      animate={prefersReducedMotion ? { opacity: 1, y: 0 } : undefined}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={
        prefersReducedMotion
          ? { duration: 0 }
          : { duration: 0.55, ease: [0.16, 1, 0.3, 1] }
      }
      className="group overflow-hidden rounded-xl border border-[#202A23]/12 bg-[#FFFFFF] transition-shadow duration-300 hover:shadow-md"
    >
      <div className="flex flex-col gap-0.5 border-b border-[#202A23]/8 px-5 py-3 text-xs text-[#5B685E] sm:flex-row sm:items-center sm:justify-between">
        <span className="font-mono text-[#285B3A]">{plateNumber}</span>
        <span>{title}</span>
      </div>

      <div
        ref={frameRef}
        className={`relative w-full overflow-hidden bg-[#F8F6EF] ${aspectClass}`}
      >
        {hasError ? (
          <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#F8F6EF] via-[#E5F1E7]/50 to-[#DCECF0]/40 p-6 text-center">
            <Sprout className="h-8 w-8 text-[#285B3A]" aria-hidden="true" />
            <p className="mt-2 font-serif text-lg text-[#202A23]">{title}</p>
            <p className="mt-1 text-xs text-[#5B685E]">{plateNumber}</p>
          </div>
        ) : (
          <motion.div
            initial={
              prefersReducedMotion
                ? false
                : { clipPath: 'inset(6% 0% 6% 0% round 4px)', scale: 1.09 }
            }
            animate={
              prefersReducedMotion
                ? { clipPath: 'inset(0% 0% 0% 0% round 0px)', scale: 1 }
                : undefined
            }
            whileInView={
              prefersReducedMotion
                ? undefined
                : { clipPath: 'inset(0% 0% 0% 0% round 0px)', scale: 1.07 }
            }
            viewport={{ once: true, amount: 0.15 }}
            transition={
              prefersReducedMotion
                ? { duration: 0 }
                : { duration: 0.75, ease: [0.16, 1, 0.3, 1] }
            }
            style={prefersReducedMotion ? undefined : { y: parallaxY }}
            className="relative h-full w-full will-change-transform"
          >
            <Image
              src={src}
              alt={alt}
              fill
              priority={priority}
              referrerPolicy="no-referrer"
              onError={() => setHasError(true)}
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 1100px"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]"
            />
          </motion.div>
        )}
      </div>

      <figcaption className="border-t border-[#202A23]/8 px-5 py-3 text-xs leading-relaxed text-[#5B685E]">
        {caption}
      </figcaption>
    </motion.figure>
  );
}
