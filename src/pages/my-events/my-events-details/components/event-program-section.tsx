import { CalendarDays, Clock3 } from 'lucide-react';
import { EventProgramDay } from '../types/event-detail.types';
import { eventProgramData } from '../data/event-detail.data';
import { WhiteCard } from '../../../../components/common/whitecard';
import { HistorySection } from '../../../../components/common/historysection';
import { EventAccordion } from '../../../../components/common/event-accordion';


interface EventProgramSectionProps {
  days?: EventProgramDay[];
}

export function EventProgramSection({
  days = eventProgramData,
}: EventProgramSectionProps) {
  return (
    <WhiteCard
      padding="lg"
      showHeader={false}
      className="w-full"
      contentClassName="!space-y-5"
    >
      <HistorySection
        title={
          <span className="inline-flex items-center gap-3">
            <CalendarDays
              size={25}
              className="shrink-0 text-[#356A9A] dark:text-blue-400"
            />
            Programme
          </span>
        }
        divider={false}
        gap="lg"
        className="!rounded-none !bg-transparent"
        headerClassName="!pb-2"
        contentClassName="!gap-3"
      >
        {days.length === 0 ? (
          <p className="py-3 text-base font-medium text-[#64748B] dark:text-gray-400">
            Le programme de cet événement n'est pas encore disponible.
          </p>
        ) : (
          days.map((day) => (
            <EventAccordion
              key={day.id}
              day={day.day}
              month={day.month}
              title={day.title}
              time={day.time}
              location={day.location}
              defaultOpen={day.defaultOpen}
            >
              {day.activities.map((activity) => (
                <div
                  key={activity.id}
                  className="grid grid-cols-1 gap-2 border-b border-[#E1E6F0] py-4 last:border-b-0 dark:border-gray-700 sm:grid-cols-[185px_minmax(0,1fr)] sm:items-center sm:gap-5"
                >
                  {/* HORAIRE */}
                  <div className="flex items-center gap-2 text-base font-bold text-[#202943] dark:text-white sm:text-lg">
                    <Clock3
                      size={18}
                      className="shrink-0 text-[#64748B] dark:text-gray-400"
                    />
                    {activity.time}
                  </div>

                  {/* ACTIVITÉ */}
                  <div className="min-w-0">
                    <h4 className="break-words text-base font-bold text-[#202943] dark:text-white sm:text-lg">
                      {activity.title}
                    </h4>

                    <p className="mt-1 break-words text-base font-medium text-[#64748B] dark:text-gray-400 sm:text-lg">
                      {activity.location}
                    </p>
                  </div>
                </div>
              ))}
            </EventAccordion>
          ))
        )}
      </HistorySection>
    </WhiteCard>
  );
}