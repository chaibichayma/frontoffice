
import { useState } from 'react';
import type { KeyboardEvent } from 'react';
import { X } from 'lucide-react';

import { cn } from '@/lib/utils';
import {
  VisibilityControl,
  type VisibilityValue,
} from './visibilitycontrol';

interface TagInputFieldProps {
  label: string;
  value: string[];
  onChange: (value: string[]) => void;
  placeholder?: string;
  helperText?: string;
  visibility?: VisibilityValue;
  onVisibilityChange?: (value: VisibilityValue) => void;
  className?: string;
  disabled?: boolean;
  maxTags?: number;
}

export function TagInputField({
  label,
  value,
  onChange,
  placeholder = 'Ajouter...',
  helperText = 'Tapez puis appuyez sur Entrée. Cliquez sur × pour retirer.',
  visibility,
  onVisibilityChange,
  className,
  disabled = false,
  maxTags,
}: TagInputFieldProps) {
  const [inputValue, setInputValue] = useState('');

  const addTag = () => {
    const newTag = inputValue.trim();

    if (
      !newTag ||
      disabled ||
      value.some((tag) => tag.toLowerCase() === newTag.toLowerCase()) ||
      (maxTags !== undefined && value.length >= maxTags)
    ) {
      return;
    }

    onChange([...value, newTag]);
    setInputValue('');
  };

  const removeTag = (tagToRemove: string) => {
    if (disabled) return;

    onChange(value.filter((tag) => tag !== tagToRemove));
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Enter' || event.key === ',') {
      event.preventDefault();
      addTag();
    }

    if (event.key === 'Backspace' && !inputValue && value.length > 0) {
      removeTag(value[value.length - 1]);
    }
  };

  return (
    <div className={cn('flex w-full min-w-0 flex-col gap-2', className)}>
      {/* LABEL + VISIBILITY */}
      <div className="flex items-center justify-between gap-3">
        <label className="text-lg font-semibold text-[#293B70] dark:text-white sm:text-xl">
          {label}
        </label>

        {visibility && onVisibilityChange && (
          <VisibilityControl
            value={visibility}
            onChange={onVisibilityChange}
            className="w-fit shrink-0"
          />
        )}
      </div>

      {/* TAG INPUT */}
      <div
        className={cn(
          'flex min-h-[70px] w-full min-w-0 flex-wrap',
          'content-start items-center gap-2',
          'rounded-xl border border-[#C8CED9]',
          'bg-white px-2 py-2 sm:px-2.5',
          'transition-colors duration-200',
          'focus-within:border-[#29346F]',
          'dark:border-gray-700 dark:bg-[#1F2937]',
          disabled && 'cursor-not-allowed opacity-60',
        )}
      >
        {/* TAGS */}
        {value.map((tag) => (
          <span
            key={tag}
            className={cn(
              'inline-flex max-w-full min-h-[44px]',
              'items-center justify-center gap-2',
              'rounded-lg bg-[#EAF1FA]',
              'px-3 py-2',
              'text-base font-semibold sm:text-lg',
              'text-[#293B70]',
              'dark:bg-gray-700 dark:text-gray-100',
            )}
          >
            <span className="min-w-0 break-words">
              {tag}
            </span>

            <button
              type="button"
              disabled={disabled}
              onClick={() => removeTag(tag)}
              aria-label={`Supprimer ${tag}`}
              className={cn(
                'inline-flex shrink-0 items-center justify-center',
                'rounded-full text-[#293B70]',
                'transition-colors hover:text-red-600',
                'disabled:cursor-not-allowed',
                'dark:text-gray-300 dark:hover:text-red-400',
              )}
            >
              <X size={16} strokeWidth={1.8} />
            </button>
          </span>
        ))}

        {/* INPUT */}
        <input
          type="text"
          value={inputValue}
          onChange={(event) => setInputValue(event.target.value)}
          onKeyDown={handleKeyDown}
          onBlur={addTag}
          placeholder={placeholder}
          disabled={
            disabled ||
            (maxTags !== undefined && value.length >= maxTags)
          }
          className={cn(
            'min-h-[44px] w-full min-w-0 flex-1 basis-full',
            'border-0 bg-transparent px-2 py-1',
            'text-base font-medium sm:text-lg',
            'text-[#344054]',
            'placeholder:text-[#7B8494] placeholder:font-normal',
            'outline-none ring-0',
            'focus:outline-none focus:ring-0',
            'dark:text-white dark:placeholder:text-gray-400',
          )}
        />
      </div>

      {/* HELPER TEXT */}
      {helperText && (
        <p className="text-base font-normal leading-relaxed text-[#64748B] dark:text-gray-400 sm:text-lg">
          {helperText}
        </p>
      )}
    </div>
  );
}
