
import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface BlueInfoCardProps {
  title: ReactNode;
  description?: ReactNode;
  icon?: ReactNode;
  children?: ReactNode;
  className?: string;
  iconClassName?: string;
  titleClassName?: string;
  descriptionClassName?: string;
  contentClassName?: string;
}

export function BlueInfoCard({
  title,
  description,
  icon,
  children,
  className,
  iconClassName,
  titleClassName,
  descriptionClassName,
  contentClassName,
}: BlueInfoCardProps) {
  return (
    <section
      className={cn(
        'w-full min-w-0 rounded-2xl border',
        'border-[#D5E2F2]',
        'bg-gradient-to-br from-[#EAF2FC] to-[#F5F8FD]',
        'dark:border-blue-900 dark:from-[#172B45] dark:to-[#1F2937]',
        'p-4 sm:p-5 lg:p-6',
        'transition-colors duration-200',
        className,
      )}
    >
      <div className="flex min-w-0 items-start gap-3 sm:gap-4">
        {icon && (
          <div
            className={cn(
              'flex size-11 sm:size-13 shrink-0 items-center justify-center',
              'rounded-xl bg-[#29346F] text-white',
              'dark:bg-[#4658A5]',
              iconClassName,
            )}
          >
            {icon}
          </div>
        )}

        <div className="min-w-0 flex-1">
          <h2
            className={cn(
              'break-words text-xl sm:text-2xl lg:text-3xl',
              'font-bold leading-tight text-[#171F45]',
              'dark:text-white',
              titleClassName,
            )}
          >
            {title}
          </h2>

          {description && (
            <div
              className={cn(
                'mt-2 text-base sm:text-lg lg:text-xl',
                'font-medium leading-relaxed text-[#52617D]',
                'dark:text-gray-300',
                descriptionClassName,
              )}
            >
              {description}
            </div>
          )}
        </div>
      </div>

      {children && (
        <div className={cn('mt-5 sm:mt-6', contentClassName)}>
          {children}
        </div>
      )}
    </section>
  );
}
