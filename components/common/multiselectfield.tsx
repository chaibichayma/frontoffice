
import { useState, type ReactNode } from 'react';
import { cn } from '@/lib/utils';

export interface MultiSelectOption {
  label: string;
  value: string;
  disabled?: boolean;
}

interface MultiSelectFieldProps {
  title?: string;
  label?: string;
  titleAction?: ReactNode;

  options: MultiSelectOption[];
  value?: string[];
  defaultValue?: string[];
  onChange?: (values: string[]) => void;

  required?: boolean;
  maxSelections?: number;
  minSelections?: number;
  showCount?: boolean;
  showLimit?: boolean;

  note?: string;
  error?: string;
  disabled?: boolean;

  className?: string;
  labelClassName?: string;
  optionsClassName?: string;
}

export function MultiSelectField({
  title,
  label,
  titleAction,
  options,
  value,
  defaultValue = [],
  onChange,
  required = false,
  maxSelections,
  minSelections,
  showCount = true,
  showLimit = true,
  note,
  error,
  disabled = false,
  className,
  labelClassName,
  optionsClassName,
}: MultiSelectFieldProps) {
  const [internalValue, setInternalValue] = useState<string[]>(defaultValue);

  const selectedValues = value ?? internalValue;

  const fieldTitle = title ?? label;

  const handleToggle = (optionValue: string) => {
    if (disabled) return;

    const isSelected = selectedValues.includes(optionValue);

    let nextValues: string[];

    if (isSelected) {
      nextValues = selectedValues.filter(
        (item) => item !== optionValue,
      );
    } else {
      if (
        maxSelections !== undefined &&
        selectedValues.length >= maxSelections
      ) {
        return;
      }

      nextValues = [...selectedValues, optionValue];
    }

    if (value === undefined) {
      setInternalValue(nextValues);
    }

    onChange?.(nextValues);
  };

  const selectedCount = selectedValues.length;

  const limitReached =
    maxSelections !== undefined &&
    selectedCount >= maxSelections;

  const selectionError =
    error ??
    (minSelections !== undefined && selectedCount < minSelections
      ? `Veuillez sélectionner au moins ${minSelections} élément(s).`
      : undefined);

  return (
    <div className={cn('flex w-full min-w-0 flex-col gap-3', className)}>

      {/* TITLE + ACTION */}
      {(fieldTitle || titleAction) && (
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">

          {fieldTitle && (
            <label
              className={cn(
                'text-xl sm:text-2xl font-bold',
                'text-[#344054] dark:text-gray-200',
                labelClassName,
              )}
            >
              {fieldTitle}

              {required && (
                <span
                  className="ml-1 text-[#DC2626] dark:text-red-400"
                  aria-hidden="true"
                >
                  *
                </span>
              )}
            </label>
          )}

          {titleAction && (
            <div className="flex shrink-0 items-center">
              {titleAction}
            </div>
          )}
        </div>
      )}

      {/* OPTIONS */}
      <div
        role="group"
        aria-label={fieldTitle ?? 'Sélection multiple'}
        aria-required={required}
        aria-invalid={!!selectionError}
        className={cn(
          'flex flex-wrap items-center',
          'gap-2 sm:gap-2.5',
          optionsClassName,
        )}
      >
        {options.map((option) => {
          const isSelected = selectedValues.includes(option.value);

          const isDisabled =
            disabled ||
            option.disabled ||
            (!isSelected && limitReached);

          return (
            <button
              key={option.value}
              type="button"
              aria-pressed={isSelected}
              disabled={isDisabled}
              onClick={() => handleToggle(option.value)}
              className={cn(
                'inline-flex min-h-[48px] sm:min-h-[56px]',
                'items-center justify-center',
                'rounded-full border',
                'px-3.5 sm:px-4',
                'text-lg sm:text-xl font-bold',
                'transition-all duration-200',
                'focus-visible:outline-none focus-visible:ring-2',
                'focus-visible:ring-[#29346F] focus-visible:ring-offset-2',

                isSelected
                  ? [
                      'border-[#29346F] bg-[#29346F] text-white',
                      'hover:bg-[#222B60]',
                      'dark:border-[#5265B0]',
                      'dark:bg-[#3B4A91]',
                      'dark:hover:bg-[#4658A5]',
                    ]
                  : [
                      'border-[#C8CED9] bg-white text-[#52617D]',
                      'hover:border-[#29346F] hover:bg-[#F0F3FA]',
                      'dark:border-gray-600 dark:bg-[#1F2937]',
                      'dark:text-gray-200',
                      'dark:hover:border-blue-400',
                      'dark:hover:bg-gray-800',
                    ],

                isDisabled && !isSelected &&
                  'cursor-not-allowed opacity-50',

                isDisabled && disabled &&
                  'cursor-not-allowed opacity-60',
              )}
            >
              {option.label}
            </button>
          );
        })}
      </div>

      {/* NOTE */}
      {note && (
        <p className="text-base sm:text-lg font-semibold leading-relaxed text-[#64748B] dark:text-gray-400">
          {note}
        </p>
      )}

      {/* ERROR */}
      {selectionError && (
        <p
          role="alert"
          className="text-base sm:text-lg font-semibold text-red-600 dark:text-red-400"
        >
          {selectionError}
        </p>
      )}

      {/* SELECTION COUNTER */}
      {showCount && (
        <p className="text-base sm:text-lg font-semibold text-[#64748B] dark:text-gray-400">
          {showLimit && maxSelections !== undefined
            ? `${maxSelections} au maximum. `
            : ''}
          {selectedCount} sur {maxSelections ?? options.length} cochés.
        </p>
      )}
    </div>
  );
}
