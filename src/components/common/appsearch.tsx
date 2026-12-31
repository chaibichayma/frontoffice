
import { Search, X } from 'lucide-react';

import { cn } from '@/lib/utils';

interface AppSearchProps {
  placeholder?: string;
  value: string;
  onChange: (value: string) => void;
  className?: string;
  inputClassName?: string;
  fullWidth?: boolean;
  disabled?: boolean;
  showClear?: boolean;
}

export function AppSearch({
  placeholder = 'Rechercher...',
  value,
  onChange,
  className,
  inputClassName,
  fullWidth = true,
  disabled = false,
  showClear = true,
}: AppSearchProps) {
  return (
    <div
      className={cn(
        'relative flex h-[51px] min-w-0 items-center',
        'rounded-[5px] border border-[#C8CED9]',
        'bg-white dark:bg-[#1F2937]',
        'transition-all duration-200',
        'focus-within:border-[#29346F]',
        'focus-within:ring-2 focus-within:ring-[#29346F]/10',
        'dark:border-gray-700 dark:focus-within:border-blue-400',
        'dark:focus-within:ring-blue-400/10',
        fullWidth && 'w-full',
        disabled && 'cursor-not-allowed opacity-60',
        className,
      )}
    >
      <Search
        size={18}
        strokeWidth={1.8}
        className="ml-4 shrink-0 text-[#64748B] dark:text-gray-400"
      />

      <input
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        disabled={disabled}
        className={cn(
          'h-full min-w-0 flex-1',
          'bg-transparent outline-none',
          'px-3',
          'text-[17px] font-normal',
'text-[#344054]',
'placeholder:text-[17px] placeholder:font-normal placeholder:text-[#7B8494]',
          'dark:text-white dark:placeholder:text-gray-400',
          'disabled:cursor-not-allowed',
          'border-0 focus:ring-0',
          inputClassName,
        )}
      />

      {showClear && value && !disabled && (
        <button
          type="button"
          onClick={() => onChange('')}
          aria-label="Effacer la recherche"
          className="mr-3 flex size-7 shrink-0 items-center justify-center rounded-full text-[#64748B] transition hover:bg-[#F0F3FA] hover:text-[#293B70] dark:text-gray-400 dark:hover:bg-gray-700 dark:hover:text-white"
        >
          <X size={16} />
        </button>
      )}
    </div>
  );
}
