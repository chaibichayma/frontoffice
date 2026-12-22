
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
        'inline-flex flex-wrap items-baseline gap-x-2 gap-y-1',
        'min-w-0',
        className,
      )}
    >
      <span
        className={cn(
          'text-3xl sm:text-4xl lg:text-5xl font-bold',
          'text-[#171F45] dark:text-white',
          'tabular-nums',
          numberClassName,
        )}
      >
        {number}
      </span>

      <span
        className={cn(
          'text-lg sm:text-xl lg:text-2xl',
          'font-semibold',
          'text-[#52617D] dark:text-gray-400',
          titleClassName,
        )}
      >
        {title}
      </span>
    </div>
  );
}
