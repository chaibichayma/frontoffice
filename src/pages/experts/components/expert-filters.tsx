
import { useState, type ReactNode } from 'react';

import {
  Filter,
  Search,
  Target,
  Globe,
  Layers,
  Languages,
  Flag,
  ShieldCheck,
} from 'lucide-react';

import { cn } from '@/lib/utils';

import { WhiteCard } from '../../../components/common/whitecard';
import { AppButton } from '../../../components/common/appbutton';
import { AppSearch } from '../../../components/common/appsearch';
import { SelectField } from '../../../components/common/selectfield';
import { CheckboxField } from '../../../components/common/checkbox-field';

import type {
  ExpertFiltersProps,
  ExpertFilterOption,
} from '../types/expert-filters.types';

const INITIAL_VISIBLE_COUNT = 5;

export function ExpertFilters({
  data,
  values,
  onChange,
  className,
}: ExpertFiltersProps) {
  const [showAllDomains, setShowAllDomains] = useState(false);
  const [showAllLanguages, setShowAllLanguages] = useState(false);
  const [showAllObjectives, setShowAllObjectives] = useState(false);

  const updateValue = <K extends keyof typeof values>(
    key: K,
    value: (typeof values)[K],
  ) => {
    onChange({
      ...values,
      [key]: value,
    });
  };

  const toggleArrayValue = (
    key: 'domains' | 'languages' | 'objectives',
    value: string,
    checked: boolean,
  ) => {
    const currentValues = values[key];

    updateValue(
      key,
      checked
        ? [...currentValues, value]
        : currentValues.filter((item) => item !== value),
    );
  };

  const clearFilters = () => {
    onChange({
      keyword: '',
      domains: [],
      country: 'all',
      sector: 'all',
      languages: [],
      targetCountry: 'all',
      objectives: [],
      verifiedOnly: false,
    });
  };

  const renderCheckboxList = (
    options: ExpertFilterOption[],
    selectedValues: string[],
    onToggle: (value: string, checked: boolean) => void,
  ) => (
    <div className="flex flex-col gap-3">
      {options.map((option) => (
        <CheckboxField
          key={option.value}
          label={option.label}
          count={option.count}
          checked={selectedValues.includes(option.value)}
          onChange={(checked) => onToggle(option.value, checked)}
        />
      ))}
    </div>
  );

  const renderShowMore = (
    expanded: boolean,
    onClick: () => void,
    remaining: number,
    label: string,
  ) => (
    <AppButton
      type="button"
      variant="link"
      size="sm"
      onClick={onClick}
    >
      {expanded ? 'Voir moins' : `Voir les ${remaining} ${label}`}
    </AppButton>
  );

  const domainsToShow = showAllDomains
    ? data.domains
    : data.domains.slice(0, INITIAL_VISIBLE_COUNT);

  const languagesToShow = showAllLanguages
    ? data.languages
    : data.languages.slice(0, 6);

  const objectivesToShow = showAllObjectives
    ? data.objectives
    : data.objectives.slice(0, 4);

  return (
    <WhiteCard
      showHeader={false}
      padding="md"
      className={cn(
        'w-full min-w-0 rounded-2xl',
        'border border-[#DCE3ED]',
        'bg-white shadow-sm',
        'dark:border-gray-700 dark:bg-gray-900',
        className,
      )}
    >
      <div className="flex flex-col gap-8">

        {/* HEADER */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex min-w-0 items-center gap-3">
            <Filter
              size={20}
              strokeWidth={1.8}
              className="shrink-0 text-[#171F45] dark:text-white"
            />

            <h3 className="text-lg font-bold text-[#171F45] dark:text-white">
              {data.title}
            </h3>
          </div>

          <AppButton
            type="button"
            variant="link"
            size="sm"
            onClick={clearFilters}
          >
            Tout effacer
          </AppButton>
        </div>

        {/* MOTS-CLÉS */}
        <div className="flex flex-col gap-4">
          <FilterHeading
            icon={<Search size={17} />}
            title="Mots-clés"
          />

          <AppSearch
            value={values.keyword}
            onChange={(value) => updateValue('keyword', value)}
            placeholder={data.searchPlaceholder}
            fullWidth
          />
        </div>

        {/* DOMAINE D'EXPERTISE */}
        <div className="flex flex-col gap-5">
          <FilterHeading
            icon={<Target size={18} />}
            title="Domaine d'expertise"
          />

          {renderCheckboxList(
            domainsToShow,
            values.domains,
            (value, checked) =>
              toggleArrayValue('domains', value, checked),
          )}

          {data.domains.length > INITIAL_VISIBLE_COUNT &&
            renderShowMore(
              showAllDomains,
              () => setShowAllDomains((previous) => !previous),
              data.domains.length - INITIAL_VISIBLE_COUNT,
              'domaines',
            )}
        </div>

        {/* PAYS */}
        <div className="flex flex-col gap-4">
          <FilterHeading
            icon={<Globe size={18} />}
            title="Pays"
          />

          <SelectField
            id="expert-country"
            value={values.country}
            onChange={(event) =>
              updateValue('country', event.target.value)
            }
            options={[
              { value: 'all', label: data.countryPlaceholder },
              ...data.countries,
            ]}
          />
        </div>

        {/* SECTEUR D'ACTIVITÉ */}
        <div className="flex flex-col gap-4">
          <FilterHeading
            icon={<Layers size={18} />}
            title="Secteur d'activité"
          />

          <SelectField
            id="expert-sector"
            value={values.sector}
            onChange={(event) =>
              updateValue('sector', event.target.value)
            }
            options={[
              { value: 'all', label: data.sectorPlaceholder },
              ...data.sectors,
            ]}
          />
        </div>

        {/* LANGUES */}
        <div className="flex flex-col gap-5">
          <FilterHeading
            icon={<Languages size={18} />}
            title="Langues"
          />

          {renderCheckboxList(
            languagesToShow,
            values.languages,
            (value, checked) =>
              toggleArrayValue('languages', value, checked),
          )}

          {data.languages.length > 6 &&
            renderShowMore(
              showAllLanguages,
              () => setShowAllLanguages((previous) => !previous),
              data.languages.length - 6,
              'langues',
            )}
        </div>

        {/* PAYS CIBLÉS */}
        <div className="flex flex-col gap-4">
          <FilterHeading
            icon={<Flag size={18} />}
            title="Pays ciblés"
          />

          <SelectField
            id="expert-target-country"
            value={values.targetCountry}
            onChange={(event) =>
              updateValue('targetCountry', event.target.value)
            }
            options={[
              {
                value: 'all',
                label: data.targetCountryPlaceholder,
              },
              ...data.targetCountries,
            ]}
          />
        </div>

        {/* OBJECTIFS */}
        <div className="flex flex-col gap-5">
          <FilterHeading
            icon={<Target size={18} />}
            title="Ce que l'expert cherche"
          />

          {renderCheckboxList(
            objectivesToShow,
            values.objectives,
            (value, checked) =>
              toggleArrayValue('objectives', value, checked),
          )}

          {data.objectives.length > 4 &&
            renderShowMore(
              showAllObjectives,
              () => setShowAllObjectives((previous) => !previous),
              data.objectives.length - 4,
              'objectifs',
            )}
        </div>

        {/* VÉRIFICATION */}
        <div className="flex flex-col gap-5">
          <FilterHeading
            icon={<ShieldCheck size={18} />}
            title="Vérification"
          />

          <CheckboxField
            label={data.verification.label}
            count={data.verification.count}
            checked={values.verifiedOnly}
            onChange={(checked) =>
              updateValue('verifiedOnly', checked)
            }
          />
        </div>

      </div>
    </WhiteCard>
  );
}

interface FilterHeadingProps {
  icon: ReactNode;
  title: string;
}

function FilterHeading({ icon, title }: FilterHeadingProps) {
  return (
    <div className="flex items-center gap-2.5">
      <span className="flex shrink-0 items-center justify-center text-[#34749C] dark:text-blue-400">
        {icon}
      </span>

      <h4
        className={cn(
          'text-sm font-bold uppercase tracking-[0.12em]',
          'text-[#64748B] dark:text-gray-300',
        )}
      >
        {title}
      </h4>
    </div>
  );
}
