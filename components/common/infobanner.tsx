
import type { ReactNode } from 'react';
import { UsersRound } from 'lucide-react';

import { cn } from '@/lib/utils';

interface InfoBannerProps {
  message: ReactNode;
  icon?: ReactNode;
  className?: string;
  iconClassName?: string;
  textClassName?: string;
}

export function InfoBanner({
  message,
  icon = <UsersRound size={18} />,
  className,
  iconClassName,
  textClassName,
}: InfoBannerProps) {
  return (
    <div
      role="status"
      className={cn(
        'flex w-full min-w-0 items-center gap-2.5',
        'text-lg sm:text-xl font-semibold',
        'text-[#52617D] dark:text-gray-300',
        className,
      )}
    >
      <span
        className={cn(
          'flex shrink-0 items-center justify-center',
          'text-[#29346F] dark:text-blue-400',
          iconClassName,
        )}
      >
        {icon}
      </span>

      <p className={cn('min-w-0 leading-relaxed font-semibold', textClassName)}>
        {message}
      </p>
    </div>
  );
}
