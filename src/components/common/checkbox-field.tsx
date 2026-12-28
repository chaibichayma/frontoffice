
import { cn } from '@/lib/utils';

interface CheckboxFieldProps {
  label: string;
  checked?: boolean;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
  disabled?: boolean;
  name?: string;
  id?: string;
  className?: string;
  checkboxClassName?: string;
  labelClassName?: string;
}

export function CheckboxField({
  label,
  checked,
  defaultChecked,
  onChange,
  disabled = false,
  name,
  id,
  className,
  checkboxClassName,
  labelClassName,
}: CheckboxFieldProps) {
  return (
    <label
      htmlFor={id}
      className={cn(
        'inline-flex w-fit items-center gap-3',
        'cursor-pointer select-none',
        disabled && 'cursor-not-allowed opacity-50',
        className,
      )}
    >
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
          'text-base sm:text-lg font-medium',
          'text-[#52617D] dark:text-gray-300',
          labelClassName,
        )}
      >
        {label}
      </span>
    </label>
  );
}
