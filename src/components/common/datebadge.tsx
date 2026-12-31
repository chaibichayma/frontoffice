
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
  sm: '!h-[30px] !w-[30px] rounded-md',
  md: '!h-[38px] !w-[38px] rounded-lg',
  lg: '!h-[70px] !w-[70px] rounded-lg',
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

      <div className="mt-0.5 flex items-center justify-center text-sm sm:text-base font-bold tracking-wide">
  <span>{month.replace(/\.$/, '')}</span>
  <span className="ml-[1px]">.</span>
</div>
    </div>
  );
}
