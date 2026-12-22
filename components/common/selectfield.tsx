
import type {
  ReactNode,
  SelectHTMLAttributes,
} from 'react';

import { ChevronDown, Globe } from 'lucide-react';

import { cn } from '@/lib/utils';

export interface SelectOption {
  label: string;
  value: string;
  disabled?: boolean;
}

interface SelectFieldProps
  extends Omit<SelectHTMLAttributes<HTMLSelectElement>, 'size'> {
  label?: string;
  required?: boolean;
  icon?: ReactNode;
  visibilityLabel?: string;

  note?: string;
  error?: string;
  options: SelectOption[];

  containerClassName?: string;
  labelClassName?: string;
  selectClassName?: string;
  placeholder?: string;
}

export function SelectField({
  label,
  required = false,
  icon,
  visibilityLabel,
  note,
  error,
  options,
  containerClassName,
  labelClassName,
  selectClassName,
  placeholder = 'Sélectionner une option',
  id,
  className,
  ...selectProps
}: SelectFieldProps) {
  return (
    <div
      className={cn(
        'flex w-full min-w-0 flex-col gap-2',
        containerClassName,
      )}
    >
      {/* LABEL + VISIBILITY */}
      {(label || visibilityLabel) && (
        <div className="flex items-center justify-between gap-2">
          {label && (
            <label
              htmlFor={id}
              className={cn(
                'text-xl sm:text-2xl font-bold',
                'text-[#344054] dark:text-gray-200',
                labelClassName,
              )}
            >
              {label}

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

          {visibilityLabel && (
            <span className="inline-flex shrink-0 items-center gap-2 text-base sm:text-lg font-bold text-[#64748B] dark:text-gray-400">
              <Globe size={19} />
              {visibilityLabel}
            </span>
          )}
        </div>
      )}

      {/* SELECT CONTAINER */}
      <div
        className={cn(
          'relative flex min-w-0 items-center',
          'min-h-[48px] sm:min-h-[60px]',
          'rounded-lg border',
          'bg-white dark:bg-[#1F2937]',
          'transition-all duration-200',
          'focus-within:ring-2',

          error
            ? [
                'border-red-500',
                'focus-within:ring-red-500/10',
                'dark:border-red-400',
              ]
            : [
                'border-[#C8CED9]',
                'focus-within:border-[#29346F]',
                'focus-within:ring-[#29346F]/10',
                'dark:border-gray-700',
                'dark:focus-within:border-blue-400',
                'dark:focus-within:ring-blue-400/10',
              ],

          selectProps.disabled && 'cursor-not-allowed opacity-60',
          className,
        )}
      >
        {/* OPTIONAL ICON */}
        {icon && (
          <span className="ml-4 flex shrink-0 items-center text-[#64748B] dark:text-gray-400 sm:ml-5">
            {icon}
          </span>
        )}

        {/* SELECT */}
        <select
          {...selectProps}
          id={id}
          required={required}
          aria-invalid={!!error}
          aria-describedby={
            error
              ? `${id}-error`
              : note
                ? `${id}-note`
                : undefined
          }
          className={cn(
            'min-h-[46px] w-full min-w-0 flex-1',
            'appearance-none border-0 bg-transparent',
            'px-4 pr-10 outline-none ring-0',
            'text-lg sm:text-xl font-semibold',
            'text-[#344054]',
            'focus:outline-none focus:ring-0',
            'dark:text-white',
            'disabled:cursor-not-allowed',
            icon && 'pl-3',
            selectClassName,
          )}
        >
          <option
            value=""
            disabled={required}
            className="bg-white text-[#98A2B3] dark:bg-gray-800 dark:text-gray-400"
          >
            {placeholder}
          </option>

          {options.map((option) => (
            <option
              key={option.value}
              value={option.value}
              disabled={option.disabled}
              className="bg-white text-[#344054] dark:bg-gray-800 dark:text-gray-200"
            >
              {option.label}
            </option>
          ))}
        </select>

        {/* DROPDOWN ICON */}
        <ChevronDown
          size={25}
          strokeWidth={1.8}
          className="pointer-events-none absolute right-4 shrink-0 text-[#64748B] dark:text-gray-400"
        />
      </div>

      {/* NOTE */}
      {note && (
        <p
          id={`${id}-note`}
          className="text-base sm:text-lg font-semibold leading-relaxed text-[#64748B] dark:text-gray-400"
        >
          {note}
        </p>
      )}

      {/* ERROR */}
      {error && (
        <p
          id={`${id}-error`}
          role="alert"
          className="text-base sm:text-lg font-semibold text-red-600 dark:text-red-400"
        >
          {error}
        </p>
      )}
    </div>
  );
}
