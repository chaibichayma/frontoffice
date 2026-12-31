
import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface ProcessStepCardProps {
  step: number;
  title: string;
  description: string;
  icon?: ReactNode;
  actor?: string;
  variant?: 'default' | 'highlight';
  className?: string;
}

export function ProcessStepCard({
  step,
  title,
  description,
  icon,
  actor,
  variant = 'default',
  className,
}: ProcessStepCardProps) {
  return (
    <article
      className={cn(
        'flex h-full min-w-0 flex-col gap-2',
        'rounded-2xl border p-3.5 sm:p-4',
        'transition-colors duration-200',
        variant === 'highlight'
          ? 'border-[#D6DFEF] bg-[#F4F7FC] dark:border-blue-900 dark:bg-blue-950/30'
          : 'border-[#E1E6F0] bg-white dark:border-gray-700 dark:bg-[#1F2937]',
        className,
      )}
    >
      {/* TITLE */}
      <div className="flex min-w-0 items-center gap-2">
        {icon && (
          <span className="flex shrink-0 items-center justify-center text-[#293B70] dark:text-blue-300 [&>svg]:size-[18px]">
            {icon}
          </span>
        )}

        <h3 className="min-w-0 break-words text-sm font-bold leading-snug text-[#25324B] dark:text-white sm:text-base">
          {step}. {title}
        </h3>
      </div>

      {/* DESCRIPTION */}
      <p className="text-sm font-normal leading-relaxed text-[#52617D] dark:text-gray-300 sm:text-base">
        {description}
      </p>

      {/* ACTOR */}
      {actor && (
        <p className="mt-auto pt-1 text-xs font-bold uppercase tracking-wide text-[#293B70] dark:text-blue-300 sm:text-sm">
          {actor}
        </p>
      )}
    </article>
  );
}
