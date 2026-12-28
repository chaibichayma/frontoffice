
import {
  CalendarDays,
  Globe,
  Layers3,
  ListFilter,
  MonitorSmartphone,
} from 'lucide-react';

import { SelectField } from '../../../components/common/selectfield';
import { networkingEventsFiltersData } from '../data/networking-events-filters.data';

import type {
  NetworkingEventDateFilter,
  NetworkingEventFormat,
  NetworkingEventsFilterValues,
} from '../types/networking-events-filters.types';

interface NetworkingEventsFiltersProps {
  filters: NetworkingEventsFilterValues;
  onChange: (filters: NetworkingEventsFilterValues) => void;
}

const dateOptions: {
  label: string;
  value: NetworkingEventDateFilter;
}[] = [
  { label: 'Ce mois-ci', value: 'this-month' },
  { label: 'Les 3 prochains mois', value: 'next-3-months' },
  { label: 'Toutes les dates', value: 'all-dates' },
];

export function NetworkingEventsFilters({
  filters,
  onChange,
}: NetworkingEventsFiltersProps) {
  const updateFilter = <K extends keyof NetworkingEventsFilterValues>(
    key: K,
    value: NetworkingEventsFilterValues[K],
  ) => {
    onChange({
      ...filters,
      [key]: value,
    });
  };

  const toggleFormat = (format: NetworkingEventFormat) => {
    const formats = filters.formats.includes(format)
      ? filters.formats.filter((item) => item !== format)
      : [...filters.formats, format];

    updateFilter('formats', formats);
  };

  const clearFilters = () => {
    onChange({
      formats: [],
      country: '',
      sector: '',
      date: 'all-dates',
    });
  };

  return (
    <aside
      className="
        w-full rounded-2xl border border-[#DCE2EA]
        bg-white p-5 shadow-sm
        dark:border-gray-700 dark:bg-gray-900
        sm:p-6
      "
    >
      {/* HEADER */}
      <div className="mb-7 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <ListFilter
            size={21}
            className="text-[#344054] dark:text-gray-200"
          />

          <h2 className="text-xl font-bold text-[#171F45] dark:text-white">
            Filtres
          </h2>
        </div>

        <button
          type="button"
          onClick={clearFilters}
          className="
            whitespace-nowrap text-base font-semibold
            text-[#416B96] transition-colors
            hover:text-[#781D1D]
            dark:text-blue-300 dark:hover:text-red-300
          "
        >
          Tout effacer
        </button>
      </div>

      {/* FORMAT */}
      <section className="mb-8">
        <div className="mb-5 flex items-center gap-3">
          <MonitorSmartphone
            size={19}
            className="text-[#39739A] dark:text-blue-300"
          />

          <h3 className="text-base font-bold uppercase tracking-[0.12em] text-[#667085] dark:text-gray-300">
            Format
          </h3>
        </div>

        <div className="space-y-4">
          {networkingEventsFiltersData.formatOptions.map((option) => (
            <label
              key={option.value}
              className="flex cursor-pointer items-center justify-between gap-3"
            >
              <span className="flex items-center gap-3">
                <input
                  type="checkbox"
                  checked={filters.formats.includes(option.value)}
                  onChange={() => toggleFormat(option.value)}
                  className="
                    size-5 cursor-pointer rounded
                    border-[#98A2B3] accent-[#29346F]
                    dark:border-gray-500
                  "
                />

                <span className="text-lg font-medium text-[#475467] dark:text-gray-300">
                  {option.label}
                </span>
              </span>

              <span className="text-lg font-medium text-[#667085] dark:text-gray-400">
                {option.count}
              </span>
            </label>
          ))}
        </div>
      </section>

      {/* COUNTRY */}
      <section className="mb-8">
        <div className="mb-5 flex items-center gap-3">
          <Globe
            size={19}
            className="text-[#39739A] dark:text-blue-300"
          />

          <h3 className="text-base font-bold uppercase tracking-[0.12em] text-[#667085] dark:text-gray-300">
            Pays
          </h3>
        </div>

        <SelectField
          aria-label="Filtrer par pays"
          options={networkingEventsFiltersData.countries}
          value={filters.country}
          onChange={(event) => updateFilter('country', event.target.value)}
          placeholder="Tous les pays"
          className="!min-h-[60px]"
          selectClassName="!text-lg !font-medium"
        />
      </section>

      {/* SECTOR */}
      <section className="mb-8">
        <div className="mb-5 flex items-center gap-3">
          <Layers3
            size={19}
            className="text-[#39739A] dark:text-blue-300"
          />

          <h3 className="text-base font-bold uppercase tracking-[0.12em] text-[#667085] dark:text-gray-300">
            Secteur d'activité
          </h3>
        </div>

        <SelectField
          aria-label="Filtrer par secteur d'activité"
          options={networkingEventsFiltersData.sectors}
          value={filters.sector}
          onChange={(event) => updateFilter('sector', event.target.value)}
          placeholder="Tous les secteurs"
          className="!min-h-[60px]"
          selectClassName="!text-lg !font-medium"
        />
      </section>

      {/* DATE */}
      <section>
        <div className="mb-5 flex items-center gap-3">
          <CalendarDays
            size={19}
            className="text-[#39739A] dark:text-blue-300"
          />

          <h3 className="text-base font-bold uppercase tracking-[0.12em] text-[#667085] dark:text-gray-300">
            Date
          </h3>
        </div>

        <div className="space-y-4">
          {dateOptions.map((option) => (
            <label
              key={option.value}
              className="flex cursor-pointer items-center gap-3"
            >
              <input
                type="radio"
                name="networking-event-date"
                value={option.value}
                checked={filters.date === option.value}
                onChange={() => updateFilter('date', option.value)}
                className="
                  size-5 cursor-pointer accent-[#29346F]
                "
              />

              <span className="text-lg font-medium text-[#475467] dark:text-gray-300">
                {option.label}
              </span>
            </label>
          ))}
        </div>
      </section>
    </aside>
  );
}
