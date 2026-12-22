
import type {
  TextareaHTMLAttributes,
  ReactNode,
} from 'react';

import { cn } from '@/lib/utils';

interface TextareaFieldProps
  extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  title?: string;
  label?: string;
  titleAction?: ReactNode;

  required?: boolean;
  note?: string;
  error?: string;
  showCount?: boolean;

  containerClassName?: string;
  labelClassName?: string;
  textareaClassName?: string;
}

export function TextareaField({
  title,
  label,
  titleAction,
  required = false,
  note,
  error,
  showCount = true,
  containerClassName,
  labelClassName,
  textareaClassName,
  id,
  className,
  value,
  defaultValue,
  maxLength = 3000,
  ...textareaProps
}: TextareaFieldProps) {
  const currentValue = value ?? defaultValue ?? '';
  const characterCount = String(currentValue).length;

  const fieldTitle = title ?? label;

  return (
    <div
      className={cn(
        'flex w-full min-w-0 flex-col gap-2',
        containerClassName,
      )}
    >
      {/* TITLE + ACTION */}
      {(fieldTitle || titleAction) && (
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          {fieldTitle && (
            <label
              htmlFor={id}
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

      {/* TEXTAREA CONTAINER */}
      <div
        className={cn(
          'w-full min-w-0 rounded-lg border',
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

          textareaProps.disabled && 'cursor-not-allowed opacity-60',
          className,
        )}
      >
        <textarea
          {...textareaProps}
          id={id}
          value={value}
          defaultValue={defaultValue}
          required={required}
          maxLength={maxLength}
          aria-invalid={!!error}
          aria-describedby={
            [
              error ? `${id}-error` : undefined,
              note ? `${id}-note` : undefined,
              showCount ? `${id}-count` : undefined,
            ]
              .filter(Boolean)
              .join(' ') || undefined
          }
          className={cn(
            'block w-full min-w-0',
            'min-h-[120px] sm:min-h-[145px]',
            'rounded-lg border-0',
            'bg-transparent',
            'px-4 py-3 sm:px-4 sm:py-4',
            'text-lg sm:text-xl font-semibold leading-relaxed',
            'text-[#344054] placeholder:text-lg placeholder:font-medium placeholder:text-[#98A2B3]',
            'outline-none ring-0',
            'focus:outline-none focus:ring-0',
            'dark:text-white dark:placeholder:text-gray-500',
            'disabled:cursor-not-allowed',
            'resize-y',
            textareaClassName,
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

      {/* CHARACTER COUNT */}
      {showCount && (
        <div
          id={`${id}-count`}
          className="flex justify-end text-base sm:text-lg font-semibold text-[#64748B] dark:text-gray-400"
        >
          {characterCount} / {maxLength}
        </div>
      )}
    </div>
  );
}
