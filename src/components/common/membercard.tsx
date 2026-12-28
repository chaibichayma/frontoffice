
import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';
import {
  AppButton,
  type AppButtonVariant,
  type AppButtonSize,
} from './appbutton';

interface MemberCardProps {
  image?: string;
  imageAlt?: string;
  title: ReactNode;
  subtitle?: ReactNode;
  leading?: ReactNode;

  actionLabel?: string;
  actionIcon?: ReactNode;
  onAction?: () => void;
  actionVariant?: AppButtonVariant;
  actionSize?: AppButtonSize;

  description?: ReactNode;
  children?: ReactNode;

  className?: string;
  imageClassName?: string;
  titleClassName?: string;
  subtitleClassName?: string;
  actionClassName?: string;

  placeholder?: boolean;
}

export function MemberCard({
  image,
  imageAlt = '',
  title,
  subtitle,
  actionLabel,
  actionIcon,
  onAction,
  leading,
  actionVariant = 'outline',
  actionSize = 'md',
  description,
  children,
  className,
  imageClassName,
  titleClassName,
  subtitleClassName,
  actionClassName,
  placeholder = false,
}: MemberCardProps) {
  return (
    <article
      className={cn(
        'flex min-w-0 flex-col justify-between',
        'min-h-[245px] rounded-2xl border p-5',
        'border-[#E1E6F0] bg-white',
        'dark:border-gray-700 dark:bg-[#1F2937]',
        'transition-colors duration-200',
        placeholder && [
          'border-dashed border-[#C8CED9]',
          'bg-[#F8FAFC] dark:bg-gray-800/60',
        ],
        className,
      )}
    >
      {/* INFORMATIONS + ACTION */}
      <div className="flex min-w-0 flex-1 flex-col sm:flex-row sm:items-center sm:gap-4">

        {/* IMAGE / LEADING + TEXT */}
        <div className="flex min-w-0 flex-1 items-center gap-3">

          {leading && (
            <div className="flex shrink-0 items-center justify-center">
              {leading}
            </div>
          )}

          {image && (
            <img
              src={image}
              alt={imageAlt}
              className={cn(
                'size-12 shrink-0 rounded-full object-cover sm:size-14',
                imageClassName,
              )}
            />
          )}

          <div className="min-w-0 flex-1">
            <h3
              className={cn(
                'break-words text-lg font-bold sm:text-xl',
                'text-[#293B70] dark:text-white',
                titleClassName,
              )}
            >
              {title}
            </h3>

            {subtitle && (
              <div
                className={cn(
                  'mt-1 break-words text-base sm:text-lg',
                  'font-medium leading-relaxed',
                  'text-[#64748B] dark:text-gray-400',
                  subtitleClassName,
                )}
              >
                {subtitle}
              </div>
            )}
          </div>
        </div>

        {/* ACTION */}
        {actionLabel && (
          <div className="mt-4 shrink-0 sm:mt-0">
            <AppButton
              variant={actionVariant}
              size={actionSize}
              icon={actionIcon}
              onClick={onAction}
              fullWidth
              className={cn(
                'sm:w-auto',
                actionClassName,
              )}
            >
              {actionLabel}
            </AppButton>
          </div>
        )}
      </div>

      {/* DESCRIPTION */}
      {description && (
        <div className="mt-4 text-base font-medium leading-relaxed text-[#64748B] dark:text-gray-400 sm:text-lg">
          {description}
        </div>
      )}

      {/* CHILDREN */}
      {children && (
        <div className="mt-4">
          {children}
        </div>
      )}
    </article>
  );
}
