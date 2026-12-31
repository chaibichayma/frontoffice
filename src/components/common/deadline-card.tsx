
import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

import { cn } from '@/lib/utils';
import { StatusBadge, type StatusBadgeVariant } from './statusbadge';
import { InlineMeta } from './inline-meta';

interface DeadlineCardProps {
  countdown: string;
  closingDate: string;
  closingYear?: string;
  closingLabel?: string;
  etat?: string;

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
  closingYear,
  closingLabel = 'Clôture',
  etat,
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
          'relative flex w-[120px] shrink-0 flex-col items-center justify-center',
          'border-r-2 border-dashed border-[#CBD5E1]',
          'px-3 py-5 sm:w-[150px] sm:py-6',

          !isWarning && 'bg-[#EAF2FC] text-[#29346F]',
          isWarning && 'bg-[#FFF5DF] text-[#684400]',

          'dark:border-gray-600 dark:bg-gray-800 dark:text-white',

          // Cercles décoratifs sur la séparation
          'before:absolute before:-right-[10px] before:top-0',
          'before:z-10 before:size-5 before:rounded-full',
          'before:border-b before:border-[#DCE3ED]',
          'before:bg-[#EAF2FC] dark:before:border-gray-600 dark:before:bg-gray-800',

          'after:absolute after:-right-[10px] after:bottom-0',
          'after:z-10 after:size-5 after:rounded-full',
          'after:border-t after:border-[#DCE3ED]',
          'after:bg-[#EAF2FC] dark:after:border-gray-600 dark:after:bg-gray-800',

          isWarning &&
            'before:bg-[#FFF5DF] after:bg-[#FFF5DF]',

          dateClassName,
        )}
      >
        <span className="text-3xl font-bold leading-none tracking-tight sm:text-4xl">
          {countdown}
        </span>

        {etat && (
          <span className="mt-2 text-sm font-medium text-[#64748B] dark:text-gray-400">
            {etat}
          </span>
        )}

        <span className="mt-3 text-base font-semibold leading-tight sm:text-lg">
          {closingDate}
        </span>

        {closingYear && (
          <span className="mt-0.5 text-sm font-semibold sm:text-base">
            {closingYear}
          </span>
        )}

        {closingLabel && (
          <span className="mt-2 text-sm font-semibold sm:text-base">
            {closingLabel}
          </span>
        )}
      </div>

      {/* IMAGE */}
      {image && (
        <div className="hidden w-[160px] shrink-0 overflow-hidden bg-[#E8EDF5] sm:block lg:w-[190px]">
          <img
            src={image}
            alt={imageAlt}
            loading="lazy"
            className="size-full object-cover"
          />
        </div>
      )}

      {/* CONTENT */}
      <div className="flex min-w-0 flex-1 items-center justify-between gap-3 bg-white px-4 py-5 dark:bg-[#1F2937] sm:px-6 sm:py-6 lg:px-7">
        <div className="flex min-w-0 flex-1 flex-col items-start">

          {/* BADGES */}
          <div className="flex flex-wrap items-center gap-2">
            <StatusBadge
              variant={categoryVariant}
              size="sm"
              icon={categoryIcon}
              className="!min-h-[30px] !rounded-md !px-3 !text-sm"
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
              'mt-3 break-words',
              'text-xl font-bold leading-snug tracking-tight',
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

        {/* ARROW */}
        <ArrowRight
          size={22}
          strokeWidth={1.8}
          className={cn(
            'shrink-0 text-[#667085]',
            'transition-transform duration-200',
            'group-hover:translate-x-1',
            'dark:text-gray-400',
          )}
        />
      </div>
    </>
  );

  const cardClassName = cn(
    'group flex w-full min-w-0 overflow-hidden',
    'min-h-[170px] sm:min-h-[190px]',
    'rounded-2xl border border-[#DCE3ED]',
    'bg-[#EAF2FC] dark:border-gray-700 dark:bg-[#1F2937]',
    'shadow-sm transition-all duration-200',
    'hover:-translate-y-0.5 hover:shadow-md',
    'focus-visible:outline-none focus-visible:ring-2',
    'focus-visible:ring-[#34729F] focus-visible:ring-offset-2',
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
