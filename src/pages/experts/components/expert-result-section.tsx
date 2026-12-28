import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { LockKeyhole, Plus } from 'lucide-react';

import { ParticipantCard } from '../../../components/common/participant-card';
import { AppButton } from '../../../components/common/appbutton';

import type { ExpertResultSectionData } from '../types/expert-results.types';
import { ColoredBanner } from '../../../components/common/colored-banner';

interface ExpertResultSectionProps {
  data: ExpertResultSectionData;
  totalExperts: number;
  className?: string;
}

export function ExpertResultSection({
  data,
  totalExperts,
  className,
}: ExpertResultSectionProps) {
  const navigate = useNavigate();

  const [visibleCount, setVisibleCount] = useState(
    data.initialVisibleCount,
  );

  const visibleExperts = data.experts.slice(0, visibleCount);

  const handleLoadMore = () => {
    setVisibleCount((previous) =>
      Math.min(previous + data.loadMoreCount, data.experts.length),
    );
  };

  return (
    <section className={className}>
      {/* MEMBERSHIP BANNER */}
      <ColoredBanner
        icon={<LockKeyhole size={26} strokeWidth={2} />}
        title={data.banner.title}
        description={data.banner.description}
        buttonLabel={data.banner.buttonLabel}
        buttonTo={data.banner.buttonTo}
        variant="info"
        className="mb-6 sm:mb-7"
      />

      {/* EXPERTS GRID */}
      <div className="grid min-w-0 grid-cols-1 items-stretch gap-4 sm:grid-cols-2 xl:grid-cols-3 sm:gap-5">
        {visibleExperts.map((expert) => (
          <ParticipantCard
            key={expert.id}
            id={expert.id}
            name={expert.name}
            position={expert.position}
            country={expert.country}
            countryFlag={expert.countryFlag}
            sector={expert.sectors[0] ?? ''}
            sectors={expert.sectors}
            description={expert.description}
            avatar={expert.avatar}
            initials={expert.initials}
            verified={expert.verified}
            displayMode="expert"
            viewLabel="Voir la fiche"
            onView={() => navigate(expert.to)}
            className="h-full"
          />
        ))}
      </div>

      {/* RESULTS COUNT + LOAD MORE */}
      <div className="mt-8 flex flex-col items-center gap-4 sm:mt-10">
        <p className="text-base font-semibold text-[#64748B] dark:text-gray-400 sm:text-lg">
          <span className="text-[#52617D] dark:text-white">
            {visibleExperts.length}
          </span>{' '}
          sur{' '}
          {totalExperts.toLocaleString('fr-FR')}
        </p>

        {visibleCount < data.experts.length && (
          <AppButton
            variant="outline"
            size="lg"
            icon={<Plus size={20} />}
            onClick={handleLoadMore}
            className="min-w-[200px]"
          >
            Afficher plus
          </AppButton>
        )}
      </div>
    </section>
  );
}