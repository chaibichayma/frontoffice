
import {
  Ticket,
  Search,
  CalendarDays,
} from 'lucide-react';

import { ColorCard } from '../../../components/common/color-card';
import { networkingEventStepsData } from '../data/networking-events.data';

const stepIcons = {
  ticket: Ticket,
  search: Search,
  calendar: CalendarDays,
};

export function NetworkingEventSteps() {
  return (
    <section className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
      {networkingEventStepsData.map((step) => {
        const Icon = stepIcons[step.icon];

        return (
          <ColorCard
            key={step.id}
            icon={<Icon size={22} strokeWidth={2.2} />}
            title={step.title}
            description={step.description}
            className="
              h-full rounded-2xl border-[#E9D5D5]
              bg-[#F9ECEC] p-5 shadow-none
              sm:p-5
            "
            iconContainerClassName="
              size-[54px] rounded-xl
              bg-[#781D1D] text-white
              dark:bg-[#781D1D]
            "
            iconClassName="text-white"
            titleClassName="
              text-lg font-bold text-[#25304A]
              sm:text-xl
            "
            descriptionClassName="
              mt-1 text-base font-medium leading-relaxed
              text-[#475467] sm:text-lg
            "
          />
        );
      })}
    </section>
  );
}
