import { Eye, UserRound } from 'lucide-react';

import { WhiteCard } from '@/components/common/whitecard';
import {
  HistorySection,
  HistoryItem,
} from '@/components/common/historysection';

import { structureVisits } from '../data/structure-visits.data';

import type {
  StructureVisit,
  StructureVisitsSectionProps,
} from '../types/structure-visits.types';

function VisitAvatar({ visit }: { visit: StructureVisit }) {
  return (
    <div
      className="flex size-11 sm:size-12 shrink-0 items-center justify-center rounded-full"
      style={{ backgroundColor: visit.avatarBackground }}
    >
      <UserRound
        size={25}
        strokeWidth={1.8}
        style={{ color: visit.avatarColor }}
      />
    </div>
  );
}

export function StructureVisitsSection({
  visits = structureVisits,
  totalVisits = 38,
  unconnectedVisitors = 26,
}: StructureVisitsSectionProps) {
  return (
    <WhiteCard
      title={
        <span className="inline-flex items-center gap-3">
          <Eye
            size={25}
            className="shrink-0 text-[#293B70] dark:text-white"
          />
          Ils ont consulté la fiche de la structure
        </span>
      }
      description={`${totalVisits} visites cette semaine, dont ${unconnectedVisitors} de visiteurs non connectés, seulement comptés. Les membres en navigation discrète apparaissent sans leur nom.`}
      padding="lg"
      headerClassName="!pb-4"
      contentClassName="!pt-0"
    >
      <HistorySection
        title=""
        gap="none"
        divider
        headerClassName="!hidden"
      >
        {visits.length === 0 ? (
          <p className="py-5 text-base sm:text-lg font-semibold text-[#64748B] dark:text-gray-400">
            Aucune visite enregistrée pour le moment.
          </p>
        ) : (
          visits.map((visit) => (
            <HistoryItem
              key={visit.id}
              avatar={<VisitAvatar visit={visit} />}
              title={visit.name}
              description={visit.description}
              trailing={
                <span className="text-sm sm:text-base font-medium whitespace-nowrap text-[#64748B] dark:text-gray-400">
                  {visit.time}
                </span>
              }
              className="py-4"
              contentClassName="min-w-0"
            />
          ))
        )}
      </HistorySection>
    </WhiteCard>
  );
}