import { cn } from '@/lib/utils';

import { Container } from '../../../components/common/container';
import { PageHeader } from '../../../components/common/pageheader';
import { AppButton } from '../../../components/common/appbutton';
import { EventCard } from '../../../components/common/event-card';

import type { RecentEventsSectionData } from '../types/accueil.types';

interface RecentEventsSectionProps {
  data: RecentEventsSectionData;
  className?: string;
  cardClassName?: string;
}

export function RecentEventsSection({
  data,
  className,
  cardClassName,
}: RecentEventsSectionProps) {
  return (
    <section
      className={cn(
        'w-full py-10 sm:py-12 lg:py-16',
        className,
      )}
    >
      <Container width="fluid">
        {/* HEADER */}
        <PageHeader
          title={data.title}
          description={data.description}
          actions={
            <AppButton
              to={data.buttonTo}
              label={data.buttonLabel}
              variant="outline"
              size="lg"
            />
          }
        />

        {/* EVENTS */}
        <div className="grid grid-cols-1 items-stretch gap-5 md:grid-cols-2 xl:grid-cols-3">
          {data.events.map((event) => (
            <EventCard
              key={event.id}
              image={event.image}
              imageAlt={event.imageAlt}
              status={event.status}
              format={event.format}
              title={event.title}
              information={event.information}
              description={event.description}
              buttonLabel={event.buttonLabel}
              buttonTo={event.buttonTo}
              buttonVariant={event.buttonVariant}
              className={cn(
                'h-full min-w-0',
                cardClassName,
              )}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}