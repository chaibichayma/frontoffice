
import type { ReactNode } from 'react';

import { cn } from '@/lib/utils';

export type StatusBadgeVariant =
  | 'success'
  | 'info'
  | 'warning'
  | 'danger'
  | 'neutral'
  | 'primary';

interface StatusBadgeProps {
  children: ReactNode;
  variant?: StatusBadgeVariant;
  icon?: ReactNode;
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

const variantClasses: Record<StatusBadgeVariant, string> = {
  success: [
    'bg-[#E9F5F0] text-[#18734F]',
    'dark:bg-emerald-900/40 dark:text-emerald-300',
  ].join(' '),

  info: [
    'bg-[#EAF1FA] text-[#293B70]',
    'dark:bg-blue-900/40 dark:text-blue-300',
  ].join(' '),

  warning: [
    'bg-[#FFF5DF] text-[#806116]',
    'dark:bg-amber-900/40 dark:text-amber-300',
  ].join(' '),

  danger: [
    'bg-[#FCEAEA] text-[#B42318]',
    'dark:bg-red-900/40 dark:text-red-300',
  ].join(' '),

  neutral: [
    'bg-[#F0F3FA] text-[#52617D]',
    'dark:bg-gray-700 dark:text-gray-300',
  ].join(' '),

  primary: [
    'bg-[#29346F] text-white',
    'dark:bg-[#3B4A91] dark:text-white',
  ].join(' '),
};

const sizeClasses = {
  sm: 'min-h-8 px-3 text-sm font-semibold gap-1.5',
  md: 'min-h-10 px-4 text-base sm:text-lg font-bold gap-2',
  lg: 'min-h-12 px-5 text-lg sm:text-xl font-bold gap-2.5',
};

export function StatusBadge({
  children,
  variant = 'success',
  icon,
  className,
  size = 'md',
}: StatusBadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex max-w-full w-fit',
        'items-center justify-center',
        'rounded-full font-semibold',
        'leading-tight',
        'transition-colors duration-200',
        variantClasses[variant],
        sizeClasses[size],
        className,
      )}
    >
      {icon && (
        <span className="flex shrink-0 items-center justify-center">
          {icon}
        </span>
      )}

      <span className="min-w-0 break-words">
        {children}
      </span>
    </span>
  );
}
