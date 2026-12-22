
import type { InputHTMLAttributes, ReactNode } from 'react';

import { CalendarDays } from 'lucide-react';

import { cn } from '@/lib/utils';

interface DateFieldProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'size'> {
  label?: string;
  required?: boolean;
  icon?: ReactNode;
  note?: string;
  error?: string;

  containerClassName?: string;
  labelClassName?: string;
  inputClassName?: string;
}

export function DateField({
  label,
  required = false,
  icon,
  note,
  error,
  containerClassName,
  labelClassName,
  inputClassName,
  id,
  className,
  disabled,
  ...inputProps
}: DateFieldProps) {
  return (
    <div
      className={cn(
        'flex w-full min-w-0 flex-col gap-2',
        containerClassName,
      )}
    >
      {/* LABEL */}
      {label && (
        <label
          htmlFor={id}
          className={cn(
            'text-base sm:text-lg font-bold',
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

      {/* DATE INPUT */}
      <div
        className={cn(
          'flex min-w-0 items-center',
          'min-h-[48px] sm:min-h-[64px]',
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

          disabled && 'cursor-not-allowed opacity-60',
          className,
        )}
      >
        {/* LEFT ICON */}
        <span className="ml-4 flex shrink-0 items-center text-[#64748B] dark:text-gray-400 sm:ml-5">
          {icon ?? <CalendarDays size={21} strokeWidth={1.8} />}
        </span>

        {/* INPUT */}
        <input
          {...inputProps}
          id={id}
          type="date"
          required={required}
          disabled={disabled}
          aria-invalid={!!error}
          aria-describedby={
            error
              ? `${id}-error`
              : note
                ? `${id}-note`
                : undefined
          }
          className={cn(
            'min-h-[46px] min-w-0 w-full flex-1',
            'border-0 bg-transparent',
            'px-3 sm:px-4',
            'text-base sm:text-lg font-semibold',
            'text-[#344054]',
            'outline-none ring-0',
            'focus:outline-none focus:ring-0',
            'dark:text-white',
            'disabled:cursor-not-allowed',
            'scheme-light dark:scheme-dark',
            inputClassName,
          )}
        />
      </div>

      {/* NOTE */}
      {note && (
        <p
          id={`${id}-note`}
          className="text-sm sm:text-base font-medium leading-relaxed text-[#64748B] dark:text-gray-400"
        >
          {note}
        </p>
      )}

      {/* ERROR */}
      {error && (
        <p
          id={`${id}-error`}
          role="alert"
          className="text-sm sm:text-base font-semibold text-red-600 dark:text-red-400"
        >
          {error}
        </p>
      )}
    </div>
  );
}
