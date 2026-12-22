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
        'flex min-w-0 items-center gap-3',
        className,
      )}
    >
      <span className="shrink-0 text-[#781D1D] dark:text-red-400">
        {icon}
      </span>

      <h2 className="text-xl sm:text-2xl font-bold text-[#293B70] dark:text-white">
        {title}
      </h2>
    </div>
  );
}