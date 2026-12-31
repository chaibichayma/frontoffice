import {
  Filter,
  Search,
  FileText,
  Globe,
  Layers,
} from 'lucide-react';

import { cn } from '@/lib/utils';

import { WhiteCard } from '../../../components/common/whitecard';
import { AppSearch } from '../../../components/common/appsearch';
import { SelectField } from '../../../components/common/selectfield';
import { AppButton } from '../../../components/common/appbutton';
import { CheckboxField } from '../../../components/common/checkbox-field';

import type {
  ResourceFiltersProps,
  ResourceFiltersValues,
} from '../types/resource-filters.types';

export function ResourceFilters({
  data,
  values,
  onChange,
  className,
}: ResourceFiltersProps) {
  const updateValue = <K extends keyof ResourceFiltersValues>(
    key: K,
    value: ResourceFiltersValues[K],
  ) => {
    onChange({
      ...values,
      [key]: value,
    });
  };

  const toggleType = (type: string, checked: boolean) => {
    const nextTypes = checked
      ? [...values.types, type]
      : values.types.filter((item) => item !== type);

    updateValue('types', nextTypes);
  };

  const resetFilters = () => {
    onChange({
      keyword: '',
      types: [],
      country: 'all',
      sector: 'all',
    });
  };

  const headingClass =
    'flex items-center gap-2.5 text-sm font-bold uppercase tracking-[0.12em] text-[#64748B] dark:text-gray-300';

  const iconClass = 'shrink-0 text-[#34749C] dark:text-blue-400';

  return (
    <WhiteCard
      padding="md"
      showHeader={false}
      className={cn(
        'w-full min-w-0 rounded-[18px]',
        'border border-[#DCE3ED]',
        'bg-white shadow-sm',
        'dark:border-gray-700 dark:bg-[#1F2937]',
        className,
      )}
      contentClassName="!p-5 sm:!p-6"
    >
      <div className="flex flex-col gap-7">

        {/* HEADER */}
        <div className="flex items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-3">
            <Filter
              size={21}
              strokeWidth={2}
              className="shrink-0 text-[#171F45] dark:text-white"
            />

            <h2 className="text-lg font-bold text-[#171F45] dark:text-white">
              Filtres
            </h2>
          </div>

          <AppButton
            type="button"
            variant="link"
            size="sm"
            onClick={resetFilters}
          >
            Tout effacer
          </AppButton>
        </div>

        {/* MOTS-CLÉS */}
        <div className="flex flex-col gap-3">
          <div className={headingClass}>
            <Search size={18} className={iconClass} />
            <span>Mots-clés</span>
          </div>

          <AppSearch
            value={values.keyword}
            onChange={(value) => updateValue('keyword', value)}
            placeholder={data.searchPlaceholder}
          />
        </div>

        {/* TYPE DE RESSOURCE */}
        <div className="flex flex-col gap-5">
          <div className={headingClass}>
            <FileText size={18} className={iconClass} />
            <span>Type de ressource</span>
          </div>

          <div className="flex flex-col gap-3">
            {data.typeOptions.map((option) => (
              <div
                key={option.value}
                className="flex min-w-0 items-center justify-between gap-3"
              >
                <CheckboxField
                  id={`resource-type-${option.value}`}
                  label={option.label}
                  checked={values.types.includes(option.value)}
                  onChange={(checked) =>
                    toggleType(option.value, checked)
                  }
                />

                <span className="shrink-0 text-base font-normal tabular-nums text-[#64748B] dark:text-gray-400 sm:text-lg">
                  {option.count?.toLocaleString('fr-FR')}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* PAYS */}
        <div className="flex flex-col gap-3">
          <div className={headingClass}>
            <Globe size={18} className={iconClass} />
            <span>Pays</span>
          </div>

          <SelectField
            id="resource-country"
            options={data.countryOptions}
            value={values.country}
            onChange={(event) =>
              updateValue('country', event.target.value)
            }
            placeholder={data.countryPlaceholder}
          />
        </div>

        {/* SECTEUR D'ACTIVITÉ */}
        <div className="flex flex-col gap-3">
          <div className={headingClass}>
            <Layers size={18} className={iconClass} />
            <span>Secteur d'activité</span>
          </div>

          <SelectField
            id="resource-sector"
            options={data.sectorOptions}
            value={values.sector}
            onChange={(event) =>
              updateValue('sector', event.target.value)
            }
            placeholder={data.sectorPlaceholder}
          />
        </div>

      </div>
    </WhiteCard>
  );
}