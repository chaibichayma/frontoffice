
import { cn } from '@/lib/utils';

interface CheckboxFieldProps {
  label: string;
  count?: number | string;
  checked?: boolean;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
  disabled?: boolean;
  name?: string;
  id?: string;
  className?: string;
  checkboxClassName?: string;
  labelClassName?: string;
  countClassName?: string;
}

export function CheckboxField({
  label,
  count,
  checked,
  defaultChecked,
  onChange,
  disabled = false,
  name,
  id,
  className,
  checkboxClassName,
  labelClassName,
  countClassName,
}: CheckboxFieldProps) {
  return (
    <label
      htmlFor={id}
      className={cn(
        'flex w-full min-w-0 items-center justify-between gap-3',
        'cursor-pointer select-none',
        disabled && 'cursor-not-allowed opacity-50',
        className,
      )}
    >
      <span className="flex min-w-0 items-center gap-3">
        <input
          id={id}
          name={name}
          type="checkbox"
          checked={checked}
          defaultChecked={defaultChecked}
          onChange={(event) => onChange?.(event.target.checked)}
          disabled={disabled}
          className={cn(
            'size-5 shrink-0 cursor-pointer appearance-none',
            'rounded-[4px] border border-[#AAB3C2] bg-white',
            'checked:border-[#29346F] checked:bg-[#29346F]',
            'dark:border-gray-500 dark:bg-gray-800',
            'dark:checked:border-blue-500 dark:checked:bg-blue-500',
            'focus-visible:outline-none focus-visible:ring-2',
            'focus-visible:ring-[#29346F] focus-visible:ring-offset-2',
            'disabled:cursor-not-allowed',
            'transition-colors duration-150',
            checkboxClassName,
          )}
        />

        <span
          className={cn(
            'truncate text-base font-normal',
            'text-[#52617D] dark:text-gray-300',
            labelClassName,
          )}
        >
          {label}
        </span>
      </span>

      {count !== undefined && (
        <span
          className={cn(
            'shrink-0 text-base font-normal tabular-nums',
            'text-[#64748B] dark:text-gray-400',
            countClassName,
          )}
        >
          {count}
        </span>
      )}
    </label>
  );
}
