
import type { ReactNode } from 'react';

import { cn } from '@/lib/utils';

interface WhiteCardProps {
  title?: ReactNode;
  description?: ReactNode;
  icon?: ReactNode;
  action?: ReactNode;
  children?: ReactNode;
  footer?: ReactNode;

  className?: string;
  headerClassName?: string;
  contentClassName?: string;
  footerClassName?: string;

  padding?: 'none' | 'sm' | 'md' | 'lg';
  showHeader?: boolean;
}

const paddingClasses = {
  none: 'p-0',
  sm: 'p-3 sm:p-4',
  md: 'p-4 sm:p-5 lg:p-6',
  lg: 'p-5 sm:p-6 lg:p-7',
};

export function WhiteCard({
  title,
  description,
  icon,
  action,
  children,
  footer,

  className,
  headerClassName,
  contentClassName,
  footerClassName,

  padding = 'md',
  showHeader = true,
}: WhiteCardProps) {
  const hasHeader = showHeader && (title || description || icon || action);

  return (
    <section
      className={cn(
        'w-full min-w-0 overflow-hidden',
        'rounded-xl sm:rounded-2xl',
        'border border-[#E1E6F0] dark:border-gray-700',
        'bg-white dark:bg-[#1F2937]',
        'shadow-sm',
        'transition-colors duration-200',
        className,
      )}
    >
      {/* HEADER */}
      {hasHeader && (
        <div
          className={cn(
            'flex flex-col gap-3',
            'sm:flex-row sm:items-center sm:justify-between',
            paddingClasses[padding],
            'pb-3 sm:pb-4',
            headerClassName,
          )}
        >
          {/* ICON + TITLE + DESCRIPTION */}
          <div className="flex min-w-0 flex-1 items-start gap-3">
            {icon && (
              <div className="flex shrink-0 items-center justify-center">
                {icon}
              </div>
            )}

            <div className="min-w-0 flex-1">
              {title && (
                <h2 className="break-words text-xl sm:text-2xl lg:text-3xl font-bold text-[#293B70] dark:text-white">
                  {title}
                </h2>
              )}

              {description && (
                <div className="mt-2 text-lg sm:text-xl font-semibold text-[#64748B] dark:text-gray-400 leading-relaxed">
                  {description}
                </div>
              )}
            </div>
          </div>

          {/* ACTION */}
          {action && (
            <div className="flex shrink-0 items-center sm:justify-end">
              {action}
            </div>
          )}
        </div>
      )}

      {/* CONTENT */}
      {children && (
        <div
          className={cn(
            paddingClasses[padding],
            hasHeader && 'pt-0',
            contentClassName,
          )}
        >
          {children}
        </div>
      )}

      {/* FOOTER */}
      {footer && (
        <div
          className={cn(
            'border-t border-[#E1E6F0] dark:border-gray-700',
            paddingClasses[padding],
            footerClassName,
          )}
        >
          {footer}
        </div>
      )}
    </section>
  );
}
