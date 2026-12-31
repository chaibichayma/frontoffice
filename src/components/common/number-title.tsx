
import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface NumberTitleProps {
  number: number | string;
  title: ReactNode;
  className?: string;
  numberClassName?: string;
  titleClassName?: string;
}

export function NumberTitle({
  number,
  title,
  className,
  numberClassName,
  titleClassName,
}: NumberTitleProps) {
  return (
    <div
      className={cn(
        'inline-flex min-w-0 flex-wrap items-baseline gap-x-2 gap-y-1',
        className,
      )}
    >
      {/* NUMBER */}
      <span
        className={cn(
          'text-xl sm:text-xl font-bold leading-none',
          'text-[#293B70] dark:text-white',
          'tabular-nums',
          numberClassName,
        )}
      >
        {number}
      </span>

      {/* TITLE */}
      <span
        className={cn(
          'text-base sm:text-lg font-normal leading-relaxed',
          'text-[#52617D] dark:text-gray-300',
          titleClassName,
        )}
      >
        {title}
      </span>
    </div>
  );
}
