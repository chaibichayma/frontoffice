
import type { ReactNode } from 'react';

import { cn } from '@/lib/utils';

export interface RadioFilterOption {
  label: string;
  value: string;
  count?: number;
  disabled?: boolean;
}

interface RadioFilterFieldProps {
  title: string;
  options: RadioFilterOption[];
  value: string;
  onChange: (value: string) => void;
  icon?: ReactNode;
  name?: string;
  className?: string;
  titleClassName?: string;
  optionClassName?: string;
  showCounts?: boolean;
}

export function RadioFilterField({
  title,
  options,
  value,
  onChange,
  icon,
  name,
  className,
  titleClassName,
  optionClassName,
  showCounts = true,
}: RadioFilterFieldProps) {
  const radioName = name ?? title.toLowerCase().replace(/\s+/g, '-');

  return (
    <div className={cn('w-full min-w-0', className)}>

      {/* TITLE */}
      <div
        className={cn(
          'mb-5 flex items-center gap-2',
          'text-sm font-extrabold uppercase tracking-wider',
          'text-[#64748B] dark:text-gray-400',
          titleClassName,
        )}
      >
        {icon && (
          <span className="shrink-0 text-[#34749C] dark:text-blue-400">
            {icon}
          </span>
        )}

        <span>{title}</span>
      </div>

      {/* OPTIONS */}
      <div className="flex flex-col gap-4">
        {options.map((option) => {
          const isSelected = value === option.value;

          return (
            <label
              key={option.value}
              className={cn(
                'flex min-w-0 items-center justify-between gap-3',
                'cursor-pointer select-none',
                option.disabled && 'cursor-not-allowed opacity-50',
                optionClassName,
              )}
            >
              <span className="flex min-w-0 items-center gap-3">

                {/* RADIO */}
                <input
                  type="radio"
                  name={radioName}
                  value={option.value}
                  checked={isSelected}
                  disabled={option.disabled}
                  onChange={() => onChange(option.value)}
                  className={cn(
                    'size-5 shrink-0 appearance-none rounded-full',
                    'border border-[#8A919B] bg-white',
                    'checked:border-[5px] checked:border-[#29346F]',
                    'dark:border-gray-500 dark:bg-gray-800',
                    'dark:checked:border-blue-400',
                    'focus-visible:outline-none focus-visible:ring-2',
                    'focus-visible:ring-[#29346F] focus-visible:ring-offset-2',
                  )}
                />

                {/* LABEL */}
                <span className="truncate text-base font-medium text-[#52617D] dark:text-gray-300 sm:text-lg">
                  {option.label}
                </span>
              </span>

              {/* COUNT */}
              {showCounts && option.count !== undefined && (
                <span className="shrink-0 text-base font-medium tabular-nums text-[#64748B] dark:text-gray-400 sm:text-lg">
                  {option.count.toLocaleString('fr-FR')}
                </span>
              )}
            </label>
          );
        })}
      </div>
    </div>
  );
}
