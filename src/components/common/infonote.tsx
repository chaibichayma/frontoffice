
import type { ReactNode } from 'react';

import {
  CheckCircle2,
  AlertTriangle,
  Info,
  CircleX,
} from 'lucide-react';

import { cn } from '@/lib/utils';

export type InfoNoteVariant =
  | 'success'
  | 'warning'
  | 'info'
  | 'danger';

interface InfoNoteProps {
  title: ReactNode;
  description: ReactNode;
  variant?: InfoNoteVariant;
  icon?: ReactNode;
  action?: ReactNode;
  className?: string;
  contentClassName?: string;
  actionClassName?: string;
}

const variantStyles: Record<
  InfoNoteVariant,
  {
    container: string;
    icon: string;
    title: string;
    description: string;
  }
> = {
  success: {
    container:
      'border-[#CDE8DA] bg-[#F0F8F4] dark:border-emerald-800 dark:bg-emerald-950/30',
    icon: 'text-[#258675] dark:text-emerald-400',
    title: 'text-[#202B45] dark:text-emerald-300',
    description: 'text-[#52617D] dark:text-emerald-200/80',
  },

  warning: {
    container:
      'border-[#F1DDAA] bg-[#FFFAEB] dark:border-amber-800 dark:bg-amber-950/30',
    icon: 'text-[#B7791F] dark:text-amber-400',
    title: 'text-[#202B45] dark:text-amber-300',
    description: 'text-[#52617D] dark:text-amber-200/80',
  },

  info: {
    container:
      'border-[#D6E2F2] bg-[#F0F5FC] dark:border-blue-800 dark:bg-blue-950/30',
    icon: 'text-[#356A9A] dark:text-blue-400',
    title: 'text-[#202B45] dark:text-blue-300',
    description: 'text-[#52617D] dark:text-blue-200/80',
  },

  danger: {
    container:
      'border-[#EBD9D9] bg-[#F8EEEE] dark:border-red-800 dark:bg-red-950/30',
    icon: 'text-[#781D1D] dark:text-red-400',
    title: 'text-[#202B45] dark:text-red-300',
    description: 'text-[#52617D] dark:text-red-200/80',
  },
};

const defaultIcons: Record<InfoNoteVariant, ReactNode> = {
  success: <CheckCircle2 size={20} />,
  warning: <AlertTriangle size={20} />,
  info: <Info size={20} />,
  danger: <CircleX size={20} />,
};

export function InfoNote({
  title,
  description,
  variant = 'info',
  icon,
  action,
  className,
  contentClassName,
  actionClassName,
}: InfoNoteProps) {
  const styles = variantStyles[variant];

  return (
    <div
      role={variant === 'danger' || variant === 'warning' ? 'alert' : 'status'}
      className={cn(
        'flex w-full min-w-0 flex-col gap-4',
        'rounded-xl border p-4 sm:p-5',
        'transition-colors duration-200',
        styles.container,
        className,
      )}
    >
      {/* CONTENT */}
      <div className={cn('flex min-w-0 items-start gap-4', contentClassName)}>
        {/* ICON */}
        <div
          className={cn(
            'flex size-12 shrink-0 items-center justify-center',
            'rounded-xl border border-[#E5DADA]',
            'bg-white dark:border-gray-700 dark:bg-gray-800',
            styles.icon,
          )}
        >
          <span className="[&>svg]:size-5">
            {icon ?? defaultIcons[variant]}
          </span>
        </div>

        {/* TITLE + DESCRIPTION */}
        <div className="min-w-0 flex-1">
          <h3
            className={cn(
              'text-base sm:text-lg font-bold leading-relaxed',
              styles.title,
            )}
          >
            {title}
          </h3>

          <div
            className={cn(
              'text-base sm:text-lg font-normal leading-relaxed',
              styles.description,
            )}
          >
            {description}
          </div>
        </div>
      </div>

      {/* OPTIONAL ACTION */}
      {action && (
        <div
          className={cn(
            'flex flex-wrap items-center pl-0 sm:pl-16',
            actionClassName,
          )}
        >
          {action}
        </div>
      )}
    </div>
  );
}
