import { useState } from 'react';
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

  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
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
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <label className="text-xl sm:text-2xl font-bold text-[#344054] dark:text-gray-200">
          {label}
        </label>

        {visibility && onVisibilityChange && (
          <VisibilityControl
            value={visibility}
            onChange={onVisibilityChange}
            className="w-fit"
          />
        )}
      </div>

      {/* TAG INPUT */}
      <div
        className={cn(
          'flex min-h-[60px] w-full min-w-0 flex-wrap items-center gap-2',
          'rounded-xl border border-[#C8CED9] bg-white',
          'px-2.5 py-2.5 sm:px-3',
          'transition-all duration-200',
          'focus-within:border-[#29346F]',
          'focus-within:ring-2 focus-within:ring-[#29346F]/10',
          'dark:border-gray-700 dark:bg-[#1F2937]',
          disabled && 'cursor-not-allowed opacity-60',
        )}
      >
        {/* TAGS */}
        {value.map((tag) => (
          <span
            key={tag}
            className={cn(
              'inline-flex max-w-full items-center gap-2',
              'rounded-lg bg-[#EAF1FA] px-3 py-2',
              'text-base sm:text-lg font-semibold',
              'text-[#344875] dark:bg-gray-700 dark:text-gray-100',
            )}
          >
            <span className="min-w-0 break-words">{tag}</span>

            <button
              type="button"
              disabled={disabled}
              onClick={() => removeTag(tag)}
              aria-label={`Supprimer ${tag}`}
              className="shrink-0 rounded-full text-[#52617D] transition-colors hover:text-red-600 disabled:cursor-not-allowed dark:text-gray-300 dark:hover:text-red-400"
            >
              <X size={17} />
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
            'min-h-10 min-w-[120px] flex-1',
            'border-0 bg-transparent px-1',
            'text-lg sm:text-xl font-medium',
            'text-[#344054] placeholder:text-[#98A2B3]',
            'outline-none ring-0 focus:outline-none focus:ring-0',
            'dark:text-white dark:placeholder:text-gray-500',
          )}
        />
      </div>

      {/* HELPER TEXT */}
      {helperText && (
        <p className="text-base sm:text-lg font-medium leading-relaxed text-[#64748B] dark:text-gray-400">
          {helperText}
        </p>
      )}
    </div>
  );
}