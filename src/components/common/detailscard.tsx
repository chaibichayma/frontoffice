
import type { ReactNode } from 'react';

import { cn } from '@/lib/utils';

interface DetailsCardProps {
  // HEADER
  title: ReactNode;
  description?: ReactNode;
  icon?: ReactNode;
  headerAction?: ReactNode;

  // CONTENT
  children: ReactNode;

  // FOOTER
  footerIcon?: ReactNode;
  footerTitle?: ReactNode;
  footerDescription?: ReactNode;
  footerAction?: ReactNode;
  footer?: ReactNode;

  // STYLING
  className?: string;
  headerClassName?: string;
  contentClassName?: string;
  footerClassName?: string;

  padding?: 'none' | 'sm' | 'md' | 'lg';
  showHeader?: boolean;
  showFooter?: boolean;
}

const paddingClasses = {
  none: 'p-0',
  sm: 'p-3 sm:p-4',
  md: 'p-4 sm:p-5 lg:p-6',
  lg: 'p-5 sm:p-6 lg:p-7',
};

export function DetailsCard({
  title,
  description,
  icon,
  headerAction,
  children,
  footerIcon,
  footerTitle,
  footerDescription,
  footerAction,
  footer,
  className,
  headerClassName,
  contentClassName,
  footerClassName,
  padding = 'md',
  showHeader = true,
  showFooter = true,
}: DetailsCardProps) {
  const hasFooter =
    footer !== undefined ||
    footerIcon !== undefined ||
    footerTitle !== undefined ||
    footerDescription !== undefined ||
    footerAction !== undefined;

  return (
    <section
      className={cn(
        'w-full min-w-0 overflow-hidden',
        'rounded-2xl',
        'border border-[#E1E6F0] dark:border-gray-700',
        'bg-white dark:bg-[#1F2937]',
        'shadow-sm',
        'transition-colors duration-200',
        className,
      )}
    >
      {/* HEADER */}
      {showHeader && (
        <div
          className={cn(
            'flex flex-col gap-3',
            'sm:flex-row sm:items-start sm:justify-between',
            paddingClasses[padding],
            'pb-3 sm:pb-4',
            headerClassName,
          )}
        >
          {/* ICON + TITLE + DESCRIPTION */}
          <div className="flex min-w-0 flex-1 items-start gap-3">
            {icon && (
             <div className="flex shrink-0 items-center justify-center pt-0.5 [&>svg]:size-5 [&>svg]:stroke-[2]">
  {icon}
</div>
            )}

            <div className="flex min-w-0 flex-col gap-1">
              <h2 className="min-w-0 break-words text-base sm:text-lg lg:text-xl font-bold text-[#293B70] dark:text-white">
                {title}
              </h2>

              {description && (
                <p className="text-base sm:text-lg font-medium leading-relaxed text-[#64748B] dark:text-gray-400">
                  {description}
                </p>
              )}
            </div>
          </div>

          {/* HEADER ACTION */}
          {headerAction && (
            <div className="flex shrink-0 items-center sm:justify-end">
              {headerAction}
            </div>
          )}
        </div>
      )}

      {/* CONTENT */}
      <div
        className={cn(
          paddingClasses[padding],
          showHeader && 'pt-0',
          contentClassName,
        )}
      >
        {children}
      </div>

      {/* FOOTER */}
      {showFooter && hasFooter && (
        <footer
          className={cn(
            'flex flex-col gap-3',
            'sm:flex-row sm:items-center sm:justify-between',
            'border-t border-[#E1E6F0] dark:border-gray-700',
            'bg-[#EEF4FC] dark:bg-[#202F45]',
            paddingClasses[padding],
            footerClassName,
          )}
        >
          {footer !== undefined ? (
            <div className="min-w-0 flex-1">
              {footer}
            </div>
          ) : (
            <div className="flex min-w-0 flex-1 items-center gap-3">
              {footerIcon && (
                <div className="shrink-0">
                  {footerIcon}
                </div>
              )}

              <div className="min-w-0">
                {footerTitle && (
                  <div className="break-words text-base sm:text-lg font-semibold text-[#64748B] dark:text-gray-300">
                    {footerTitle}
                  </div>
                )}

                {footerDescription && (
                  <div className="mt-0.5 text-sm sm:text-base font-medium text-[#94A3B8] dark:text-gray-400">
                    {footerDescription}
                  </div>
                )}
              </div>
            </div>
          )}

          {footerAction && (
            <div className="flex shrink-0 items-center sm:justify-end">
              {footerAction}
            </div>
          )}
        </footer>
      )}
    </section>
  );
}
