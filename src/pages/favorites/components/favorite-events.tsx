import { CalendarDays, Heart, Info } from 'lucide-react';



import type { FavoriteEventsProps } from '../types/favorite-event.types';
import { WhiteCard } from '../../../components/common/whitecard';
import { HistoryItem, HistorySection } from '../../../components/common/historysection';
import { StatusBadge } from '../../../components/common/statusbadge';
import { AppButton } from '../../../components/common/appbutton';

export function FavoriteEvents({
  events,
  onRemove,
}: FavoriteEventsProps) {
  return (
    <WhiteCard showHeader={false} padding="lg">
      <HistorySection
        title="Favoris"
        divider
        gap="none"
      >
        {events.map((event) => (
          <HistoryItem
            key={event.id}
            title={event.title}
            description={
              <>
                {event.category} · {event.date} · {event.mode}
              </>
            }
            avatar={
              <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-[#FCEAEA] text-[#781D1D] dark:bg-red-900/30 dark:text-red-300">
                <CalendarDays size={23} strokeWidth={1.8} />
              </div>
            }
            action={
              <div className="flex shrink-0 items-center gap-2">
                <StatusBadge
                  variant={event.statusVariant}
                  size="md"
                  icon={<Info size={16} />}
                  className="whitespace-nowrap"
                >
                  {event.status}
                </StatusBadge>

                <AppButton
                  variant="outline"
                  size="md"
                  icon={<Heart size={21} />}
                  onClick={() => onRemove?.(event)}
                  className="!px-3"
                  aria-label={`Retirer ${event.title} des favoris`}
                />
              </div>
            }
            className="flex-wrap sm:flex-nowrap"
          />
        ))}
      </HistorySection>

      {events.length === 0 && (
        <p className="py-6 text-center text-lg font-semibold text-[#64748B]">
          Aucun événement dans vos favoris.
        </p>
      )}
    </WhiteCard>
  );
}