
import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

import { AppButton } from './appbutton';

export type ColoredBannerVariant =
  | 'warning'
  | 'info'
  | 'success'
  | 'danger'
  | 'primary';

export interface ColoredBannerProps {
  icon: ReactNode;
  title: string;
  description?: string;

  buttonLabel?: string;
  buttonTo?: string;
  onButtonClick?: () => void;

  variant?: ColoredBannerVariant;
  className?: string;
  contentClassName?: string;
}

const variantClasses: Record<
  ColoredBannerVariant,
  {
    container: string;
    icon: string;
    title: string;
    description: string;
  }
> = {
  warning: {
    container:
      'border-[#F0D99A] bg-[#FFF7E5] dark:border-amber-800 dark:bg-amber-950/30',
    icon: 'bg-[#946200] text-white dark:bg-amber-700',
    title: 'text-[#59400A] dark:text-amber-300',
    description: 'text-[#6B5525] dark:text-amber-200',
  },

  info: {
    container:
      'border-[#C8DDF0] bg-[#EFF7FF] dark:border-blue-800 dark:bg-blue-950/30',
    icon: 'bg-[#34749C] text-white dark:bg-blue-700',
    title: 'text-[#234B6D] dark:text-blue-300',
    description: 'text-[#526D85] dark:text-blue-200',
  },

  success: {
    container:
      'border-[#B8E0CC] bg-[#EFFAF4] dark:border-green-800 dark:bg-green-950/30',
    icon: 'bg-[#16845B] text-white dark:bg-green-700',
    title: 'text-[#176044] dark:text-green-300',
    description: 'text-[#426F5B] dark:text-green-200',
  },

  danger: {
    container:
      'border-[#F1C5C5] bg-[#FFF1F1] dark:border-red-800 dark:bg-red-950/30',
    icon: 'bg-[#B42318] text-white dark:bg-red-700',
    title: 'text-[#8F2525] dark:text-red-300',
    description: 'text-[#854D4D] dark:text-red-200',
  },

  primary: {
    container:
      'border-[#CCD1EF] bg-[#F1F2FF] dark:border-indigo-800 dark:bg-indigo-950/30',
    icon: 'bg-[#293B70] text-white dark:bg-indigo-700',
    title: 'text-[#293B70] dark:text-indigo-300',
    description: 'text-[#58668F] dark:text-indigo-200',
  },
};

export function ColoredBanner({
  icon,
  title,
  description,
  buttonLabel,
  buttonTo,
  onButtonClick,
  variant = 'info',
  className,
  contentClassName,
}: ColoredBannerProps) {
  const colors = variantClasses[variant];

  return (
    <div
      className={cn(
        'flex w-full min-w-0 flex-col gap-3',
        'rounded-2xl border p-4 sm:p-5',
        'sm:flex-row sm:items-center sm:justify-between',
        colors.container,
        className,
      )}
    >
      {/* CONTENT */}
      <div
        className={cn(
          'flex min-w-0 flex-1 items-center gap-3 sm:gap-4',
          contentClassName,
        )}
      >
        {/* ICON */}
        <div
          className={cn(
            'flex size-11 shrink-0 items-center justify-center',
            'rounded-xl sm:size-12',
            colors.icon,
          )}
        >
          {icon}
        </div>

        {/* TEXT */}
        <div className="min-w-0 flex-1">
          <p
            className={cn(
              'text-sm leading-relaxed sm:text-base',
              'font-medium',
              colors.description,
            )}
          >
            <span className={cn('font-bold', colors.title)}>
              {title}
            </span>

            {description && (
              <>
                {' '}
                {description}
              </>
            )}
          </p>
        </div>
      </div>

      {/* BUTTON */}
      {buttonLabel && (
        <div className="w-full shrink-0 sm:w-auto">
          <AppButton
            variant={variant === 'warning' ? 'success' : 'primary'}
            size="lg"
            to={buttonTo}
            onClick={onButtonClick}
            fullWidth
            className="min-h-11 whitespace-nowrap sm:min-w-[190px]"
          >
            {buttonLabel}
          </AppButton>
        </div>
      )}
    </div>
  );
}
