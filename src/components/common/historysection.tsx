
import type { ReactNode } from 'react';

import { cn } from '@/lib/utils';

interface HistorySectionProps {
  title?: ReactNode;
  description?: ReactNode;
  action?: ReactNode;
  children: ReactNode;
  className?: string;
  headerClassName?: string;
  contentClassName?: string;
  divider?: boolean;
  gap?: 'none' | 'sm' | 'md' | 'lg';
}

interface HistoryItemProps {
  title: ReactNode;
  description?: ReactNode;
  avatar?: ReactNode;
  trailing?: ReactNode;
  badge?: ReactNode;
  action?: ReactNode;
  onClick?: () => void;
  className?: string;
  contentClassName?: string;
  divider?: boolean;
}

const gapClasses = {
  none: 'gap-0',
  sm: 'gap-2',
  md: 'gap-3',
  lg: 'gap-5',
};

export function HistorySection({
  title,
  description,
  action,
  children,
  className,
  headerClassName,
  contentClassName,
  divider = true,
  gap = 'none',
}: HistorySectionProps) {
  // Afficher le header uniquement si son contenu existe
  const hasHeader = Boolean(title || description || action);

  return (
    <section
      className={cn(
        'w-full min-w-0',
        'rounded-xl',
        'bg-white dark:bg-[#1F2937]',
        'transition-colors duration-200',
        className,
      )}
    >
      {/* SECTION HEADER */}
      {hasHeader && (
        <div
          className={cn(
            'flex flex-col gap-2',
            'sm:flex-row sm:items-start sm:justify-between',
            'pb-3 sm:pb-4',
            headerClassName,
          )}
        >
          <div className="min-w-0 flex-1">
            {title && (
              <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-[#293B70] dark:text-white">
                {title}
              </h2>
            )}

            {description && (
              <div className="mt-2 text-lg sm:text-xl font-semibold leading-relaxed text-[#64748B] dark:text-gray-400">
                {description}
              </div>
            )}
          </div>

          {action && (
            <div className="flex shrink-0 items-center sm:justify-end">
              {action}
            </div>
          )}
        </div>
      )}

      {/* SECTION CONTENT */}
      <div
        className={cn(
          'flex min-w-0 flex-col',
          gapClasses[gap],
          divider && '[&>[data-history-item]:not(:last-child)]:border-b',
          divider && '[&>[data-history-item]:not(:last-child)]:border-[#E1E6F0]',
          divider && 'dark:[&>[data-history-item]:not(:last-child)]:border-gray-700',
          contentClassName,
        )}
      >
        {children}
      </div>
    </section>
  );
}

export function HistoryItem({
  title,
  description,
  avatar,
  trailing,
  badge,
  action,
  onClick,
  className,
  contentClassName,
  divider: showDivider = false,
}: HistoryItemProps) {
  const content = (
    <>
      {/* AVATAR OR ICON */}
      {avatar && (
        <div className="flex shrink-0 items-center justify-center">
          {avatar}
        </div>
      )}

      {/* MAIN INFORMATION */}
      <div className={cn('min-w-0 flex-1', contentClassName)}>
        <div className="break-words text-lg sm:text-xl lg:text-2xl font-bold leading-snug text-[#293B70] dark:text-white">
          {title}
        </div>

        {description && (
          <div className="mt-2 break-words text-base sm:text-lg font-medium leading-relaxed text-[#64748B] dark:text-gray-400">
            {description}
          </div>
        )}

        {badge && (
          <div className="mt-2">
            {badge}
          </div>
        )}
      </div>

      {/* TRAILING INFORMATION */}
      {trailing && (
        <div className="shrink-0 self-center text-base sm:text-lg font-semibold text-[#64748B] dark:text-gray-400">
          {trailing}
        </div>
      )}

      {/* ACTION */}
      {action && (
        <div className="shrink-0 self-center">
          {action}
        </div>
      )}
    </>
  );

  const classes = cn(
    'flex min-w-0 items-center gap-3 sm:gap-4',
    'py-3 sm:py-4',
    showDivider && 'border-b border-[#E1E6F0] dark:border-gray-700',
    className,
  );

  if (onClick) {
    return (
      <button
        type="button"
        data-history-item
        onClick={onClick}
        className={cn(
          classes,
          'w-full text-left transition-colors',
          'hover:bg-[#F8FAFC] dark:hover:bg-gray-800/60',
        )}
      >
        {content}
      </button>
    );
  }

  return (
    <div data-history-item className={classes}>
      {content}
    </div>
  );
}
