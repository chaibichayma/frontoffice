import { useMemo, useState } from 'react';
import {
  Building2,
  Citrus,
  Waves,
  Compass,
  Landmark,
  BadgeCheck,
  MessageSquare,
  ChevronRight,
  CalendarDays,
} from 'lucide-react';

import type {
  RepresentedStructuresData,
  RepresentedStructure,
  StructureRepresentative,
} from '../types/represented-structures.types';

import { representedStructuresData } from '../data/represented-structures.data';

import { WhiteCard } from '../../../../components/common/whitecard';
import { AppSearch } from '../../../../components/common/appsearch';
import { AppButton } from '../../../../components/common/appbutton';
import { InfoBanner } from '../../../../components/common/infobanner';
import { PersonAppointmentRow } from '../../../../components/common/person-appointment-row';
import { HistorySection } from '../../../../components/common/historysection';

interface RepresentedStructuresSectionProps {
  data?: RepresentedStructuresData;
  onMessageStructure?: (structure: RepresentedStructure) => void;
  onViewStructure?: (structure: RepresentedStructure) => void;
  onAppointment?: (
    structure: RepresentedStructure,
    representative: StructureRepresentative,
  ) => void;
}

const structureIcons = {
  citrus: Citrus,
  waves: Waves,
  compass: Compass,
  building: Landmark,
};

export function RepresentedStructuresSection({
  data = representedStructuresData,
  onMessageStructure,
  onViewStructure,
  onAppointment,
}: RepresentedStructuresSectionProps) {
  const [search, setSearch] = useState('');

  const filteredStructures = useMemo(() => {
    const searchValue = search.toLowerCase().trim();

    if (!searchValue) return data.structures;

    return data.structures.filter((structure) => {
      return (
        structure.name.toLowerCase().includes(searchValue) ||
        structure.country.toLowerCase().includes(searchValue) ||
        structure.sector.toLowerCase().includes(searchValue) ||
        structure.representatives.some(
          (representative) =>
            representative.name.toLowerCase().includes(searchValue) ||
            representative.position.toLowerCase().includes(searchValue),
        )
      );
    });
  }, [data.structures, search]);

  return (
    <WhiteCard
      padding="md"
      className="border-[#E1E6F0] dark:border-gray-700"
      contentClassName="!pt-0"
      title={
        <div className="flex items-center gap-3">
          <Building2
            size={25}
            className="shrink-0 text-[#29346F] dark:text-blue-400"
          />
          <span>{data.title}</span>
        </div>
      }
    >
      {/* SEARCH AND COUNT */}
      <div className="mb-5 space-y-3">
        <p className="text-base sm:text-lg font-medium text-[#64748B] dark:text-gray-400">
          <strong className="font-bold text-[#171F45] dark:text-white">
            {data.totalCount}
          </strong>{' '}
          structures ·{' '}
          <strong className="font-bold text-[#171F45] dark:text-white">
            {filteredStructures.length}
          </strong>{' '}
          affichées
        </p>

        <AppSearch
          value={search}
          onChange={setSearch}
          placeholder="Nom de la structure"
          className="!min-h-[52px] sm:!min-h-[60px]"
        />
      </div>

      {/* STRUCTURES */}
      {filteredStructures.length > 0 ? (
        <div className="space-y-5">
          {filteredStructures.map((structure) => {
            const StructureIcon = structureIcons[structure.icon];

            return (
              <HistorySection
                key={structure.id}
                title={
                  <div className="flex min-w-0 flex-wrap items-center justify-between gap-3">
                    <div className="flex min-w-0 items-center gap-3">
                      <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-[#356A9A] text-white dark:bg-blue-700">
                        <StructureIcon size={26} />
                      </div>

                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="break-words text-lg sm:text-xl font-bold text-[#171F45] dark:text-white">
                            {structure.name}
                          </h3>

                          {structure.verified && (
                            <BadgeCheck
                              size={22}
                              className="shrink-0 fill-[#15936D] text-white"
                            />
                          )}
                        </div>

                        <p className="text-base sm:text-lg font-medium text-[#64748B] dark:text-gray-400">
                          {structure.countryFlag} {structure.country} ·{' '}
                          {structure.sector}
                        </p>
                      </div>
                    </div>

                    <p className="shrink-0 text-base sm:text-lg text-[#64748B] dark:text-gray-400">
                      <strong className="text-[#171F45] dark:text-white">
                        {structure.representatives.length}
                      </strong>{' '}
                      {structure.representatives.length > 1
                        ? 'représentants'
                        : 'représentant'}
                    </p>
                  </div>
                }
                divider
                gap="md"
              >
                {/* REPRESENTATIVES */}
                <div className="space-y-2 rounded-xl bg-[#F7F9FC] p-2 dark:bg-gray-800/70">
                  {structure.representatives.map((representative) => (
                    <PersonAppointmentRow
                      key={representative.id}
                      name={representative.name}
                      description={representative.position}
                      actionLabel=""
                      className="!border-0 !bg-transparent !px-2 !py-2"
                      action={
                        <AppButton
                          variant={
                            representative.appointmentLabel
                              ? 'outline'
                              : 'secondary'
                          }
                          size="md"
                          icon={
                            <CalendarDays size={18} />
                          }
                          onClick={() =>
                            onAppointment?.(structure, representative)
                          }
                          className="!min-h-12 !px-3 !text-sm sm:!text-base"
                        >
                          {representative.appointmentLabel ?? 'Rendez-vous'}
                        </AppButton>
                      }
                    />
                  ))}
                </div>

                {/* STRUCTURE ACTIONS */}
                <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-2">
                  <AppButton
                    variant="link"
                    size="md"
                    icon={<MessageSquare size={19} />}
                    onClick={() => onMessageStructure?.(structure)}
                    className="!px-1 !text-base sm:!text-lg !text-[#356A9A] dark:!text-blue-400"
                  >
                    Écrire à la structure
                  </AppButton>

                  <AppButton
                    variant="link"
                    size="md"
                    icon={<ChevronRight size={20} />}
                    iconPosition="right"
                    onClick={() => onViewStructure?.(structure)}
                    className="!px-1 !text-base sm:!text-lg !text-[#356A9A] dark:!text-blue-400"
                  >
                    Fiche complète
                  </AppButton>
                </div>
              </HistorySection>
            );
          })}
        </div>
      ) : (
        <div className="py-10 text-center">
          <Building2
            size={35}
            className="mx-auto text-[#94A3B8] dark:text-gray-500"
          />

          <p className="mt-3 text-lg font-semibold text-[#64748B] dark:text-gray-400">
            Aucune structure ne correspond à votre recherche.
          </p>

          <AppButton
            variant="outline"
            size="md"
            onClick={() => setSearch('')}
            className="mt-4"
          >
            Réinitialiser la recherche
          </AppButton>
        </div>
      )}

      {/* INFORMATION */}
      <div className="mt-6 border-t border-[#E1E6F0] pt-5 dark:border-gray-700">
        <InfoBanner
          icon={<Building2 size={19} />}
          message={data.information}
          className="!items-start !gap-3"
          iconClassName="!mt-1 !text-[#29346F] dark:!text-blue-400"
          textClassName="!text-base sm:!text-lg !font-medium !text-[#52617D] dark:!text-gray-300"
        />
      </div>
    </WhiteCard>
  );
}