
import { CalendarDays, Heart, Info } from 'lucide-react';

import type { FavoriteEventsProps } from '../types/favorite-event.types';
import { WhiteCard } from '../../../components/common/whitecard';
import { HistoryItem } from '../../../components/common/historysection';
import { StatusBadge } from '../../../components/common/statusbadge';
import { AppButton } from '../../../components/common/appbutton';

export function FavoriteEvents({
  events,
  onRemove,
}: FavoriteEventsProps) {
  return (
    <WhiteCard
      title="Favoris"
      icon={<Heart size={21} strokeWidth={1.8} />}
      padding="sm"
      headerClassName="!pb-2"
      contentClassName="!pt-0 divide-y divide-[#E1E6F0] dark:divide-gray-700"
    >
      {events.length > 0 ? (
        events.map((event) => (
          <HistoryItem
            key={event.id}
            title={event.title}
            description={
              <>
                {event.category} · {event.date} · {event.mode}
              </>
            }
            avatar={
              <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-[#FCEAEA] text-[#781D1D] dark:bg-red-900/30 dark:text-red-300">
                <CalendarDays size={20} strokeWidth={1.8} />
              </div>
            }
            action={
              <div className="flex shrink-0 items-center gap-1.5">
                <StatusBadge
                  variant={event.statusVariant}
                  size="sm"
                  icon={<Info size={13} />}
                >
                  {event.status}
                </StatusBadge>

                <AppButton
                  variant="outline"
                  size="md"
                  icon={<Heart size={17} />}
                  onClick={() => onRemove?.(event)}
                  aria-label={`Retirer ${event.title} des favoris`}
                />
              </div>
            }
            className="flex-wrap gap-2 py-2.5 sm:flex-nowrap"
          />
        ))
      ) : (
        <p className="py-3 text-center text-sm font-medium text-[#64748B] dark:text-gray-400">
          Aucun événement dans vos favoris.
        </p>
      )}
    </WhiteCard>
  );
}
