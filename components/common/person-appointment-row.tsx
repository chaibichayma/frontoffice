
import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { UserRound } from 'lucide-react';

import { cn } from '@/lib/utils';

interface PersonAppointmentRowProps {
  name: string;
  description?: ReactNode;
  avatar?: string;
  initials?: string;

  actionLabel?: string;
  actionTo?: string;
  onActionClick?: () => void;

  className?: string;
  nameClassName?: string;
  descriptionClassName?: string;

  avatarClassName?: string;
  actionClassName?: string;

  children?: ReactNode;
}

export function PersonAppointmentRow({
  name,
  description,
  avatar,
  initials,
  actionLabel = 'Détail',
  actionTo,
  onActionClick,
  className,
  nameClassName,
  descriptionClassName,
  avatarClassName,
  actionClassName,
  children,
}: PersonAppointmentRowProps) {
  const avatarContent = avatar ? (
    <img
      src={avatar}
      alt={name}
      className="size-full rounded-full object-cover"
    />
  ) : initials ? (
    <span className="text-lg sm:text-xl font-bold text-[#52617D] dark:text-gray-200">
      {initials}
    </span>
  ) : (
    <UserRound
      size={25}
      className="text-[#AAB3C2] dark:text-gray-400"
      fill="currentColor"
      strokeWidth={1.5}
    />
  );

  const actionClasses = cn(
    'shrink-0 text-lg sm:text-xl font-bold',
    'text-[#356A9A] hover:text-[#29346F]',
    'dark:text-blue-400 dark:hover:text-blue-300',
    'transition-colors',
    actionClassName,
  );

  return (
    <div
      className={cn(
        'flex w-full min-w-0 items-center gap-3 sm:gap-4',
        'rounded-xl border border-[#E1E6F0]',
        'bg-white dark:bg-[#1F2937]',
        'px-3 py-3 sm:px-4',
        'transition-colors',
        className,
      )}
    >
      {/* AVATAR */}
      <div
        className={cn(
          'flex size-10 sm:size-11 shrink-0',
          'items-center justify-center overflow-hidden',
          'rounded-full bg-[#EEF1F6] dark:bg-gray-700',
          avatarClassName,
        )}
      >
        {avatarContent}
      </div>

      {/* INFORMATION */}
      <div className="flex min-w-0 flex-1 flex-col gap-0.5">
        <span
          className={cn(
            'truncate text-lg sm:text-xl lg:text-2xl font-bold',
            'text-[#171F45] dark:text-white',
            nameClassName,
          )}
        >
          {name}
        </span>

        {description && (
          <div
            className={cn(
              'text-base sm:text-lg lg:text-xl font-semibold',
              'leading-relaxed text-[#64748B] dark:text-gray-400',
              descriptionClassName,
            )}
          >
            {description}
          </div>
        )}

        {children}
      </div>

      {/* ACTION */}
      {actionLabel && (
        actionTo ? (
          <Link
            to={actionTo}
            className={actionClasses}
          >
            {actionLabel}
          </Link>
        ) : (
          <button
            type="button"
            onClick={onActionClick}
            className={actionClasses}
          >
            {actionLabel}
          </button>
        )
      )}
    </div>
  );
}
