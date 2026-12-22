
import type { ReactNode } from 'react';

import { cn } from '@/lib/utils';
import { Container } from '@/components/common/container';

interface PageHeaderProps {
  title: string;
  description?: string;
  actions?: ReactNode;
  className?: string;
  titleClassName?: string;
  descriptionClassName?: string;
}

export function PageHeader({
  title,
  description,
  actions,
  className,
  titleClassName,
  descriptionClassName,
}: PageHeaderProps) {
  return (
    <Container
      width="fluid"
      className="!px-0"
    >
      <header
        className={cn(
          'flex w-full min-w-0 flex-col',
          'gap-4 sm:flex-row sm:items-start sm:justify-between',
          'mb-6 sm:mb-8',
          className,
        )}
      >
        {/* TITLE AND DESCRIPTION */}
        <div className="min-w-0 flex-1">
          <h1
            className={cn(
              'text-[32px] sm:text-[40px] lg:text-[48px]',
              'font-bold leading-tight tracking-tight',
              'text-[#171F45] dark:text-white',
              'break-words',
              titleClassName,
            )}
          >
            {title}
          </h1>

          {description && (
            <p
              className={cn(
                'mt-2',
                'text-lg sm:text-xl lg:text-2xl',
                'font-semibold leading-relaxed',
                'text-[#52617D] dark:text-gray-400',
                descriptionClassName,
              )}
            >
              {description}
            </p>
          )}
        </div>

        {/* OPTIONAL ACTIONS */}
        {actions && (
          <div className="flex shrink-0 flex-wrap items-center gap-2 sm:justify-end">
            {actions}
          </div>
        )}
      </header>
    </Container>
  );
}
