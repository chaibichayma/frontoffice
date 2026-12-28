import { useState, type ReactNode } from 'react';
import {
  Clock3,
  MapPin,
  ChevronUp,
  ChevronDown,
} from 'lucide-react';

import { cn } from '@/lib/utils';
import { DateBadge } from './datebadge';

interface EventAccordionProps {
  day: string | number;
  month: string;
  title: string;
  time?: string;
  location?: string;
  children: ReactNode;
  defaultOpen?: boolean;
  className?: string;
}

export function EventAccordion({
  day,
  month,
  title,
  time,
  location,
  children,
  defaultOpen = false,
  className,
}: EventAccordionProps) {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <section
      className={cn(
        'w-full min-w-0 overflow-hidden rounded-2xl',
        'border border-[#E1E6F0] bg-white',
        'dark:border-gray-700 dark:bg-[#1F2937]',
        className,
      )}
    >
      {/* EN-TÊTE */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        className={cn(
          'flex w-full min-w-0 items-start gap-3 sm:gap-5',
          'p-4 text-left transition-colors sm:p-5',
          'hover:bg-gray-50 dark:hover:bg-gray-800/60',
        )}
      >
        {/* DATE */}
        <DateBadge
          day={day}
          month={month}
          variant="light"
          size="sm"
          className="!bg-[#F8EEEE] !text-[#781D1D] dark:!bg-red-950/40 dark:!text-red-300"
        />

        {/* INFORMATIONS */}
        <div className="min-w-0 flex-1">
          <h3 className="break-words text-lg font-bold leading-snug text-[#202943] dark:text-white sm:text-xl">
            {title}
          </h3>

          <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm font-medium text-[#64748B] dark:text-gray-400 sm:text-lg">
            {time && (
              <span className="inline-flex items-center gap-2">
                <Clock3 size={18} className="shrink-0" />
                {time}
              </span>
            )}

            {location && (
              <span className="inline-flex items-center gap-2">
                <MapPin size={18} className="shrink-0" />
                {location}
              </span>
            )}
          </div>
        </div>

        {/* FLÈCHE */}
        <span className="mt-2 shrink-0 text-[#64748B] dark:text-gray-400">
          {isOpen ? (
            <ChevronUp size={22} />
          ) : (
            <ChevronDown size={22} />
          )}
        </span>
      </button>

      {/* CONTENU */}
      {isOpen && (
        <div className="ml-4 mr-4 border-t border-[#E1E6F0] dark:border-gray-700 sm:ml-[105px] sm:mr-6">
          {children}
        </div>
      )}
    </section>
  );
}