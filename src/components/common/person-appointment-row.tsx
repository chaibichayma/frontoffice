
import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { UserRound } from 'lucide-react';

import { cn } from '@/lib/utils';

interface PersonAppointmentRowProps {
  name: string;
  description?: ReactNode;
  avatar?: string;
  initials?: string;
  action?: ReactNode;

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
  action,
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
    <span className="text-base font-semibold text-[#52617D] dark:text-gray-200">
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
    'shrink-0 whitespace-nowrap',
    'text-base font-semibold sm:text-lg',
    'text-[#356A9A] hover:text-[#29346F]',
    'dark:text-blue-400 dark:hover:text-blue-300',
    'transition-colors duration-200',
    'focus-visible:outline-none focus-visible:underline',
    actionClassName,
  );

  return (
    <div
      className={cn(
        'flex w-full min-w-0 items-center gap-3 sm:gap-4',
        'rounded-xl border border-[#E1E6F0]',
        'bg-[#FCFDFE] dark:border-gray-700 dark:bg-[#1F2937]',
        'px-3 py-3 sm:px-4 sm:py-3.5',
        'transition-colors duration-200',
        className,
      )}
    >
      {/* AVATAR */}
      <div
        className={cn(
          'flex size-10 shrink-0 items-center justify-center',
          'overflow-hidden rounded-full',
          'bg-[#EEF1F6] dark:bg-gray-700',
          'sm:size-11',
          avatarClassName,
        )}
      >
        {avatarContent}
      </div>

      {/* INFORMATION */}
      <div className="flex min-w-0 flex-1 flex-col gap-0.5">
        <span
          className={cn(
            'truncate text-base font-bold sm:text-lg',
            'leading-snug text-[#171F45] dark:text-white',
            nameClassName,
          )}
        >
          {name}
        </span>

        {description && (
          <div
            className={cn(
              'text-sm font-medium sm:text-base',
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
      {action ? (
        <div className="shrink-0">
          {action}
        </div>
      ) : (
        actionLabel &&
        (actionTo ? (
          <Link to={actionTo} className={actionClasses}>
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
        ))
      )}
    </div>
  );
}
