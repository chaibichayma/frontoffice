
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
        'w-full rounded-2xl border border-[#E5E7EB]',
        'bg-white p-5 shadow-sm sm:p-6',
        'dark:border-gray-700 dark:bg-gray-900',
        className,
      )}
    >
      {/* HEADER */}
      <div className="flex items-start gap-3">
        {icon && (
          <div
            className={cn(
              'flex size-11 shrink-0 items-center justify-center',
              'rounded-xl bg-[#F0F3FA]',
              'text-[#293B70]',
              'dark:bg-gray-800 dark:text-blue-300',
              iconContainerClassName,
            )}
          >
            <span className={cn(iconClassName)}>
              {icon}
            </span>
          </div>
        )}

        <div className="min-w-0 flex-1">
          <h3
            className={cn(
              'text-lg font-bold text-[#171F45]',
              'dark:text-white sm:text-xl',
              titleClassName,
            )}
          >
            {title}
          </h3>

          {description && (
            <p
              className={cn(
                'mt-1 text-sm font-medium leading-relaxed',
                'text-[#64748B] dark:text-gray-400',
                'sm:text-base',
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
        <div className={cn('mt-5', contentClassName)}>
          {children}
        </div>
      )}
    </div>
  );
}
