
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
          'flex w-full min-w-0 flex-col gap-4',
          'sm:flex-row sm:items-start sm:justify-between',
          'mb-6 sm:mb-8',
          className,
        )}
      >
        <div className="min-w-0 flex-1">
          {eyebrow && (
            <p
              className={cn(
                'mb-4 text-xs font-bold uppercase tracking-wider',
                'text-[#52617D] dark:text-gray-300',
                eyebrowClassName,
              )}
            >
              {eyebrow}
            </p>
          )}

          <h1
            className={cn(
              'break-words text-[32px] font-bold leading-tight tracking-tight',
              'text-[#171F45] dark:text-white',
              'sm:text-[40px] lg:text-[48px]',
              titleClassName,
            )}
          >
            {title}
          </h1>

          {description && (
            <p
              className={cn(
                'mt-4 text-base font-medium leading-relaxed',
                'text-[#52617D] dark:text-gray-300',
                'sm:text-xl lg:text-2xl',
                descriptionClassName,
              )}
            >
              {description}
            </p>
          )}
        </div>

        {actions && (
          <div className="flex shrink-0 flex-wrap items-center gap-2 sm:justify-end">
            {actions}
          </div>
        )}
      </header>
    </Container>
  );
}
