import { useState } from 'react';
import { Plus } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

import { ParticipantCard } from '../../../components/common/participant-card';
import { AppButton } from '../../../components/common/appbutton';
import { StructureResultSectionProps } from '../types/structures.types';


export function StructureResultSection({
  data,
  totalStructures,
}: StructureResultSectionProps) {
  const [visibleCount, setVisibleCount] = useState(6);
  const navigate = useNavigate();

  const visibleStructures = data.slice(0, visibleCount);

  return (
    <section className="w-full min-w-0">
      {/* STRUCTURES GRID */}
      <div className="grid min-w-0 grid-cols-1 items-stretch gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {visibleStructures.map((structure) => (
          <ParticipantCard
            key={structure.id}
            id={structure.id}
            name={structure.name}
            position={structure.type}
            description={structure.description}
            country={structure.country}
            countryFlag={structure.countryFlag}
            sector={structure.sectors[0] ?? ''}
            sectors={structure.sectors}
            initials={structure.initials}
            avatar={structure.avatar}
            verified={structure.verified}
            displayMode="event"
            viewLabel="Voir la fiche"
            onView={() => navigate(structure.to)}
            className="h-full"
          />
        ))}
      </div>

      {/* SHOW MORE */}
      <div className="mt-8 flex flex-col items-center gap-4">
        <p className="text-base font-semibold text-[#64748B] dark:text-gray-400">
          <span className="text-[#171F45] dark:text-white">
            {visibleStructures.length}
          </span>{' '}
          sur{' '}
          {totalStructures.toLocaleString('fr-FR')}
        </p>

        {visibleCount < data.length && (
          <AppButton
            variant="outline"
            size="lg"
            icon={<Plus size={20} />}
            onClick={() =>
              setVisibleCount((previous) =>
                Math.min(previous + 6, data.length),
              )
            }
          >
            Afficher plus
          </AppButton>
        )}
      </div>
    </section>
  );
}