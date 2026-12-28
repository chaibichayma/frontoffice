
import { useNavigate } from 'react-router-dom';

import { PageHeader } from '../../../components/common/pageheader';
import { AppButton } from '../../../components/common/appbutton';
import { ParticipantCard } from '../../../components/common/participant-card';
import { Container } from '../../../components/common/container';
import { cn } from '@/lib/utils';
import { RecentExpertsData } from '../types/accueil.types';


interface RecentExpertsSectionProps {
  data: RecentExpertsData;
  className?: string;
}

export function RecentExpertsSection({
  data,
  className,
}: RecentExpertsSectionProps) {
  const navigate = useNavigate();

  return (
    <section
      className={cn(
        'w-full bg-[#F1F4FA] py-12 sm:py-16',
        'dark:bg-gray-950',
        className,
      )}
    >
      <Container width="fluid">
        {/* HEADER */}
        <PageHeader
          title={data.title}
          description={data.description}
          className="mb-8"
          actions={
            <AppButton
              to={data.buttonTo}
              variant="outline"
              size="lg"
              className="!min-h-[52px]"
            >
              {data.buttonLabel}
            </AppButton>
          }
        />

        {/* EXPERTS */}
        <div className="grid grid-cols-1 items-stretch gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {data.experts.map((expert) => (
            <ParticipantCard
              key={expert.id}
              id={expert.id}
              name={expert.name}
              position={expert.position}
              country={expert.country}
              countryFlag={expert.countryFlag}
              sector={expert.sector}
              sectors={expert.sectors}
              avatar={expert.avatar}
              initials={expert.initials}
              verified={expert.verified}
              displayMode="event"
              viewLabel="Voir la fiche"
              onView={() => navigate(expert.to)}
              className="h-full"
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
