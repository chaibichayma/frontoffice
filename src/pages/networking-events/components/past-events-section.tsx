import { Clock3 } from 'lucide-react';
import { SectionTitle } from '../../../components/common/sectiontitle';
import { pastEventsData } from '../data/upcoming-events.data';
import { EventCard } from '../../../components/common/event-card';


export function PastEventsSection() {
  const data = pastEventsData;

  return (
    <section className="w-full">
      {/* HEADER */}
      <div className="mb-6 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <SectionTitle
          icon={<Clock3 size={26} />}
          title={data.title}
        />

        <p className="text-base font-medium text-[#64748B] dark:text-gray-400 sm:text-lg">
          {data.description}
        </p>
      </div>

      {/* EVENTS */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
        {data.events.map((event) => (
          <EventCard
            key={event.id}
            image={event.image}
            imageAlt={event.imageAlt}
            day={event.day}
            month={event.month}
            imageStatus={event.imageStatus}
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
    </section>
  );
}