
import { useState } from 'react';
import type { LucideIcon } from 'lucide-react';

import { cn } from '@/lib/utils';

export interface CategoryTabItem {
  value: string;
  label: string;
  count?: number;
  icon: LucideIcon;
}

interface CategoryTabsProps {
  items: CategoryTabItem[];
  defaultValue?: string;
  value?: string;
  onChange?: (value: string) => void;
  className?: string;
  fullWidth?: boolean;
}

export function CategoryTabs({
  items,
  defaultValue,
  value,
  onChange,
  className,
  fullWidth = false,
}: CategoryTabsProps) {
  const [internalValue, setInternalValue] = useState(
    defaultValue ?? items[0]?.value ?? '',
  );

  const activeValue = value ?? internalValue;

  const handleChange = (newValue: string) => {
    if (value === undefined) {
      setInternalValue(newValue);
    }

    onChange?.(newValue);
  };

  return (
    <div
      role="tablist"
      aria-label="Catégories"
      className={cn(
        'flex w-full min-w-0 items-center gap-1',
        'overflow-x-auto overscroll-x-contain',
        'rounded-xl bg-[#E9EDF5] p-1',
        'dark:bg-gray-800',
        'scrollbar-none',
        fullWidth && 'sm:justify-between',
        className,
      )}
    >
      {items.map((item) => {
        const isActive = activeValue === item.value;
        const Icon = item.icon;

        return (
          <button
            key={item.value}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => handleChange(item.value)}
            className={cn(
              'flex min-h-[46px] shrink-0 items-center justify-center',
              'gap-2 rounded-lg px-3 sm:px-4 lg:px-5',
              'text-base sm:text-lg font-bold',
              'transition-all duration-200',
              'focus-visible:outline-none focus-visible:ring-2',
              'focus-visible:ring-[#29346F] focus-visible:ring-offset-2',
              fullWidth && 'sm:flex-1',

              isActive
                ? [
                    'bg-white text-[#293B70]',
                    'shadow-sm',
                    'dark:bg-gray-700 dark:text-white',
                  ]
                : [
                    'bg-transparent text-[#52617D]',
                    'hover:bg-white/60 hover:text-[#293B70]',
                    'dark:text-gray-300',
                    'dark:hover:bg-gray-700/70 dark:hover:text-white',
                  ],
            )}
          >
            <Icon
              size={18}
              strokeWidth={1.9}
              className="shrink-0"
            />

            <span className="whitespace-nowrap">
              {item.label}
            </span>

            {item.count !== undefined && (
              <span
                className={cn(
                  'text-sm sm:text-base font-semibold',
                  isActive
                    ? 'text-[#293B70] dark:text-white'
                    : 'text-[#64748B] dark:text-gray-400',
                )}
              >
                {item.count}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
