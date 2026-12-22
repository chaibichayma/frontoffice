
import { cn } from '@/lib/utils';

interface DateBadgeProps {
  day: string | number;
  month: string;
  variant?: 'primary' | 'secondary' | 'light' | 'success';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const variantClasses = {
  primary: 'bg-[#781D1D] text-white dark:bg-[#963333]',
  secondary: 'bg-[#29346F] text-white dark:bg-[#3B4A91]',
  light: 'bg-[#F0F3FA] text-[#29346F] dark:bg-gray-700 dark:text-gray-100',
  success: 'bg-[#258675] text-white dark:bg-emerald-700',
};

const sizeClasses = {
  sm: 'size-[56px] rounded-lg',
  md: 'size-[72px] sm:size-[78px] rounded-xl',
  lg: 'size-[84px] sm:size-[90px] rounded-xl',
};

export function DateBadge({
  day,
  month,
  variant = 'primary',
  size = 'md',
  className,
}: DateBadgeProps) {
  return (
    <div
      className={cn(
        'flex shrink-0 flex-col items-center justify-center',
        'font-bold uppercase leading-tight',
        'transition-colors duration-200',
        variantClasses[variant],
        sizeClasses[size],
        className,
      )}
    >
      <span className="text-2xl sm:text-3xl font-bold">
        {day}
      </span>

      <span className="mt-0.5 text-sm sm:text-base font-bold tracking-wide">
        {month}
      </span>
    </div>
  );
}
