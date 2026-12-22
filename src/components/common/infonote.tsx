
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
    title: 'text-[#176B50] dark:text-emerald-300',
    description: 'text-[#427565] dark:text-emerald-200/80',
  },

  warning: {
    container:
      'border-[#F1DDAA] bg-[#FFFAEB] dark:border-amber-800 dark:bg-amber-950/30',
    icon: 'text-[#B7791F] dark:text-amber-400',
    title: 'text-[#805B13] dark:text-amber-300',
    description: 'text-[#92712E] dark:text-amber-200/80',
  },

  info: {
    container:
      'border-[#D6E2F2] bg-[#F0F5FC] dark:border-blue-800 dark:bg-blue-950/30',
    icon: 'text-[#356A9A] dark:text-blue-400',
    title: 'text-[#293B70] dark:text-blue-300',
    description: 'text-[#526A89] dark:text-blue-200/80',
  },

  danger: {
    container:
      'border-[#F1CCCC] bg-[#FEF2F2] dark:border-red-800 dark:bg-red-950/30',
    icon: 'text-[#C24141] dark:text-red-400',
    title: 'text-[#A12B2B] dark:text-red-300',
    description: 'text-[#9B5555] dark:text-red-200/80',
  },
};

const defaultIcons: Record<InfoNoteVariant, ReactNode> = {
  success: <CheckCircle2 size={26} />,
  warning: <AlertTriangle size={26} />,
  info: <Info size={26} />,
  danger: <CircleX size={26} />,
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
      <div className={cn('flex min-w-0 items-start gap-3', contentClassName)}>
        {/* ICON */}
        <div
          className={cn(
            'mt-0.5 flex shrink-0 items-center justify-center',
            styles.icon,
          )}
        >
          {icon ?? defaultIcons[variant]}
        </div>

        {/* TITLE + DESCRIPTION */}
        <div className="min-w-0 flex-1">
          <h3
            className={cn(
              'text-xl sm:text-2xl lg:text-3xl font-bold leading-snug',
              styles.title,
            )}
          >
            {title}
          </h3>

          <div
            className={cn(
              'mt-2 text-lg sm:text-xl font-semibold leading-relaxed',
              styles.description,
            )}
          >
            {description}
          </div>
        </div>
      </div>

      {/* OPTIONAL ACTION */}
      {action && (
        <div className={cn('flex flex-wrap items-center pl-8', actionClassName)}>
          {action}
        </div>
      )}
    </div>
  );
}
