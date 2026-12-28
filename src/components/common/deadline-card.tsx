
import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

import { cn } from '@/lib/utils';
import { StatusBadge, type StatusBadgeVariant } from './statusbadge';
import { InlineMeta } from './inline-meta';

interface DeadlineCardProps {
  countdown: string;
  closingDate: string;
  closingLabel?: string;

  category: string;
  categoryVariant?: StatusBadgeVariant;
  categoryIcon?: ReactNode;
  extraBadges?: ReactNode[];

  image?: string;
  imageAlt?: string;

  title: string;
  metaItems: ReactNode[];

  to?: string;
  onClick?: () => void;

  urgency?: 'default' | 'warning';
  className?: string;
  dateClassName?: string;
  titleClassName?: string;
}

export function DeadlineCard({
  countdown,
  closingDate,
  closingLabel = 'Clôture',
  category,
  categoryVariant = 'info',
  categoryIcon,
  extraBadges = [],
  image,
  imageAlt = '',
  title,
  metaItems,
  to,
  onClick,
  urgency = 'default',
  className,
  dateClassName,
  titleClassName,
}: DeadlineCardProps) {
  const isWarning = urgency === 'warning';

  const content = (
    <>
      {/* DATE */}
      <div
        className={cn(
          'relative flex w-[90px] shrink-0 flex-col items-center justify-center',
          'border-r border-[#DCE3ED] px-2 py-5',
          'sm:w-[105px] sm:py-6',
          isWarning
            ? 'bg-[#FCEBEC] text-[#8B1E2D]'
            : 'bg-[#F7F9FC] text-[#171F45]',
          'dark:border-gray-700 dark:bg-gray-800 dark:text-white',
          dateClassName,
        )}
      >
        <span className="text-3xl font-extrabold leading-none sm:text-4xl">
          {countdown}
        </span>

        <span className="mt-2 text-sm font-extrabold uppercase tracking-wide text-[#781D1D] dark:text-red-400 sm:text-base">
          {closingDate}
        </span>

        <span className="mt-1 text-sm text-[#64748B] dark:text-gray-400 sm:text-base">
          {closingLabel}
        </span>
      </div>

      {/* IMAGE */}
      {image && (
        <div className="hidden w-[180px] shrink-0 overflow-hidden bg-[#E8EDF5] sm:block lg:w-[210px]">
          <img
            src={image}
            alt={imageAlt}
            loading="lazy"
            className="size-full object-cover"
          />
        </div>
      )}

      {/* CONTENT */}
      <div className="flex min-w-0 flex-1 items-center justify-between gap-3 bg-white px-4 py-5 dark:bg-[#1F2937] sm:px-5 sm:py-6 lg:px-7">
        <div className="flex min-w-0 flex-1 flex-col items-start">
          {/* BADGES */}
          <div className="flex flex-wrap items-center gap-2">
            <StatusBadge
              variant={categoryVariant}
              size="sm"
              icon={categoryIcon}
              className="!min-h-8 !rounded-md !px-3"
            >
              {category}
            </StatusBadge>

            {extraBadges.map((badge, index) => (
              <span key={index}>{badge}</span>
            ))}
          </div>

          {/* TITLE */}
          <h3
            className={cn(
              'mt-3 break-words text-lg font-bold leading-snug',
              'text-[#171F45] dark:text-white',
              'sm:text-xl',
              titleClassName,
            )}
          >
            {title}
          </h3>

          {/* INFORMATION */}
          <InlineMeta
            items={metaItems}
            className="mt-3"
          />
        </div>

        <ArrowRight
          size={22}
          strokeWidth={2}
          className={cn(
            'shrink-0 text-[#781D1D]',
            'transition-transform duration-200',
            'group-hover:translate-x-1',
            'dark:text-red-400',
          )}
        />
      </div>
    </>
  );

  const cardClassName = cn(
    'group flex w-full min-w-0 overflow-hidden',
    'rounded-2xl border border-[#DCE3ED]',
    'bg-white dark:border-gray-700 dark:bg-[#1F2937]',
    'shadow-sm transition-all duration-200',
    'hover:-translate-y-0.5 hover:shadow-md',
    'focus-visible:outline-none focus-visible:ring-2',
    'focus-visible:ring-[#34729F] focus-visible:ring-offset-2',
    'min-h-[180px]',
    className,
  );

  if (to) {
    return (
      <Link to={to} className={cardClassName}>
        {content}
      </Link>
    );
  }

  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(cardClassName, 'text-left')}
    >
      {content}
    </button>
  );
}
