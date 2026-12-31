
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
          />
        );
      })}
    </section>
  );
}
