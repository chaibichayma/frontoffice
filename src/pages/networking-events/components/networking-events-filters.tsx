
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
import { AppButton } from '../../../components/common/appbutton';
import { RadioFilterField } from '../../../components/common/radio-filter-field';
import { CheckboxField } from '../../../components/common/checkbox-field';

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
        w-full min-w-0 rounded-2xl
        border border-[#DCE2EA]
        bg-white p-5
        dark:border-gray-700 dark:bg-[#1F2937]
        sm:p-6
      "
    >
      {/* HEADER */}
      <div className="mb-7 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <ListFilter
            size={21}
            strokeWidth={1.9}
            className="shrink-0 text-[#344054] dark:text-gray-200"
          />

          <h2 className="text-xl font-bold text-[#171F45] dark:text-white">
            Filtres
          </h2>
        </div>

        <AppButton
  type="button"
  variant="link"
  label="Tout effacer"
  size="md"
  onClick={clearFilters}
/>
      </div>

      {/* FORMAT */}
      <section className="mb-8">
        <div className="mb-5 flex items-center gap-2.5">
          <MonitorSmartphone
            size={17}
            strokeWidth={1.9}
            className="shrink-0 text-[#39739A] dark:text-blue-300"
          />

          <h3 className="text-sm font-bold uppercase tracking-[0.12em] text-[#667085] dark:text-gray-300">
            Format
          </h3>
        </div>

        <div className="space-y-3.5">
  {networkingEventsFiltersData.formatOptions.map((option) => (
    <CheckboxField
      key={option.value}
      id={`format-${option.value}`}
      label={option.label}
      count={option.count}
      checked={filters.formats.includes(option.value)}
      onChange={() => toggleFormat(option.value)}
      className="!items-center"
      checkboxClassName="!size-5"
      labelClassName="!truncate !text-lg !text-[#475467] dark:!text-gray-300"
      countClassName="!text-lg !font-normal !text-[#667085] dark:!text-gray-400"
    />
  ))}
</div>
      </section>

      {/* COUNTRY */}
      <section className="mb-8">
        <div className="mb-5 flex items-center gap-2.5">
          <Globe
            size={17}
            strokeWidth={1.9}
            className="shrink-0 text-[#39739A] dark:text-blue-300"
          />

          <h3 className="text-sm font-bold uppercase tracking-[0.12em] text-[#667085] dark:text-gray-300">
            Pays
          </h3>
        </div>

        <SelectField
          aria-label="Filtrer par pays"
          options={networkingEventsFiltersData.countries}
          value={filters.country}
          onChange={(event) => updateFilter('country', event.target.value)}
          placeholder="Tous les pays"
        />
      </section>

      {/* SECTOR */}
      <section className="mb-8">
        <div className="mb-5 flex items-center gap-2.5">
          <Layers3
            size={17}
            strokeWidth={1.9}
            className="shrink-0 text-[#39739A] dark:text-blue-300"
          />

          <h3 className="text-sm font-bold uppercase tracking-[0.12em] text-[#667085] dark:text-gray-300">
            Secteur d'activité
          </h3>
        </div>

        <SelectField
          aria-label="Filtrer par secteur d'activité"
          options={networkingEventsFiltersData.sectors}
          value={filters.sector}
          onChange={(event) => updateFilter('sector', event.target.value)}
          placeholder="Tous les secteurs"
        />
      </section>


        <RadioFilterField
  title="Date"
  icon={<CalendarDays />}
  name="networking-event-date"
  options={dateOptions}
  value={filters.date}
  onChange={(value) =>
    updateFilter('date', value as NetworkingEventDateFilter)
  }
  showCounts={false}
  className="!space-y-0"
  titleClassName="!mb-5"
/>
    </aside>
  );
}
