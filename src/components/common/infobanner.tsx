import type { ReactNode } from 'react';
import { Info } from 'lucide-react';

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
  icon = <Info size={17} />,
  className,
  iconClassName,
  textClassName,
}: InfoBannerProps) {
  return (
    <div
      role="status"
      className={cn(
        'flex w-full min-w-0 items-start gap-2',
        className,
      )}
    >
      {/* ICON */}
      <span
        className={cn(
          'inline-flex shrink-0 items-center justify-center pt-1',
          'text-[#52617D] dark:text-gray-400',
          '[&>svg]:block [&>svg]:size-4',
          iconClassName,
        )}
      >
        {icon}
      </span>

      {/* MESSAGE */}
      <p
        className={cn(
          'min-w-0 text-sm sm:text-[15px]',
          'font-normal leading-relaxed',
          'text-[#52617D] dark:text-gray-300',
          textClassName,
        )}
      >
        {message}
      </p>
    </div>
  );
}