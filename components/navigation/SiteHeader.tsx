'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, ArrowRight } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useSafeReducedMotion } from '@/hooks/use-safe-reduced-motion';
import { researchConfig } from '@/lib/research-config';

const NAV_LINKS = [
  { href: '/research', label: 'Research' },
  { href: '/experiment', label: 'Experiment' },
  { href: '/data', label: 'Data' },
  { href: '/journal', label: 'Journal' },
  { href: '/resources', label: 'Resources' },
  { href: '/about', label: 'About' },
] as const;

export function SiteHeader() {
  const pathname = usePathname();
  const [openedForPath, setOpenedForPath] = useState<string | null>(null);
  const mobileOpen = openedForPath === pathname;
  const prefersReducedMotion = useSafeReducedMotion();

  useEffect(() => {
    if (!mobileOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpenedForPath(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-40 border-b border-[#202A23]/10 bg-[#F8F6EF]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-4 sm:px-6 lg:gap-8 lg:px-8">
        {/* Zone 1: Brand mark and single-line wordmark */}
        <Link
          href="/"
          className="flex shrink-0 items-center gap-2.5 whitespace-nowrap text-[#202A23] transition-opacity hover:opacity-85"
          aria-label="Farm Origlena Home"
        >
          <svg
            width="28"
            height="28"
            viewBox="0 0 64 64"
            fill="none"
            aria-hidden="true"
            className="shrink-0"
          >
            <rect width="64" height="64" rx="14" fill="#285B3A" />
            <path
              d="M32 14C24.5 23.5 18 30.8 18 38.5C18 46.2 24.3 52 32 52C39.7 52 46 46.2 46 38.5C46 30.8 39.5 23.5 32 14Z"
              fill="#DCECF0"
              fillOpacity="0.22"
              stroke="#DCECF0"
              strokeWidth="2.4"
            />
            <path
              d="M32 47V28"
              stroke="#F8F6EF"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <path
              d="M32 36C27.5 35.5 24.5 32.5 24 28C28.5 28.5 31.5 31.5 32 36Z"
              fill="#E5F1E7"
            />
            <path
              d="M32 32C36.5 31.5 39.5 28.5 40 24C35.5 24.5 32.5 27.5 32 32Z"
              fill="#F8F6EF"
            />
          </svg>
          <span className="font-serif text-xl tracking-tight text-[#285B3A] whitespace-nowrap">
            {researchConfig.brand.name}
          </span>
        </Link>

        {/* Zone 2: Clean single-line text navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-6 lg:flex"
        >
          {NAV_LINKS.map((item) => {
            const isActive =
              pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors ${
                  isActive
                    ? 'text-[#285B3A]'
                    : 'text-[#5B685E] hover:text-[#202A23]'
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId={
                      prefersReducedMotion ? undefined : 'active-nav-underline'
                    }
                    transition={{
                      type: 'spring',
                      stiffness: 380,
                      damping: 32,
                    }}
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-0.5 h-[2px] bg-[#285B3A]"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Zone 3: Primary CTA on desktop + mobile menu trigger */}
        <div className="flex shrink-0 items-center gap-3">
          <Link
            href="/research"
            className="hidden items-center gap-2 rounded-md bg-[#285B3A] px-4 py-2 text-sm font-medium text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#1E462C] lg:inline-flex"
          >
            <span>Explore Research</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>

          <button
            type="button"
            onClick={() => setOpenedForPath(mobileOpen ? null : pathname)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-[#202A23]/15 bg-white text-[#202A23] transition-colors hover:bg-[#E5F1E7] lg:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Accessible mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation-drawer"
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="border-t border-[#202A23]/10 bg-[#FFFFFF] px-4 pb-6 pt-3 shadow-sm lg:hidden"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col">
              <Link
                href="/"
                aria-current={pathname === '/' ? 'page' : undefined}
                className={`flex min-h-[44px] items-center border-b border-[#202A23]/8 px-2 text-base font-medium transition-colors ${
                  pathname === '/'
                    ? 'text-[#285B3A]'
                    : 'text-[#202A23] hover:text-[#285B3A]'
                }`}
              >
                Home
              </Link>
              {NAV_LINKS.map((item) => {
                const isActive =
                  pathname === item.href || pathname.startsWith(`${item.href}/`);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={isActive ? 'page' : undefined}
                    className={`flex min-h-[44px] items-center border-b border-[#202A23]/8 px-2 text-base font-medium transition-colors ${
                      isActive
                        ? 'text-[#285B3A]'
                        : 'text-[#202A23] hover:text-[#285B3A]'
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
              <div className="mt-4">
                <Link
                  href="/research"
                  className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-md bg-[#285B3A] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#1E462C]"
                >
                  <span>Explore Research</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
