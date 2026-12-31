
import {
  CalendarDays,
  Filter,
  Globe,
  Layers,
  Ticket,
} from 'lucide-react';

import { cn } from '@/lib/utils';

import { WhiteCard } from '../../../components/common/whitecard';
import { AppButton } from '../../../components/common/appbutton';
import { SelectField } from '../../../components/common/selectfield';
import { CheckboxField } from '../../../components/common/checkbox-field';
import { RadioFilterField } from '../../../components/common/radio-filter-field';

import type { AgendaPageData } from '../types/agenda.types';

interface AgendaFiltersProps {
  data: AgendaPageData;
  selectedTypes: string[];
  selectedCountry: string;
  selectedSector: string;
  selectedDate: string;

  onTypesChange: (values: string[]) => void;
  onCountryChange: (value: string) => void;
  onSectorChange: (value: string) => void;
  onDateChange: (value: string) => void;
  onClear: () => void;

  className?: string;
}

export function AgendaFilters({
  data,
  selectedTypes,
  selectedCountry,
  selectedSector,
  selectedDate,
  onTypesChange,
  onCountryChange,
  onSectorChange,
  onDateChange,
  onClear,
  className,
}: AgendaFiltersProps) {
  const handleTypeChange = (type: string, checked: boolean) => {
    const nextTypes = checked
      ? [...selectedTypes, type]
      : selectedTypes.filter((item) => item !== type);

    onTypesChange(nextTypes);
  };

  return (
    <WhiteCard
      padding="none"
      showHeader={false}
      className={cn(
        'w-full min-w-0 overflow-hidden',
        'rounded-2xl border border-[#DCE3ED]',
        'bg-white shadow-sm',
        'dark:border-gray-700 dark:bg-[#1F2937]',
        className,
      )}
      contentClassName="!p-4 sm:!p-5 lg:!p-6"
    >
      <div className="flex min-w-0 flex-col gap-8">

        {/* HEADER */}
        <div className="flex min-w-0 items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-3">
            <Filter
              size={21}
              strokeWidth={2}
              className="shrink-0 text-[#344054] dark:text-gray-300"
            />

            <h2 className="text-lg font-bold text-[#171F45] dark:text-white sm:text-xl">
              Filtres
            </h2>
          </div>

          <AppButton
            type="button"
            variant="link"
            size="sm"
            onClick={onClear}
          >
            Tout effacer
          </AppButton>
        </div>

        {/* EVENT TYPES */}
        <div className="min-w-0">
          <div className="mb-5 flex items-center gap-2">
            <Ticket
              size={18}
              className="shrink-0 text-[#34749C] dark:text-blue-400"
            />

            <h3 className="text-sm font-bold uppercase tracking-[0.12em] text-[#64748B] dark:text-gray-400">
              Type d'événement
            </h3>
          </div>

          <div className="flex flex-col gap-4">
            {data.eventTypes.map((type) => (
              <div
                key={type.value}
                className="flex min-w-0 items-center justify-between gap-3"
              >
                <CheckboxField
                  id={`agenda-type-${type.value}`}
                  label={type.label}
                  checked={selectedTypes.includes(type.value)}
                  onChange={(checked) =>
                    handleTypeChange(type.value, checked)
                  }
                />

                {type.count !== undefined && (
                  <span className="shrink-0 text-base font-medium tabular-nums text-[#64748B] dark:text-gray-400 sm:text-lg">
                    {type.count.toLocaleString('fr-FR')}
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* COUNTRY */}
        <div className="min-w-0">
          <div className="mb-5 flex items-center gap-2">
            <Globe
              size={18}
              className="shrink-0 text-[#34749C] dark:text-blue-400"
            />

            <h3 className="text-sm font-bold uppercase tracking-[0.12em] text-[#64748B] dark:text-gray-400">
              Pays
            </h3>
          </div>

          <SelectField
            id="agenda-country"
            value={selectedCountry}
            onChange={(event) => onCountryChange(event.target.value)}
            options={data.countries}
            placeholder="Tous les pays"
          />
        </div>

        {/* SECTOR */}
        <div className="min-w-0">
          <div className="mb-5 flex items-center gap-2">
            <Layers
              size={18}
              className="shrink-0 text-[#34749C] dark:text-blue-400"
            />

            <h3 className="text-sm font-bold uppercase tracking-[0.12em] text-[#64748B] dark:text-gray-400">
              Secteur d'activité
            </h3>
          </div>

          <SelectField
            id="agenda-sector"
            value={selectedSector}
            onChange={(event) => onSectorChange(event.target.value)}
            options={data.sectors}
            placeholder="Tous les secteurs"
          />
        </div>

        {/* DATE */}


          {/* DATE */}
<div className="min-w-0">
  <RadioFilterField
    title="Date"
    name="agenda-date"
    icon={<CalendarDays size={18} />}
    options={data.dateOptions}
    value={selectedDate}
    onChange={onDateChange}
    showCounts={false}
    className="w-full"
    titleClassName="mb-6"
    optionClassName="gap-3"
  />
</div>

      </div>
    </WhiteCard>
  );
}
