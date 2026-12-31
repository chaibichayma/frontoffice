
import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface InlineMetaProps {
  items: ReactNode[];
  className?: string;
  itemClassName?: string;
}

export function InlineMeta({
  items,
  className,
  itemClassName,
}: InlineMetaProps) {
  return (
    <div
      className={cn(
        'flex flex-wrap items-center gap-x-4 gap-y-2',
        'text-base font-normal leading-none sm:text-lg',
        'text-[#64748B] dark:text-gray-400',
        className,
      )}
    >
      {items.map((item, index) => (
        <span
          key={index}
          className="inline-flex min-w-0 items-center gap-2"
        >
          {index > 0 && (
            <span className="shrink-0 text-[#94A3B8] dark:text-gray-500">
              ·
            </span>
          )}

          <span
            className={cn(
              'inline-flex min-w-0 items-center gap-2',
              '[&>svg]:size-[18px] [&>svg]:shrink-0',
              '[&>svg]:self-center',
              itemClassName,
            )}
          >
            {item}
          </span>
        </span>
      ))}
    </div>
  );
}
