
import type { ReactNode } from 'react';

import { cn } from '@/lib/utils';

type ColoredTextVariant =
  | 'primary'
  | 'success'
  | 'warning'
  | 'danger'
  | 'secondary'
  | 'muted';

interface ColoredTextProps {
  children?: ReactNode;
  text?: ReactNode;
  icon?: ReactNode;
  variant?: ColoredTextVariant;
  size?: 'sm' | 'md' | 'lg';

  className?: string;
  iconClassName?: string;
  textClassName?: string;
}

const variantClasses: Record<ColoredTextVariant, string> = {
  primary: 'text-[#293B70] dark:text-blue-400',
  success: 'text-[#168267] dark:text-emerald-400',
  warning: 'text-[#B7791F] dark:text-amber-400',
  danger: 'text-[#DC2626] dark:text-red-400',
  secondary: 'text-[#52617D] dark:text-gray-300',
  muted: 'text-[#64748B] dark:text-gray-400',
};

const sizeClasses = {
  sm: 'text-sm sm:text-base font-semibold',
  md: 'text-base sm:text-lg font-semibold',
  lg: 'text-lg sm:text-xl font-bold',
};

export function ColoredText({
  children,
  text,
  icon,
  variant = 'secondary',
  size = 'md',
  className,
  iconClassName,
  textClassName,
}: ColoredTextProps) {
  const content = text ?? children;

  return (
    <div
      className={cn(
        'flex min-w-0 items-center gap-2',
        variantClasses[variant],
        sizeClasses[size],
        className,
      )}
    >
      {icon && (
        <span
          className={cn(
            'flex shrink-0 items-center justify-center',
            iconClassName,
          )}
        >
          {icon}
        </span>
      )}

      <span className={cn('min-w-0 leading-relaxed font-semibold', textClassName)}>
        {content}
      </span>
    </div>
  );
}
