import { Filter, RotateCcw, Search, FileText, Globe, Layers } from 'lucide-react';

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

  return (
    <WhiteCard
      padding="md"
      showHeader={false}
      className={cn('rounded-2xl', className)}
      contentClassName="space-y-7"
    >
      {/* HEADER */}
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <Filter
            size={21}
            strokeWidth={2}
            className="text-[#344054] dark:text-gray-300"
          />

          <h2 className="text-lg font-extrabold text-[#171F45] dark:text-white sm:text-xl">
            Filtres
          </h2>
        </div>

        <AppButton
          variant="link"
          size="sm"
          onClick={resetFilters}
          icon={<RotateCcw size={16} />}
          className="whitespace-nowrap text-sm font-semibold text-[#34749C] dark:text-blue-400 sm:text-base"
        >
          Tout effacer
        </AppButton>
      </div>

      {/* KEYWORDS */}
      <div className="space-y-3">
        <div className="flex items-center gap-2 text-sm font-extrabold uppercase tracking-wider text-[#64748B] dark:text-gray-400">
          <Search size={18} className="text-[#34749C] dark:text-blue-400" />
          <span>Mots-clés</span>
        </div>

        <AppSearch
          value={values.keyword}
          onChange={(value) => updateValue('keyword', value)}
          placeholder={data.searchPlaceholder}
          className="min-h-[52px]"
          inputClassName="text-base"
        />
      </div>

      {/* RESOURCE TYPE */}
      <div className="space-y-4">
        <div className="flex items-center gap-2 text-sm font-extrabold uppercase tracking-wider text-[#64748B] dark:text-gray-400">
          <FileText size={18} className="text-[#34749C] dark:text-blue-400" />
          <span>Type de ressource</span>
        </div>

        <div className="flex flex-col gap-4">
          {data.typeOptions.map((option) => (
            <div
              key={option.value}
              className="flex items-center justify-between gap-3"
            >
              <CheckboxField
                id={`resource-type-${option.value}`}
                label={option.label}
                checked={values.types.includes(option.value)}
                onChange={(checked) => toggleType(option.value, checked)}
                className="min-w-0"
                labelClassName="truncate"
              />

              <span className="shrink-0 text-base font-medium tabular-nums text-[#64748B] dark:text-gray-400">
                {option.count?.toLocaleString('fr-FR')}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* COUNTRY */}
      <div className="space-y-3">
        <div className="flex items-center gap-2 text-sm font-extrabold uppercase tracking-wider text-[#64748B] dark:text-gray-400">
          <Globe size={18} className="text-[#34749C] dark:text-blue-400" />
          <span>Pays</span>
        </div>

        <SelectField
          id="resource-country"
          options={data.countryOptions}
          value={values.country}
          onChange={(event) => updateValue('country', event.target.value)}
          placeholder={data.countryPlaceholder}
          className="min-h-[52px]"
          selectClassName="text-base font-medium"
        />
      </div>

      {/* SECTOR */}
      <div className="space-y-3 border-t border-[#E1E6F0] pt-5 dark:border-gray-700">
        <div className="flex items-center gap-2 text-sm font-extrabold uppercase tracking-wider text-[#64748B] dark:text-gray-400">
          <Layers size={18} className="text-[#34749C] dark:text-blue-400" />
          <span>Secteur d'activité</span>
        </div>

        <SelectField
          id="resource-sector"
          options={data.sectorOptions}
          value={values.sector}
          onChange={(event) => updateValue('sector', event.target.value)}
          placeholder={data.sectorPlaceholder}
          className="min-h-[52px]"
          selectClassName="text-base font-medium"
        />
      </div>
    </WhiteCard>
  );
}