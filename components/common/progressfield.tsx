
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
  danger: 'bg-[#DC2626] dark:bg-red-500',
};

const sizeClasses = {
  sm: 'h-2.5',
  md: 'h-4',
  lg: 'h-5',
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
        'flex w-full min-w-0 items-center gap-4 sm:gap-6',
        className,
      )}
    >
      {/* PERCENTAGE */}
      {showPercentage && (
        <div
          className={cn(
            'flex shrink-0 items-baseline gap-1',
            'text-[#29346F] dark:text-white',
            percentageClassName,
          )}
        >
          <span className="text-4xl sm:text-5xl lg:text-6xl font-bold tabular-nums">
            {displayedValue}
          </span>

         <span className="text-xl sm:text-2xl font-bold">
            %
          </span>
        </div>
      )}

      {/* PROGRESS INFORMATION */}
      <div className="flex min-w-0 flex-1 flex-col gap-2">
        {title && (
          <h3
            className={cn(
              'text-xl sm:text-2xl lg:text-3xl font-bold',
              'text-[#293B70] dark:text-white',
              titleClassName,
            )}
          >
            {title}
          </h3>
        )}

        {/* PROGRESS BAR */}
        <div
          className={cn(
            'w-full overflow-hidden rounded-full',
            'bg-[#E5E9F1] dark:bg-gray-700',
            sizeClasses[size],
            barClassName,
          )}
          role="progressbar"
          aria-valuenow={displayedValue}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label={typeof title === 'string' ? title : 'Progression'}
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

        {description && (
          <p
            className={cn(
              'text-lg sm:text-xl font-semibold leading-relaxed',
              'text-[#64748B] dark:text-gray-400',
              descriptionClassName,
            )}
          >
            {description}
          </p>
        )}
      </div>
    </div>
  );
}
