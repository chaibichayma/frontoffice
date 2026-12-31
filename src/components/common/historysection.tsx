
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
      {/* HEADER */}
      {hasHeader && (
        <div
          className={cn(
            'flex w-full min-w-0 flex-row items-start justify-between gap-3',
            'pb-3',
            headerClassName,
          )}
        >
          {/* TITLE + DESCRIPTION */}
          <div className="min-w-0 flex-1">
            {title && (
              <h2 className="flex min-w-0 items-center text-base font-bold leading-tight text-[#293B70] dark:text-white sm:text-lg">
                {title}
              </h2>
            )}

            {description && (
              <div className="mt-1.5 text-sm font-medium leading-relaxed text-[#64748B] dark:text-gray-400 sm:text-base">
                {description}
              </div>
            )}
          </div>

          {/* ACTION - ALIGNED WITH TITLE */}
          {action && (
            <div className="flex shrink-0 items-center justify-end">
              {action}
            </div>
          )}
        </div>
      )}

      {/* CONTENT */}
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
      {/* AVATAR */}
      {avatar && (
        <div className="flex shrink-0 items-center justify-center [&>svg]:size-6">
          {avatar}
        </div>
      )}

      {/* TEXT */}
      <div className={cn('min-w-0 flex-1', contentClassName)}>
        <div className="break-words text-sm font-semibold leading-snug text-[#293B70] dark:text-white sm:text-base">
          {title}
        </div>

        {description && (
          <div className="mt-1 break-words text-xs font-normal leading-relaxed text-[#64748B] dark:text-gray-400 sm:text-sm">
            {description}
          </div>
        )}

        {badge && <div className="mt-1.5">{badge}</div>}
      </div>

      {/* DATE */}
      {trailing && (
        <div className="shrink-0 self-center whitespace-nowrap text-xs font-medium text-[#64748B] dark:text-gray-400 sm:text-sm">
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
    'flex min-w-0 items-center gap-2.5 sm:gap-3',
    'py-4',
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
