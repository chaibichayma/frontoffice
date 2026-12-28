
import type { ReactNode } from 'react';
import { ArrowRight } from 'lucide-react';

import { cn } from '@/lib/utils';

import { DateBadge } from './datebadge';
import {
  StatusBadge,
  type StatusBadgeVariant,
} from './statusbadge';
import {
  AppButton,
  type AppButtonVariant,
} from './appbutton';
import { InfoBanner } from './infobanner';

interface EventCardBadge {
  label: string;
  variant: StatusBadgeVariant;
  icon?: ReactNode;
}

interface EventCardInfo {
  id: string;
  icon: ReactNode;
  message: ReactNode;
}

interface EventCardProps {
  image: string;
  imageAlt?: string;

  day: string | number;
  month: string;

  showDateBadge?: boolean;
  showButton?: boolean;

  imageStatus?: EventCardBadge;

  status?: EventCardBadge;
  format?: EventCardBadge;

  title: string;
  information: EventCardInfo[];

  buttonLabel?: string;
  buttonTo?: string;
  buttonVariant?: AppButtonVariant;
  onButtonClick?: () => void;

  className?: string;
  imageClassName?: string;
  contentClassName?: string;
}

export function EventCard({
  image,
  imageAlt = '',
  day,
  month,
  showDateBadge = true,
  showButton = true,
  imageStatus,
  status,
  format,
  title,
  information,
  buttonLabel = "Voir l'événement",
  buttonTo,
  buttonVariant = 'maroon',
  onButtonClick,
  className,
  imageClassName,
  contentClassName,
}: EventCardProps) {
  return (
    <article
      className={cn(
        'flex h-full min-w-0 flex-col overflow-hidden',
        'rounded-2xl border border-[#DCE2EA]',
        'bg-white shadow-sm transition-shadow duration-200',
        'hover:shadow-md',
        'dark:border-gray-700 dark:bg-gray-900',
        className,
      )}
    >
      {/* IMAGE */}
      <div
        className={cn(
          'relative h-[190px] shrink-0 overflow-hidden',
          'bg-[#E8EDF5] sm:h-[220px]',
          'dark:bg-gray-800',
          imageClassName,
        )}
      >
        <img
          src={image}
          alt={imageAlt}
          className="size-full object-cover"
        />

        {/* DATE BADGE + STATUS */}
        {(showDateBadge || imageStatus) && (
          <div className="absolute left-4 top-4 flex flex-col items-center overflow-hidden rounded-xl shadow-md">
            {showDateBadge && (
              <DateBadge
                day={day}
                month={month}
                variant="light"
                size="md"
                className="rounded-none"
              />
            )}

            {imageStatus && (
              <StatusBadge
                variant={imageStatus.variant}
                size="sm"
                className="w-full justify-center rounded-none px-2"
              >
                {imageStatus.label}
              </StatusBadge>
            )}
          </div>
        )}
      </div>

      {/* CARD CONTENT */}
      <div
        className={cn(
          'flex flex-1 flex-col p-5 sm:p-6',
          contentClassName,
        )}
      >
        {/* BADGES */}
        {(status || format) && (
          <div className="mb-3 flex flex-wrap items-center gap-2">
            {status && (
              <StatusBadge
                variant={status.variant}
                size="sm"
                icon={status.icon}
              >
                {status.label}
              </StatusBadge>
            )}

            {format && (
              <StatusBadge
                variant={format.variant}
                size="sm"
                icon={format.icon}
              >
                {format.label}
              </StatusBadge>
            )}
          </div>
        )}

        {/* TITLE */}
        <h3 className="mb-4 text-xl font-bold leading-snug text-[#171F45] dark:text-white sm:text-2xl">
          {title}
        </h3>

        {/* INFORMATION */}
        <div className="space-y-2.5">
          {information.map((item) => (
            <InfoBanner
              key={item.id}
              icon={item.icon}
              message={item.message}
              className="gap-3 text-base sm:text-lg"
              iconClassName="text-[#667085] dark:text-gray-400"
              textClassName="text-[#52617D] dark:text-gray-300"
            />
          ))}
        </div>

        {/* BUTTON */}
        {showButton && (
          <div className="mt-auto pt-5">
            <AppButton
              to={buttonTo}
              onClick={onButtonClick}
              variant={buttonVariant}
              size="md"
              fullWidth
              icon={<ArrowRight size={20} />}
              iconPosition="right"
              className="min-h-[58px] whitespace-normal rounded-lg text-base sm:text-lg"
            >
              {buttonLabel}
            </AppButton>
          </div>
        )}
      </div>
    </article>
  );
}
