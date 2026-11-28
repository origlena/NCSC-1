'use client';

import { useState } from 'react';
import Image, { type StaticImageData } from 'next/image';
import { Sprout } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';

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
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.figure
      initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      className="overflow-hidden rounded-xl border border-[#202A23]/12 bg-[#FFFFFF]"
    >
      <div className="flex flex-col gap-0.5 border-b border-[#202A23]/8 px-5 py-3 text-xs text-[#5B685E] sm:flex-row sm:items-center sm:justify-between">
        <span className="font-mono text-[#285B3A]">{plateNumber}</span>
        <span>{title}</span>
      </div>

      <div className={`relative w-full overflow-hidden bg-[#F8F6EF] ${aspectClass}`}>
        {hasError ? (
          <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#F8F6EF] via-[#E5F1E7]/50 to-[#DCECF0]/40 p-6 text-center">
            <Sprout className="h-8 w-8 text-[#285B3A]" aria-hidden="true" />
            <p className="mt-2 font-serif text-lg text-[#202A23]">{title}</p>
            <p className="mt-1 text-xs text-[#5B685E]">{plateNumber}</p>
          </div>
        ) : (
          <Image
            src={src}
            alt={alt}
            fill
            priority={priority}
            referrerPolicy="no-referrer"
            onError={() => setHasError(true)}
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 1100px"
            className="object-cover transition-transform duration-500 ease-out hover:scale-[1.015]"
          />
        )}
      </div>

      <figcaption className="border-t border-[#202A23]/8 px-5 py-3 text-xs leading-relaxed text-[#5B685E]">
        {caption}
      </figcaption>
    </motion.figure>
  );
}
