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
          className="mb-8 sm:mb-10"
          titleClassName="text-3xl font-extrabold leading-tight text-[#171F45] dark:text-white sm:text-4xl lg:text-5xl"
          descriptionClassName="mt-3 text-lg font-medium text-[#52617D] dark:text-gray-300 sm:text-xl"
          actions={
            <AppButton
              to={data.buttonTo}
              variant="outline"
              size="lg"
              className={cn(
                'min-h-[52px] whitespace-nowrap',
                'border-[#CBD3E0] text-[#52617D]',
                'hover:bg-white hover:text-[#293B70]',
                'dark:border-gray-600 dark:text-gray-200',
                'dark:hover:bg-gray-800',
              )}
            >
              {data.buttonLabel}
            </AppButton>
          }
        />

        {/* EVENTS */}
        <div className="grid grid-cols-1 items-stretch gap-5 md:grid-cols-2 xl:grid-cols-3">
          {data.events.map((event) => (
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