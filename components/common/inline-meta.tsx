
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
        'flex flex-wrap items-center gap-x-2 gap-y-1',
        'text-base sm:text-lg font-medium',
        'text-[#64748B] dark:text-gray-400',
        className,
      )}
    >
      {items.map((item, index) => (
        <span
          key={index}
          className="inline-flex items-center gap-2"
        >
          {index > 0 && (
            <span className="text-[#94A3B8] dark:text-gray-500">
              ·
            </span>
          )}

          <span className={itemClassName}>
            {item}
          </span>
        </span>
      ))}
    </div>
  );
}
