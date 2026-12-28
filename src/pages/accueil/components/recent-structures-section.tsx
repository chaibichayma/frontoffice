
import { useNavigate } from 'react-router-dom';
import { cn } from '@/lib/utils';
import { PageHeader } from '../../../components/common/pageheader';
import { AppButton } from '../../../components/common/appbutton';
import { ParticipantCard } from '../../../components/common/participant-card';
import { Container } from '../../../components/common/container';

import type { RecentStructuresData } from '../types/accueil.types';

interface RecentStructuresSectionProps {
  data: RecentStructuresData;
  className?: string;
}

export function RecentStructuresSection({
  data,
  className,
}: RecentStructuresSectionProps) {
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

        {/* STRUCTURES */}
        <div className="grid grid-cols-1 items-stretch gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {data.structures.map((structure) => (
            <ParticipantCard
              key={structure.id}
              id={structure.id}
              name={structure.name}
              position={structure.position}
              country={structure.country}
              countryFlag={structure.countryFlag}
              sector={structure.sector}
              sectors={structure.sectors}
              avatar={structure.avatar}
              initials={structure.initials}
              verified={structure.verified}
              displayMode="event"
              viewLabel="Voir la fiche"
              onView={() => navigate(structure.to)}
              className="h-full"
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
