

import { EventCard } from '../../../components/common/event-card';
import { upcomingEventsData } from '../data/upcoming-events.data';

interface UpcomingEventsSectionProps {
  sortBy?: 'date-asc' | 'date-desc' | 'name-asc' | 'name-desc';
}

export function UpcomingEventsSection({
  sortBy = 'date-asc',
}: UpcomingEventsSectionProps) {
  const sortedEvents = [...upcomingEventsData.events].sort((a, b) => {
    switch (sortBy) {
      case 'name-asc':
        return a.title.localeCompare(b.title);

      case 'name-desc':
        return b.title.localeCompare(a.title);

      case 'date-desc':
        return b.id.localeCompare(a.id);

      case 'date-asc':
      default:
        return a.id.localeCompare(b.id);
    }
  });

  return (
    <section className="w-full">

      {/* SECTION TITLE */}
      <div className="mb-5">
        <h2 className="text-2xl font-bold text-[#171F45] dark:text-white sm:text-3xl">
          {upcomingEventsData.title}
        </h2>
      </div>

      {/* EVENTS GRID */}
      <div className="grid grid-cols-1 items-stretch gap-5 lg:grid-cols-2">
        {sortedEvents.map((event) => (
          <EventCard
            key={event.id}
            image={event.image}
            imageAlt={event.imageAlt}
            day={event.day}
            month={event.month}
            status={event.status}
            format={event.format}
            title={event.title}
            information={event.information}
            buttonLabel={event.buttonLabel}
            buttonTo={event.buttonTo}
            buttonVariant={event.buttonVariant}
          />
        ))}
      </div>

      {/* EMPTY STATE */}
      {sortedEvents.length === 0 && (
        <div className="rounded-xl border border-dashed border-[#C8CED9] bg-white p-8 text-center dark:border-gray-700 dark:bg-gray-900">
          <p className="text-lg font-semibold text-[#64748B] dark:text-gray-400">
            Aucun événement disponible pour le moment.
          </p>
        </div>
      )}

    </section>
  );
}