
import { useState } from 'react';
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

import type { AgendaPageData } from '../types/agenda.types';
import { CheckboxField } from '../../../components/common/checkbox-field';
import { RadioFilterField } from '../../../components/common/radio-filter-field';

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
  const [expanded, setExpanded] = useState(true);

  const handleTypeChange = (type: string, checked: boolean) => {
    if (checked) {
      onTypesChange([...selectedTypes, type]);
    } else {
      onTypesChange(selectedTypes.filter((item) => item !== type));
    }
  };

  return (
    <WhiteCard
      padding="md"
      showHeader={false}
      className={cn('w-full', className)}
      contentClassName="!p-4 sm:!p-5 lg:!p-6"
    >
      <div className="flex min-w-0 flex-col gap-7">

        {/* HEADER */}
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Filter
              size={21}
              className="shrink-0 text-[#293B70] dark:text-gray-300"
            />

            <h2 className="text-lg font-extrabold text-[#171F45] dark:text-white sm:text-xl">
              Filtres
            </h2>
          </div>

          <AppButton
            variant="ghost"
            size="sm"
            onClick={onClear}
            className="!h-auto !min-h-0 !px-1 !py-1 text-sm font-bold text-[#34749C] hover:text-[#293B70] dark:text-blue-400 sm:text-base"
          >
            Tout effacer
          </AppButton>
        </div>

        {/* EVENT TYPES */}
        <div className="min-w-0">
          <button
            type="button"
            onClick={() => setExpanded((previous) => !previous)}
            className="mb-5 flex w-full items-center gap-2 text-left"
            aria-expanded={expanded}
          >
            <Ticket
              size={18}
              className="shrink-0 text-[#34749C] dark:text-blue-400"
            />

            <span className="text-sm font-extrabold uppercase tracking-wider text-[#64748B] dark:text-gray-400">
              Type d'événement
            </span>
          </button>

          {expanded && (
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
                    className="min-w-0 flex-1"
                    labelClassName="truncate text-base sm:text-lg"
                  />

                  {type.count !== undefined && (
                    <span className="shrink-0 text-base font-medium tabular-nums text-[#64748B] dark:text-gray-400 sm:text-lg">
                      {type.count.toLocaleString('fr-FR')}
                    </span>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* COUNTRY */}
        <div className="min-w-0">
          <div className="mb-5 flex items-center gap-2">
            <Globe
              size={18}
              className="shrink-0 text-[#34749C] dark:text-blue-400"
            />

            <span className="text-sm font-extrabold uppercase tracking-wider text-[#64748B] dark:text-gray-400">
              Pays
            </span>
          </div>

          <SelectField
            id="agenda-country"
            aria-label="Filtrer par pays"
            value={selectedCountry}
            onChange={(event) => onCountryChange(event.target.value)}
            options={data.countries}
            placeholder="Tous les pays"
            containerClassName="gap-0"
            className="min-h-[52px] sm:min-h-[58px]"
            selectClassName="text-base sm:text-lg"
          />
        </div>

        {/* SECTOR */}
        <div className="min-w-0">
          <div className="mb-5 flex items-center gap-2">
            <Layers
              size={18}
              className="shrink-0 text-[#34749C] dark:text-blue-400"
            />

            <span className="text-sm font-extrabold uppercase tracking-wider text-[#64748B] dark:text-gray-400">
              Secteur d'activité
            </span>
          </div>

          <SelectField
            id="agenda-sector"
            aria-label="Filtrer par secteur d'activité"
            value={selectedSector}
            onChange={(event) => onSectorChange(event.target.value)}
            options={data.sectors}
            placeholder="Tous les secteurs"
            containerClassName="gap-0"
            className="min-h-[52px] sm:min-h-[58px]"
            selectClassName="text-base sm:text-lg"
          />
        </div>

        {/* DATE */}
        <div className="min-w-0 border-t border-[#E1E6F0] pt-6 dark:border-gray-700">
          <RadioFilterField
            title="Date"
            name="agenda-date"
            icon={<CalendarDays size={18} />}
            options={data.dateOptions}
            value={selectedDate}
            onChange={onDateChange}
            showCounts={false}
            className="w-full"
            titleClassName="mb-5"
            optionClassName="gap-3"
          />
        </div>

      </div>
    </WhiteCard>
  );
}
