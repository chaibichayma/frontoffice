
import { CalendarDays, MapPin } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

import { eventHistoryData } from '../data/event-history.data';
import type { EventHistory } from '../types/event-history.types';

import { WhiteCard } from '../../../../components/common/whitecard';
import {
  HistoryItem,
  HistorySection,
} from '../../../../components/common/historysection';

interface EventHistorySectionProps {
  events?: EventHistory[];
}

// CARTE D'UN ÉVÉNEMENT
function EventHistoryCard({ event }: { event: EventHistory }) {
  const navigate = useNavigate();

  return (
    <WhiteCard
      padding="none"
      showHeader={false}
      className="overflow-hidden"
      contentClassName="!p-0"
    >
      {/* IMAGE */}
      <div className="relative aspect-[2/1] w-full overflow-hidden bg-gradient-to-br from-[#303B70] via-[#596582] to-[#171F45]">

        {event.imageUrl ? (
          <img
            src={event.imageUrl}
            alt={event.title}
            className="absolute inset-0 h-full w-full object-cover"
          />
        ) : (
          <>
            {/* LUMIÈRE DU CIEL */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_35%,rgba(255,255,255,0.28),transparent_35%)]" />

            {/* SOLEIL */}
            <div className="absolute right-[25%] top-[25%] size-20 rounded-full bg-[#F5F0F0] shadow-[0_0_0_20px_rgba(255,255,255,0.12)] sm:size-24" />

            {/* HORIZON */}
            <div className="absolute -bottom-[8%] -left-[10%] h-[42%] w-[120%] rounded-[50%] bg-[#8490A7]/70" />

            {/* MER */}
            <div className="absolute -bottom-[25%] -left-[10%] h-[40%] w-[120%] rotate-[-3deg] rounded-[50%] border-t-[3px] border-white/10 bg-[#27366C]/90" />

            {/* VAGUES */}
            <div className="absolute bottom-[5%] left-[3%] h-[18%] w-[95%] rotate-[-2deg] rounded-[50%] border-t-[3px] border-white/10" />

            <div className="absolute bottom-[-2%] left-[7%] h-[18%] w-[90%] rotate-[-2deg] rounded-[50%] border-t-[3px] border-white/10" />

            <div className="absolute bottom-[-9%] left-[11%] h-[18%] w-[85%] rotate-[-2deg] rounded-[50%] border-t-[3px] border-white/10" />

            <div className="absolute bottom-[-16%] left-[15%] h-[18%] w-[80%] rotate-[-2deg] rounded-[50%] border-t-[3px] border-white/10" />
          </>
        )}
      </div>

      {/* INFORMATIONS */}
      <HistoryItem
        title={event.title}
        description={
          <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-5 sm:gap-y-2">

            {/* DATE */}
            <span className="inline-flex items-center gap-2">
              <CalendarDays size={18} className="shrink-0" />
              {event.date}
            </span>

            {/* LIEU */}
            <span className="inline-flex items-center gap-2">
              <MapPin size={18} className="shrink-0" />
              {event.location}
            </span>

          </div>
        }
        onClick={() => navigate(`/events/${event.id}`)}
        className="!min-h-[130px] !items-start !px-5 !py-6 sm:!px-7 sm:!py-7"
        contentClassName="!space-y-1"
      />
    </WhiteCard>
  );
}

// SECTION HISTORIQUE
export function EventHistorySection({
  events = eventHistoryData,
}: EventHistorySectionProps) {
  return (
    <HistorySection>
      {events.length === 0 ? (
        <WhiteCard padding="lg">
          <p className="text-base font-medium text-[#64748B] dark:text-gray-400">
            Aucun événement dans votre historique pour le moment.
          </p>
        </WhiteCard>
      ) : (
        events.map((event) => (
          <EventHistoryCard
            key={event.id}
            event={event}
          />
        ))
      )}
    </HistorySection>
  );
}