import { Filter, RotateCcw } from 'lucide-react';

import { cn } from '@/lib/utils';

import { AppSearch } from '../../../components/common/appsearch';
import { SelectField } from '../../../components/common/selectfield';
import { AppButton } from '../../../components/common/appbutton';

import {
  opportunityFilterIcons,
} from '../data/opportunity-filters.data';

import type {
  OpportunityFiltersProps,
  OpportunityFiltersValues,
} from '../types/opportunity-filters.types';
import { WhiteCard } from '../../../components/common/whitecard';
import { CheckboxField } from '../../../components/common/checkbox-field';
import { RadioFilterField } from '../../../components/common/radio-filter-field';

export function OpportunityFilters({
  data,
  values,
  onChange,
  className,
}: OpportunityFiltersProps) {
  const updateValue = <K extends keyof OpportunityFiltersValues>(
    key: K,
    value: OpportunityFiltersValues[K],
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
      closingDate: 'all',
      showClosed: true,
      publicationDate: 'all',
    });
  };

  const IconSearch = opportunityFilterIcons.search;
  const IconType = opportunityFilterIcons.type;
  const IconCountry = opportunityFilterIcons.country;
  const IconSector = opportunityFilterIcons.sector;
  const IconClosing = opportunityFilterIcons.closingDate;
  const IconPublication = opportunityFilterIcons.publicationDate;

  return (
    <WhiteCard
      padding="md"
      showHeader={false}
      className={cn(
  'rounded-2xl',
  'bg-[#F1F4FA] dark:bg-gray-800',
  className,
)}
      contentClassName="space-y-7"
    >
      {/* FILTER HEADER */}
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
          className="whitespace-nowrap text-base font-semibold text-[#34749C] dark:text-blue-400"
        >
          Tout effacer
        </AppButton>
      </div>

      {/* KEYWORDS */}
      <div className="space-y-3">
        <div className="flex items-center gap-2 text-sm font-extrabold uppercase tracking-wider text-[#64748B] dark:text-gray-400">
          <IconSearch size={18} className="text-[#34749C] dark:text-blue-400" />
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

      {/* OPPORTUNITY TYPE */}
      <div className="space-y-5">
        <div className="flex items-center gap-2 text-sm font-extrabold uppercase tracking-wider text-[#64748B] dark:text-gray-400">
          <IconType size={18} className="text-[#34749C] dark:text-blue-400" />
          <span>Type d'opportunité</span>
        </div>

        <div className="flex flex-col gap-4">
          {data.typeOptions.map((option) => (
            <div
              key={option.value}
              className="flex items-center justify-between gap-3"
            >
              <CheckboxField
                id={`opportunity-type-${option.value}`}
                label={option.label}
                checked={values.types.includes(option.value)}
                onChange={(checked) => toggleType(option.value, checked)}
                className="min-w-0"
                labelClassName="truncate"
              />

              <span className="shrink-0 text-base font-medium tabular-nums text-[#64748B] dark:text-gray-400 sm:text-lg">
                {option.count.toLocaleString('fr-FR')}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* COUNTRY */}
      <div className="space-y-3">
        <div className="flex items-center gap-2 text-sm font-extrabold uppercase tracking-wider text-[#64748B] dark:text-gray-400">
          <IconCountry size={18} className="text-[#34749C] dark:text-blue-400" />
          <span>Pays</span>
        </div>

        <SelectField
          id="opportunity-country"
          options={data.countryOptions}
          value={values.country}
          onChange={(event) => updateValue('country', event.target.value)}
          placeholder={data.countryPlaceholder}
          className="min-h-[52px]"
          selectClassName="text-base font-medium sm:text-lg"
        />
      </div>

      {/* SECTOR */}
      <div className="space-y-3">
        <div className="flex items-center gap-2 text-sm font-extrabold uppercase tracking-wider text-[#64748B] dark:text-gray-400">
          <IconSector size={18} className="text-[#34749C] dark:text-blue-400" />
          <span>Secteur d'activité</span>
        </div>

        <SelectField
          id="opportunity-sector"
          options={data.sectorOptions}
          value={values.sector}
          onChange={(event) => updateValue('sector', event.target.value)}
          placeholder={data.sectorPlaceholder}
          className="min-h-[52px]"
          selectClassName="text-base font-medium sm:text-lg"
        />
      </div>

      {/* CLOSING DATE */}
      <div className="space-y-5">
        <RadioFilterField
          title="Date de clôture"
          icon={<IconClosing size={18} />}
          options={data.closingDateOptions}
          value={values.closingDate}
          onChange={(value) => updateValue('closingDate', value)}
          name="opportunity-closing-date"
        />

        <div className="border-t border-[#E1E6F0] pt-4 dark:border-gray-700">
          <CheckboxField
            id="opportunity-show-closed"
            label="Afficher les clôturées, en fin de liste"
            checked={values.showClosed}
            onChange={(checked) => updateValue('showClosed', checked)}
            className="w-full items-center"
            labelClassName="whitespace-normal leading-relaxed"
          />
        </div>
      </div>

      {/* PUBLICATION DATE */}
      <div className="border-t border-[#E1E6F0] pt-5 dark:border-gray-700">
        <RadioFilterField
          title="Date de publication"
          icon={<IconPublication size={18} />}
          options={data.publicationDateOptions}
          value={values.publicationDate}
          onChange={(value) => updateValue('publicationDate', value)}
          name="opportunity-publication-date"
        />
      </div>
    </WhiteCard>
  );
}