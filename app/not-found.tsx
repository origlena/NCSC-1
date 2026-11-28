import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-2xl flex-col items-center justify-center px-4 py-24 text-center sm:px-6">
      <p className="font-mono text-xs text-[#285B3A]">Error 404</p>
      <h1 className="mt-2 font-serif text-4xl text-[#202A23]">
        Page Not Found
      </h1>
      <p className="mt-3 text-sm leading-relaxed text-[#5B685E] sm:text-base">
        The research section you requested does not exist or may have moved.
        Return to the Farm Origlena homepage to navigate all documented routes.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#285B3A] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#1E462C]"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        <span>Return to Home</span>
      </Link>
    </div>
  );
}
