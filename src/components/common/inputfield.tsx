
import type { InputHTMLAttributes, ReactNode } from 'react';
import { Globe } from 'lucide-react';

import { cn } from '@/lib/utils';

interface InputFieldProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size'> {
  label?: string;
  required?: boolean;
  icon?: ReactNode;
  visibilityLabel?: string;

  error?: string;
  note?: string;

  containerClassName?: string;
  labelClassName?: string;
  inputClassName?: string;
}

export function InputField({
  label,
  required = false,
  icon,
  visibilityLabel,
  error,
  note,
  containerClassName,
  labelClassName,
  inputClassName,
  id,
  className,
  ...inputProps
}: InputFieldProps) {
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

      {/* INPUT CONTAINER */}
      <div
        className={cn(
          'flex min-w-0 items-center',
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

          inputProps.disabled && 'cursor-not-allowed opacity-60',
          className,
        )}
      >
        {/* ICON */}
        {icon && (
          <span className="ml-4 flex shrink-0 items-center text-[#64748B] dark:text-gray-400 sm:ml-5">
            {icon}
          </span>
        )}

        {/* INPUT */}
        <input
          {...inputProps}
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
            'h-full min-h-[46px] min-w-0 w-full flex-1',
            'border-0 bg-transparent outline-none ring-0',
            'px-4 text-lg sm:text-xl font-semibold',
            'text-[#344054] placeholder:text-lg placeholder:font-medium placeholder:text-[#98A2B3]',
            'focus:outline-none focus:ring-0',
            'dark:text-white dark:placeholder:text-gray-500',
            'disabled:cursor-not-allowed',
            icon && 'pl-3',
            inputClassName,
          )}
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
