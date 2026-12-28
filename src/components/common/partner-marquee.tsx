
import type { ReactNode } from 'react';

import { cn } from '@/lib/utils';

interface PartnerMarqueeProps {
  children: ReactNode;
  className?: string;
  speed?: 'slow' | 'normal' | 'fast';
}

const speedClasses = {
  slow: '[animation-duration:40s]',
  normal: '[animation-duration:25s]',
  fast: '[animation-duration:15s]',
};

export function PartnerMarquee({
  children,
  className,
  speed = 'normal',
}: PartnerMarqueeProps) {
  return (
    <section
      className={cn(
        'relative w-full overflow-hidden',
        'py-6 sm:py-8',
        className,
      )}
    >
      {/* LEFT FADE */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-[#F1F4FA] to-transparent dark:from-gray-900 sm:w-24"
      />

      {/* RIGHT FADE */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-[#F1F4FA] to-transparent dark:from-gray-900 sm:w-24"
      />

      {/* MARQUEE */}
      <div
        className={cn(
          'flex w-max animate-partner-marquee',
          'hover:[animation-play-state:paused]',
          speedClasses[speed],
        )}
      >
        {/* FIRST GROUP */}
        <div className="flex shrink-0 items-center gap-12 px-6 sm:gap-16 sm:px-10">
          {children}
        </div>

        {/* DUPLICATE GROUP */}
        <div
          aria-hidden="true"
          className="flex shrink-0 items-center gap-12 px-6 sm:gap-16 sm:px-10"
        >
          {children}
        </div>
      </div>
    </section>
  );
}
