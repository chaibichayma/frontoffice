
import { useMemo, useState } from 'react';
import { UsersRound, RefreshCw } from 'lucide-react';

import type {
  AllParticipantsData,
  DirectoryParticipant,
} from '../types/all-participants.types';

import { allParticipantsData } from '../data/all-participants.data';

import { WhiteCard } from '../../../../components/common/whitecard';
import { AppButton } from '../../../../components/common/appbutton';
import { CheckboxField } from '../../../../components/common/checkbox-field';
import { ParticipantCard } from '../../../../components/common/participant-card';
import { AppSearch } from '../../../../components/common/appsearch';
import { SelectField } from '../../../../components/common/selectfield';

interface AllParticipantsSectionProps {
  data?: AllParticipantsData;
  onMessage?: (participant: DirectoryParticipant) => void;
  onAppointment?: (participant: DirectoryParticipant) => void;
  onLoadMore?: () => void;
}

export function AllParticipantsSection({
  data = allParticipantsData,
  onMessage,
  onAppointment,
  onLoadMore,
}: AllParticipantsSectionProps) {
  // FILTER STATES
  const [search, setSearch] = useState('');
  const [selectedCountry, setSelectedCountry] = useState('');
  const [selectedSector, setSelectedSector] = useState('');
  const [selectedSeeking, setSelectedSeeking] = useState('');
  const [commonSlotOnly, setCommonSlotOnly] = useState(false);

  // PAGINATION
  const [visibleCount, setVisibleCount] = useState(data.pageSize);

  // FILTER OPTIONS
  const countries = useMemo(
    () => [...new Set(data.participants.map((p) => p.country))],
    [data.participants],
  );

  const sectors = useMemo(
    () => [...new Set(data.participants.map((p) => p.sector))],
    [data.participants],
  );

  const seekingOptions = useMemo(
    () => [...new Set(data.participants.map((p) => p.seeking))],
    [data.participants],
  );

  // SELECT OPTIONS
  const countryOptions = useMemo(
    () => countries.map((country) => ({
      label: country,
      value: country,
    })),
    [countries],
  );

  const sectorOptions = useMemo(
    () => sectors.map((sector) => ({
      label: sector,
      value: sector,
    })),
    [sectors],
  );

  const seekingFilterOptions = useMemo(
    () => seekingOptions.map((seeking) => ({
      label: seeking,
      value: seeking,
    })),
    [seekingOptions],
  );

  // FILTER PARTICIPANTS
  const filteredParticipants = useMemo(() => {
    return data.participants.filter((participant) => {
      const searchValue = search.toLowerCase().trim();

      const matchesSearch =
        !searchValue ||
        participant.name.toLowerCase().includes(searchValue) ||
        participant.position.toLowerCase().includes(searchValue) ||
        (participant.organization ?? '').toLowerCase().includes(searchValue);

      const matchesCountry =
        !selectedCountry || participant.country === selectedCountry;

      const matchesSector =
        !selectedSector || participant.sector === selectedSector;

      const matchesSeeking =
        !selectedSeeking || participant.seeking === selectedSeeking;

      const matchesCommonSlot =
        !commonSlotOnly || participant.commonSlotAvailable;

      return (
        matchesSearch &&
        matchesCountry &&
        matchesSector &&
        matchesSeeking &&
        matchesCommonSlot
      );
    });
  }, [
    data.participants,
    search,
    selectedCountry,
    selectedSector,
    selectedSeeking,
    commonSlotOnly,
  ]);

  // VISIBLE PARTICIPANTS
  const visibleParticipants = filteredParticipants.slice(0, visibleCount);

  // ACTIVE FILTERS
  const hasActiveFilters =
    search !== '' ||
    selectedCountry !== '' ||
    selectedSector !== '' ||
    selectedSeeking !== '' ||
    commonSlotOnly;

  // RESET PAGINATION WHEN FILTERS CHANGE
  const resetPagination = () => {
    setVisibleCount(data.pageSize);
  };

  // RESET FILTERS
  const resetFilters = () => {
    setSearch('');
    setSelectedCountry('');
    setSelectedSector('');
    setSelectedSeeking('');
    setCommonSlotOnly(false);
    setVisibleCount(data.pageSize);
  };

  // LOAD MORE
  const handleLoadMore = () => {
    setVisibleCount((current) => current + data.pageSize);
  };

  return (
    <WhiteCard
      padding="md"
      className="border-[#E1E6F0] dark:border-gray-700"
      contentClassName="!pt-0"
      title={
        <div className="flex items-center gap-3">
          <UsersRound
            size={25}
            className="shrink-0 text-[#29346F] dark:text-blue-400"
          />
          <span>{data.title}</span>
        </div>
      }
    >
      {/* FILTERS */}
      <div className="grid min-w-0 grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">

        {/* SEARCH */}
        <AppSearch
          value={search}
          onChange={(value) => {
            setSearch(value);
            resetPagination();
          }}
          placeholder="Nom, fonction, structure"
          className="min-w-0"
        />

        {/* COUNTRY FILTER */}
        <SelectField
          id="participant-country"
          value={selectedCountry}
          onChange={(event) => {
            setSelectedCountry(event.target.value);
            resetPagination();
          }}
          options={countryOptions}
          placeholder="Tous les pays"
          className="min-w-0"
          selectClassName="!text-base sm:!text-lg !font-medium"
        />

        {/* SECTOR FILTER */}
        <SelectField
          id="participant-sector"
          value={selectedSector}
          onChange={(event) => {
            setSelectedSector(event.target.value);
            resetPagination();
          }}
          options={sectorOptions}
          placeholder="Tous les secteurs"
          className="min-w-0"
          selectClassName="!text-base sm:!text-lg !font-medium"
        />

        {/* SEEKING FILTER */}
        <SelectField
          id="participant-seeking"
          value={selectedSeeking}
          onChange={(event) => {
            setSelectedSeeking(event.target.value);
            resetPagination();
          }}
          options={seekingFilterOptions}
          placeholder="Ce qu'ils cherchent"
          className="min-w-0"
          selectClassName="!text-base sm:!text-lg !font-medium"
        />
      </div>

      {/* COMMON SLOT CHECKBOX */}
      <div className="mt-3">
        <CheckboxField
          label="Créneau commun libre"
          checked={commonSlotOnly}
          onChange={(checked) => {
            setCommonSlotOnly(checked);
            resetPagination();
          }}
          className="!gap-3"
          checkboxClassName="!size-5"
          labelClassName="!text-base sm:!text-lg !font-medium"
        />
      </div>

      {/* RESULTS COUNT */}
      <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
        <p className="text-base sm:text-lg text-[#64748B] dark:text-gray-400">
          <strong className="font-bold text-[#171F45] dark:text-white">
            {hasActiveFilters
              ? filteredParticipants.length
              : data.totalCount}
          </strong>{' '}
          participants
        </p>

        {hasActiveFilters && (
          <AppButton
            variant="link"
            size="md"
            onClick={resetFilters}
          >
            Réinitialiser les filtres
          </AppButton>
        )}
      </div>

      {/* PARTICIPANTS GRID */}
      {visibleParticipants.length > 0 && (
        <div className="mt-4 grid min-w-0 grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {visibleParticipants.map((participant) => (
            <ParticipantCard
              key={participant.id}
              {...participant}
              onMessage={() => onMessage?.(participant)}
              onAppointment={() => onAppointment?.(participant)}
              className="h-full"
            />
          ))}
        </div>
      )}

      {/* EMPTY STATE */}
      {filteredParticipants.length === 0 && (
        <div className="py-10 text-center">
          <UsersRound
            size={35}
            className="mx-auto text-[#94A3B8]"
          />

          <p className="mt-3 text-lg font-semibold text-[#64748B] dark:text-gray-400">
            Aucun participant ne correspond à votre recherche.
          </p>

          <AppButton
            variant="outline"
            size="md"
            onClick={resetFilters}
            className="mt-4"
          >
            Réinitialiser les filtres
          </AppButton>
        </div>
      )}

      {/* LOCAL PAGINATION */}
      {filteredParticipants.length > visibleCount && (
        <div className="mt-6 flex justify-center">
          <AppButton
            variant="outline"
            size="lg"
            icon={<RefreshCw size={19} />}
            onClick={handleLoadMore}
          >
            Afficher{' '}
            {Math.min(
              data.pageSize,
              filteredParticipants.length - visibleCount,
            )}{' '}
            de plus
          </AppButton>
        </div>
      )}

      {/* BACKEND PAGINATION */}
      {!hasActiveFilters &&
        filteredParticipants.length === data.participants.length &&
        data.totalCount > data.participants.length &&
        onLoadMore && (
          <div className="mt-6 flex justify-center">
            <AppButton
              variant="outline"
              size="lg"
              icon={<RefreshCw size={19} />}
              onClick={onLoadMore}
            >
              Charger plus de participants
            </AppButton>
          </div>
        )}
    </WhiteCard>
  );
}
