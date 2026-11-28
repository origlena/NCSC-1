'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { RefreshCw } from 'lucide-react';

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error('Farm Origlena application error:', error);
  }, [error]);

  return (
    <div className="mx-auto flex max-w-2xl flex-col items-center justify-center px-4 py-24 text-center sm:px-6">
      <p className="font-mono text-xs text-[#285B3A]">Unexpected Error</p>
      <h1 className="mt-2 font-serif text-3xl text-[#202A23] sm:text-4xl">
        Something Went Wrong
      </h1>
      <p className="mt-3 text-sm leading-relaxed text-[#5B685E] sm:text-base">
        An unexpected issue interrupted loading this research section. You can
        retry loading the page or return to the homepage.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <button
          type="button"
          onClick={() => reset()}
          className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#285B3A] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#1E462C]"
        >
          <RefreshCw className="h-4 w-4" aria-hidden="true" />
          <span>Try Again</span>
        </button>
        <Link
          href="/"
          className="inline-flex min-h-[44px] items-center rounded-md border border-[#285B3A] bg-white px-5 py-2.5 text-sm font-medium text-[#285B3A] transition-colors hover:bg-[#E5F1E7]"
        >
          Return to Home
        </Link>
      </div>
    </div>
  );
}
