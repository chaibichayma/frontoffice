
import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

type IconTextVariant =
  | 'primary'
  | 'success'
  | 'warning'
  | 'danger'
  | 'muted';

interface IconTextProps {
  icon: ReactNode;
  children: ReactNode;
  variant?: IconTextVariant;
  className?: string;
  iconClassName?: string;
  textClassName?: string;
}

const variantClasses: Record<IconTextVariant, string> = {
  primary: 'text-[#356A9A] dark:text-blue-400',
  success: 'text-[#258675] dark:text-emerald-400',
  warning: 'text-[#B7791F] dark:text-amber-400',
  danger: 'text-[#DC2626] dark:text-red-400',
  muted: 'text-[#64748B] dark:text-gray-400',
};

export function IconText({
  icon,
  children,
  variant = 'primary',
  className,
  iconClassName,
  textClassName,
}: IconTextProps) {
  return (
    <div
      className={cn(
        'inline-flex min-w-0 items-center gap-2',
        'text-base sm:text-lg font-semibold',
        variantClasses[variant],
        className,
      )}
    >
      <span
        className={cn(
          'flex shrink-0 items-center justify-center',
          'text-[#781D1D] dark:text-[#C47A7A]',
          '[&>svg]:!text-[#781D1D] dark:[&>svg]:!text-[#C47A7A]',
          iconClassName,
        )}
      >
        {icon}
      </span>

      <span className={cn('min-w-0 leading-relaxed', textClassName)}>
        {children}
      </span>
    </div>
  );
}
