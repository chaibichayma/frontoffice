import { CalendarDays } from 'lucide-react';

import { cn } from '@/lib/utils';

import { Container } from '../../../components/common/container';
import { PageHeader } from '../../../components/common/pageheader';
import { AppButton } from '../../../components/common/appbutton';
import { EventCard } from '../../../components/common/event-card';
import { LatestNewsSectionData } from '../types/accueil.types';


interface LatestNewsSectionProps {
  data: LatestNewsSectionData;
  className?: string;
  cardClassName?: string;
}

export function LatestNewsSection({
  data,
  className,
  cardClassName,
}: LatestNewsSectionProps) {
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

        {/* NEWS */}
        <div className="grid grid-cols-1 items-stretch gap-5 md:grid-cols-2 xl:grid-cols-3">
          {data.news.map((item) => (
            <EventCard
              key={item.id}
              image={item.image}
              imageAlt={item.imageAlt}
              showButton={false}
              information={[
                {
                  id: 'date',
                  icon: <CalendarDays size={18} />,
                  message: item.dateLabel,
                },
              ]}
              title={item.title}
              description={item.description}
              
              buttonTo={item.to}
              className={cn(
                'h-full min-w-0',
                cardClassName,
              )}
              contentClassName="gap-0"
            />
          ))}
        </div>
      </Container>
    </section>
  );
}