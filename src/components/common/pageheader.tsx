
import type { ReactNode } from 'react';

import { cn } from '@/lib/utils';
import { Container } from '@/components/common/container';

interface PageHeaderProps {
  title: string;
  eyebrow?: string;
  description?: string;
  actions?: ReactNode;
  className?: string;
  titleClassName?: string;
  descriptionClassName?: string;
  eyebrowClassName?: string;
}

export function PageHeader({
  title,
  eyebrow,
  description,
  actions,
  className,
  titleClassName,
  descriptionClassName,
  eyebrowClassName,
}: PageHeaderProps) {
  return (
    <Container width="fluid" className="!px-0">
      <header
        className={cn(
          'flex w-full min-w-0 flex-col gap-3',
          'sm:flex-row sm:items-start sm:justify-between',
          'mb-5 sm:mb-6',
          className,
        )}
      >
        <div className="min-w-0 flex-1">
          {eyebrow && (
            <p
              className={cn(
                'mb-2 text-xs font-semibold uppercase tracking-wider',
                'text-[#52617D] dark:text-gray-300',
                eyebrowClassName,
              )}
            >
              {eyebrow}
            </p>
          )}

          {/* TITLE */}
          <h1
            className={cn(
              'break-words',
              'text-[28px] sm:text-[32px] lg:text-[36px]',
              'font-bold leading-tight tracking-tight',
              'text-[#171F45] dark:text-white',
              titleClassName,
            )}
          >
            {title}
          </h1>

          {/* DESCRIPTION */}
          {description && (
            <p
              className={cn(
                'mt-2',
                'text-base sm:text-lg lg:text-xl',
                'font-normal leading-relaxed',
                'text-[#52617D] dark:text-gray-300',
                descriptionClassName,
              )}
            >
              {description}
            </p>
          )}
        </div>

        {/* ACTIONS */}
        {actions && (
          <div className="flex shrink-0 flex-wrap items-center gap-2 sm:justify-end">
            {actions}
          </div>
        )}
      </header>
    </Container>
  );
}
