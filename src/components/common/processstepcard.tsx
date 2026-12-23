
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
        'flex h-full min-w-0 flex-col gap-3',
        'rounded-2xl border p-4 sm:p-5',
        'transition-colors duration-200',
        variant === 'highlight'
          ? 'border-[#D6DFEF] bg-[#F4F7FC] dark:border-blue-900 dark:bg-blue-950/30'
          : 'border-[#E1E6F0] bg-white dark:border-gray-700 dark:bg-[#1F2937]',
        className,
      )}
    >
      {/* TITLE */}
      <div className="flex min-w-0 items-start gap-2.5">
        {icon && (
          <span className="mt-0.5 shrink-0 text-[#293B70] dark:text-blue-300">
            {icon}
          </span>
        )}

        <h3 className="min-w-0 break-words text-lg sm:text-xl font-bold leading-snug text-[#25324B] dark:text-white">
          {step}. {title}
        </h3>
      </div>

      {/* DESCRIPTION */}
      <p className="text-base sm:text-lg font-medium leading-relaxed text-[#52617D] dark:text-gray-300">
        {description}
      </p>

      {/* ACTOR */}
      {actor && (
        <p className="mt-auto pt-1 text-sm sm:text-base font-bold uppercase tracking-wide text-[#293B70] dark:text-blue-300">
          {actor}
        </p>
      )}
    </article>
  );
}
