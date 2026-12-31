
import type { ReactNode } from 'react';

import { cn } from '@/lib/utils';

interface ProgressFieldProps {
  value: number;
  title?: ReactNode;
  description?: ReactNode;

  max?: number;
  showPercentage?: boolean;
  color?: 'primary' | 'success' | 'warning' | 'danger';

  className?: string;
  titleClassName?: string;
  descriptionClassName?: string;
  barClassName?: string;
  percentageClassName?: string;

  size?: 'sm' | 'md' | 'lg';
}

const colorClasses = {
  primary: 'bg-[#29346F] dark:bg-blue-500',
  success: 'bg-[#258675] dark:bg-emerald-500',
  warning: 'bg-[#D69E2E] dark:bg-amber-500',
  danger: 'bg-[#781D1D] dark:bg-red-400',
};

const sizeClasses = {
  sm: 'h-1.5',
  md: 'h-2',
  lg: 'h-2.5',
};

export function ProgressField({
  value,
  title,
  description,
  max = 100,
  showPercentage = true,
  color = 'success',
  className,
  titleClassName,
  descriptionClassName,
  barClassName,
  percentageClassName,
  size = 'md',
}: ProgressFieldProps) {
  const safeMax = max > 0 ? max : 100;

  const percentage = Math.min(
    100,
    Math.max(0, (value / safeMax) * 100),
  );

  const displayedValue = Math.round(percentage);

  return (
    <div
      className={cn(
        'flex w-full min-w-0 flex-col gap-2',
        className,
      )}
    >
      {/* MAIN ROW: PERCENTAGE + TITLE + PROGRESS BAR */}
      <div className="flex w-full min-w-0 flex-row items-center gap-3 sm:gap-4">
        {/* PERCENTAGE */}
        {showPercentage && (
          <div
            className={cn(
              'flex shrink-0 items-baseline gap-1',
              'text-[#29346F] dark:text-white',
              percentageClassName,
            )}
          >
            <span className="text-xl font-bold leading-none tabular-nums sm:text-xl">
              {displayedValue}
            </span>

            <span className="text-sm font-semibold sm:text-base">
  %
</span>
          </div>
        )}

        {/* TITLE */}
        {title && (
          <h3
            className={cn(
              'shrink-0 whitespace-nowrap',
              'text-sm font-normal leading-none',
              'text-[#64748B] dark:text-gray-400',
              'sm:text-base',
              titleClassName,
            )}
          >
            {title}
          </h3>
        )}

        {/* PROGRESS BAR */}
        <div
          className={cn(
            'h-2 min-w-0 flex-1 overflow-hidden rounded-full',
            'bg-[#E5E9F1] dark:bg-gray-700',
            sizeClasses[size],
            barClassName,
          )}
          role="progressbar"
          aria-valuenow={displayedValue}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label={
            typeof title === 'string' ? title : 'Progression'
          }
        >
          <div
            className={cn(
              'h-full rounded-full',
              'transition-all duration-500 ease-in-out',
              colorClasses[color],
            )}
            style={{ width: `${percentage}%` }}
          />
        </div>
      </div>

      {/* DESCRIPTION */}
      {description && (
        <p
          className={cn(
            'text-sm font-medium leading-relaxed',
            'text-[#64748B] dark:text-gray-400',
            'sm:text-base',
            descriptionClassName,
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}
