
import { useState } from 'react';
import type { ReactNode } from 'react';

import { cn } from '@/lib/utils';

interface ToggleFieldProps {
  title: ReactNode;
  description?: ReactNode;

  checked?: boolean;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;

  disabled?: boolean;
  name?: string;
  id?: string;

  className?: string;
  contentClassName?: string;
  switchClassName?: string;
}

export function ToggleField({
  title,
  description,
  checked,
  defaultChecked = false,
  onChange,
  disabled = false,
  name,
  id,
  className,
  contentClassName,
  switchClassName,
}: ToggleFieldProps) {
  const [internalChecked, setInternalChecked] = useState(defaultChecked);

  const isChecked = checked ?? internalChecked;

  const handleChange = () => {
    if (disabled) return;

    const nextValue = !isChecked;

    if (checked === undefined) {
      setInternalChecked(nextValue);
    }

    onChange?.(nextValue);
  };

  return (
    <div
      className={cn(
        'flex w-full min-w-0 items-start justify-between gap-4',
        'rounded-2xl border p-4 sm:p-5',
        'border-[#E1E6F0] bg-[#F8FAFC]',
        'dark:border-gray-700 dark:bg-[#1F2937]',
        'transition-colors duration-200',
        disabled && 'opacity-60',
        className,
      )}
    >
      {/* TITLE + DESCRIPTION */}
      <div className={cn('min-w-0 flex-1', contentClassName)}>
        <label
          htmlFor={id}
          className={cn(
            'block cursor-pointer',
            'text-xl sm:text-2xl font-bold',
            'text-[#293B70] dark:text-white',
            disabled && 'cursor-not-allowed',
          )}
        >
          {title}
        </label>

        {description && (
          <p className="mt-2 text-lg sm:text-xl font-semibold leading-relaxed text-[#52617D] dark:text-gray-400">
            {description}
          </p>
        )}
      </div>

      {/* TOGGLE */}
      <button
        id={id}
        type="button"
        role="switch"
        aria-checked={isChecked}
        aria-label={typeof title === 'string' ? title : undefined}
        disabled={disabled}
        name={name}
        onClick={handleChange}
        className={cn(
          'relative mt-0.5 inline-flex h-[34px] w-[60px] shrink-0',
          'items-center rounded-full p-[4px]',
          'transition-colors duration-200',
          'focus-visible:outline-none focus-visible:ring-2',
          'focus-visible:ring-[#258675] focus-visible:ring-offset-2',
          'dark:focus-visible:ring-offset-gray-900',
          isChecked
            ? 'bg-[#258675] dark:bg-emerald-600'
            : 'bg-[#C8CED9] dark:bg-gray-600',
          disabled && 'cursor-not-allowed',
          switchClassName,
        )}
      >
        <span
          className={cn(
            'block size-[26px] rounded-full',
            'bg-white shadow-sm',
            'transition-transform duration-200',
            isChecked ? 'translate-x-[26px]' : 'translate-x-0',
          )}
        />
      </button>
    </div>
  );
}
