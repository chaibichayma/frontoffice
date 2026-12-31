
import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface OrganizationSelectorProps {
  label?: string;
  name: string;
  description?: string;
  icon?: ReactNode;
  className?: string;
  nameClassName?: string;
}

export function OrganizationSelector({
  label = 'Publier au nom de',
  name,
  description,
  icon,
  className,
  nameClassName,
}: OrganizationSelectorProps) {
  return (
    <div className={cn('w-full min-w-0 space-y-1', className)}>
      {/* LABEL */}
      <label className="block text-base sm:text-lg font-semibold text-[#293B70] dark:text-white">
        {label}
      </label>

      {/* ORGANIZATION */}
      <div
        className={cn(
          'flex min-h-[64px] w-full min-w-0 items-center gap-3',
          'rounded-2xl border border-[#29346F]',
          'bg-[#EDF2FC] px-4 py-3',
          'dark:border-blue-500 dark:bg-blue-950/30',
        )}
      >
        {icon && (
          <div
            className={cn(
              'flex size-11 shrink-0 items-center justify-center',
              'rounded-xl bg-[#46516F] text-white',
              'dark:bg-blue-800',
            )}
          >
            {icon}
          </div>
        )}

        <span
          className={cn(
            'min-w-0 break-words',
            'text-base sm:text-lg font-bold',
            'text-[#293B70] dark:text-white',
            nameClassName,
          )}
        >
          {name}
        </span>
      </div>

      {/* DESCRIPTION */}
      {description && (
        <p
          className={cn(
            'text-base sm:text-lg font-normal leading-relaxed',
            'text-[#64748B] dark:text-gray-400',
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}
