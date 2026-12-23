
import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';
import { AppButton, type AppButtonVariant, type AppButtonSize } from './appbutton';

interface MemberCardProps {
  image?: string;
  imageAlt?: string;
  title: ReactNode;
  subtitle?: ReactNode;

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
      <div className="min-w-0">
        <div className="flex min-w-0 items-start gap-3">
          {image && (
            <img
              src={image}
              alt={imageAlt}
              className={cn(
                'size-12 sm:size-14 shrink-0 rounded-full object-cover',
                imageClassName,
              )}
            />
          )}

          <div className="min-w-0 flex-1">
            <h3
              className={cn(
                'break-words text-lg sm:text-xl font-bold',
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

        {description && (
          <div className="mt-4 text-base sm:text-lg font-medium leading-relaxed text-[#64748B] dark:text-gray-400">
            {description}
          </div>
        )}

        {children && (
          <div className="mt-4">
            {children}
          </div>
        )}
      </div>

      {actionLabel && (
        <div className="mt-5">
          <AppButton
            variant={actionVariant}
            size={actionSize}
            icon={actionIcon}
            onClick={onAction}
            fullWidth
            className={cn('sm:w-auto', actionClassName)}
          >
            {actionLabel}
          </AppButton>
        </div>
      )}
    </article>
  );
}
