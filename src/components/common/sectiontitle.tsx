
import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface SectionTitleProps {
  icon: ReactNode;
  title: string;
  className?: string;
}

export function SectionTitle({
  icon,
  title,
  className,
}: SectionTitleProps) {
  return (
    <div
      className={cn(
        'flex min-w-0 items-center gap-2.5',
        className,
      )}
    >
      {/* ICON */}
      <span
        className={cn(
          'flex shrink-0 items-center justify-center',
          'text-[#781D1D] dark:text-red-400',
          '[&>svg]:size-5',
          '[&>svg]:stroke-[2]',
        )}
      >
        {icon}
      </span>

      {/* TITLE */}
      <h2 className="text-lg font-bold leading-tight text-[#293B70] dark:text-white sm:text-xl">
        {title}
      </h2>
    </div>
  );
}
