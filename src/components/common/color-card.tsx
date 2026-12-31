
import type { ReactNode } from 'react';

import { cn } from '@/lib/utils';

interface ColorCardProps {
  icon?: ReactNode;
  title: string;
  description?: string;
  children?: ReactNode;

  iconClassName?: string;
  iconContainerClassName?: string;
  titleClassName?: string;
  descriptionClassName?: string;
  contentClassName?: string;
  className?: string;
}

export function ColorCard({
  icon,
  title,
  description,
  children,
  iconClassName,
  iconContainerClassName,
  titleClassName,
  descriptionClassName,
  contentClassName,
  className,
}: ColorCardProps) {
  return (
    <div
      className={cn(
        'w-full min-w-0 rounded-2xl border',
        'border-[#EBD5D5] bg-[#F8EEEE]',
        'p-4 shadow-none sm:p-5',
        'dark:border-red-900/50 dark:bg-red-950/25',
        className,
      )}
    >
      {/* HEADER */}
      <div className="flex items-start gap-3.5">
        {icon && (
          <div
            className={cn(
              'flex size-[52px] shrink-0 items-center justify-center',
              'rounded-xl bg-[#781D1D]',
              'text-white',
              'dark:bg-red-900 dark:text-white',
              iconContainerClassName,
            )}
          >
            <span className={cn('[&>svg]:size-[23px]', iconClassName)}>
              {icon}
            </span>
          </div>
        )}

        <div className="min-w-0 flex-1">
          <h3
            className={cn(
              'text-lg font-bold leading-snug',
              'text-[#25324B] dark:text-white',
              titleClassName,
            )}
          >
            {title}
          </h3>

          {description && (
            <p
              className={cn(
                'mt-0.5 text-base font-normal leading-relaxed',
                'text-[#52617D] dark:text-gray-300',
                descriptionClassName,
              )}
            >
              {description}
            </p>
          )}
        </div>
      </div>

      {/* CHILDREN */}
      {children && (
        <div className={cn('mt-4', contentClassName)}>
          {children}
        </div>
      )}
    </div>
  );
}
