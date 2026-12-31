import { Filter } from 'lucide-react';

import { cn } from '@/lib/utils';

import { AppSearch } from '../../../components/common/appsearch';
import { SelectField } from '../../../components/common/selectfield';
import { AppButton } from '../../../components/common/appbutton';
import { WhiteCard } from '../../../components/common/whitecard';
import { CheckboxField } from '../../../components/common/checkbox-field';
import { RadioFilterField } from '../../../components/common/radio-filter-field';

import { opportunityFilterIcons } from '../data/opportunity-filters.data';

import type {
  OpportunityFiltersProps,
  OpportunityFiltersValues,
} from '../types/opportunity-filters.types';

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

  const headingClass =
    'flex items-center gap-2.5 text-sm font-bold uppercase tracking-[0.12em] text-[#64748B] dark:text-gray-300';

  const iconClass =
    'shrink-0 text-[#34749C] dark:text-blue-400';

  const showMoreClass =
    'mt-3 inline-flex items-center gap-2 text-sm font-semibold text-[#34749C] hover:text-[#234B6D] dark:text-blue-300 dark:hover:text-blue-200';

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
            <IconSearch size={18} className={iconClass} />
            <span>Mots-clés</span>
          </div>

          <AppSearch
            value={values.keyword}
            onChange={(value) => updateValue('keyword', value)}
            placeholder={data.searchPlaceholder}
          />
        </div>

        {/* TYPE D'OPPORTUNITÉ */}
        <div className="flex flex-col gap-5">
          <div className={headingClass}>
            <IconType size={18} className={iconClass} />
            <span>Type d'opportunité</span>
          </div>

          <div className="flex flex-col gap-3">
            {data.typeOptions.map((option) => (
              <div
                key={option.value}
                className="flex min-w-0 items-center justify-between gap-3"
              >
                <CheckboxField
                  id={`opportunity-type-${option.value}`}
                  label={option.label}
                  checked={values.types.includes(option.value)}
                  onChange={(checked) =>
                    toggleType(option.value, checked)
                  }
                />

                <span className="shrink-0 text-base font-normal tabular-nums text-[#64748B] dark:text-gray-400 sm:text-lg">
                  {option.count.toLocaleString('fr-FR')}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* PAYS */}
        <div className="flex flex-col gap-3">
          <div className={headingClass}>
            <IconCountry size={18} className={iconClass} />
            <span>Pays</span>
          </div>

          <SelectField
            id="opportunity-country"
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
            <IconSector size={18} className={iconClass} />
            <span>Secteur d'activité</span>
          </div>

          <SelectField
            id="opportunity-sector"
            options={data.sectorOptions}
            value={values.sector}
            onChange={(event) =>
              updateValue('sector', event.target.value)
            }
            placeholder={data.sectorPlaceholder}
          />
        </div>

        {/* DATE DE CLÔTURE */}
        <div className="flex flex-col gap-4">
          <RadioFilterField
            title="Date de clôture"
            icon={<IconClosing size={18} />}
            options={data.closingDateOptions}
            value={values.closingDate}
            onChange={(value) =>
              updateValue('closingDate', value)
            }
            name="opportunity-closing-date"
          />

          <div className="border-t border-[#E1E6F0] pt-3 dark:border-gray-700">
            <CheckboxField
              id="opportunity-show-closed"
              label="Afficher les clôturées, en fin de liste"
              checked={values.showClosed}
              onChange={(checked) =>
                updateValue('showClosed', checked)
              }
            />
          </div>
        </div>

        {/* DATE DE PUBLICATION */}
        <div className="border-t border-[#E1E6F0] pt-4 dark:border-gray-700">
          <RadioFilterField
            title="Date de publication"
            icon={<IconPublication size={18} />}
            options={data.publicationDateOptions}
            value={values.publicationDate}
            onChange={(value) =>
              updateValue('publicationDate', value)
            }
            name="opportunity-publication-date"
          />
        </div>

      </div>
    </WhiteCard>
  );
}