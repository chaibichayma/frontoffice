import { useState } from 'react';

import {
  SlidersHorizontal,
  Search,
  Target,
  Globe,
  Layers,
  Languages,
  Flag,
  ShieldCheck,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';

import { cn } from '@/lib/utils';

import { WhiteCard } from '../../../components/common/whitecard';
import { AppButton } from '../../../components/common/appbutton';
import { AppSearch } from '../../../components/common/appsearch';
import { SelectField } from '../../../components/common/selectfield';

import type {
  ExpertFiltersProps,
  ExpertFilterOption,
} from '../types/expert-filters.types';
import { CheckboxField } from '../../../components/common/checkbox-field';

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
  ) => {
    const currentValues = values[key];

    updateValue(
      key,
      currentValues.includes(value)
        ? currentValues.filter((item) => item !== value)
        : [...currentValues, value],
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
    onToggle: (value: string) => void,
  ) => {
    return (
      <div className="flex flex-col gap-3">
        {options.map((option) => (
          <div
            key={option.value}
            className="flex min-w-0 items-center justify-between gap-3"
          >
            <div className="min-w-0 flex-1">
              <CheckboxField
                label={option.label}
                checked={selectedValues.includes(option.value)}
                onChange={() => onToggle(option.value)}
              />
            </div>

            {option.count !== undefined && (
              <span className="shrink-0 text-base font-medium text-[#64748B] dark:text-gray-400 sm:text-lg">
                {option.count}
              </span>
            )}
          </div>
        ))}
      </div>
    );
  };

  const renderShowMore = (
    expanded: boolean,
    onClick: () => void,
    remaining: number,
    label: string,
  ) => (
    <button
      type="button"
      onClick={onClick}
      className="mt-4 inline-flex items-center gap-2 text-base font-bold text-[#34749C] transition-colors hover:text-[#234B6D] dark:text-blue-300 dark:hover:text-blue-200"
    >
      {expanded ? 'Voir moins' : `Voir les ${remaining} ${label}`}
      {expanded ? (
        <ChevronUp size={17} />
      ) : (
        <ChevronDown size={17} />
      )}
    </button>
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
      padding="md"
      showHeader={false}
      className={cn(
        'w-full min-w-0 rounded-2xl border border-[#E1E6F0]',
        'bg-white dark:border-gray-700 dark:bg-gray-900',
        className,
      )}
    >
      {/* HEADER */}
      <div className="mb-6 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <SlidersHorizontal
            size={21}
            className="shrink-0 text-[#171F45] dark:text-white"
          />

          <h3 className="text-lg font-extrabold text-[#171F45] dark:text-white sm:text-xl">
            {data.title}
          </h3>
        </div>

        <AppButton
          variant="link"
          size="sm"
          onClick={clearFilters}
          className="shrink-0 !px-0"
        >
          Tout effacer
        </AppButton>
      </div>

      {/* MOTS-CLÉS */}
      <div className="mb-8">
        <FilterHeading
          icon={<Search size={17} />}
          title="Mots-clés"
        />

        <AppSearch
          value={values.keyword}
          onChange={(value) => updateValue('keyword', value)}
          placeholder={data.searchPlaceholder}
          className="mt-4"
        />
      </div>

      {/* DOMAINE D'EXPERTISE */}
      <div className="mb-8">
        <FilterHeading
          icon={<Target size={18} />}
          title="Domaine d'expertise"
        />

        <div className="mt-5">
          {renderCheckboxList(
            domainsToShow,
            values.domains,
            (value) => toggleArrayValue('domains', value),
          )}
        </div>

        {data.domains.length > INITIAL_VISIBLE_COUNT &&
          renderShowMore(
            showAllDomains,
            () => setShowAllDomains(!showAllDomains),
            data.domains.length - INITIAL_VISIBLE_COUNT,
            'domaines',
          )}
      </div>

      {/* PAYS */}
      <div className="mb-8">
        <FilterHeading
          icon={<Globe size={18} />}
          title="Pays"
        />

        <div className="mt-4">
          <SelectField
            id="expert-country"
            value={values.country}
            onChange={(event) => updateValue('country', event.target.value)}
            options={[
              { value: 'all', label: data.countryPlaceholder },
              ...data.countries,
            ]}
            containerClassName="gap-0"
            className="min-h-[52px]"
          />
        </div>
      </div>

      {/* SECTEUR D'ACTIVITÉ */}
      <div className="mb-8">
        <FilterHeading
          icon={<Layers size={18} />}
          title="Secteur d'activité"
        />

        <div className="mt-4">
          <SelectField
            id="expert-sector"
            value={values.sector}
            onChange={(event) => updateValue('sector', event.target.value)}
            options={[
              { value: 'all', label: data.sectorPlaceholder },
              ...data.sectors,
            ]}
            containerClassName="gap-0"
            className="min-h-[52px]"
          />
        </div>
      </div>

      {/* LANGUES */}
      <div className="mb-8">
        <FilterHeading
          icon={<Languages size={18} />}
          title="Langues"
        />

        <div className="mt-5">
          {renderCheckboxList(
            languagesToShow,
            values.languages,
            (value) => toggleArrayValue('languages', value),
          )}
        </div>

        {data.languages.length > 6 &&
          renderShowMore(
            showAllLanguages,
            () => setShowAllLanguages(!showAllLanguages),
            data.languages.length - 6,
            'langues',
          )}
      </div>

      {/* PAYS CIBLES */}
      <div className="mb-8">
        <FilterHeading
          icon={<Flag size={18} />}
          title="Pays ciblés"
        />

        <div className="mt-4">
          <SelectField
            id="expert-target-country"
            value={values.targetCountry}
            onChange={(event) =>
              updateValue('targetCountry', event.target.value)
            }
            options={[
              { value: 'all', label: data.targetCountryPlaceholder },
              ...data.targetCountries,
            ]}
            containerClassName="gap-0"
            className="min-h-[52px]"
          />
        </div>
      </div>

      {/* CE QUE L'EXPERT CHERCHE */}
      <div className="mb-8">
        <FilterHeading
          icon={<Target size={18} />}
          title="Ce que l'expert cherche"
        />

        <div className="mt-5">
          {renderCheckboxList(
            objectivesToShow,
            values.objectives,
            (value) => toggleArrayValue('objectives', value),
          )}
        </div>

        {data.objectives.length > 4 &&
          renderShowMore(
            showAllObjectives,
            () => setShowAllObjectives(!showAllObjectives),
            data.objectives.length - 4,
            'objectifs',
          )}
      </div>

      {/* VÉRIFICATION */}
      <div>
        <FilterHeading
          icon={<ShieldCheck size={18} />}
          title="Vérification"
        />

        <div className="mt-5 flex items-center justify-between gap-3">
          <div className="min-w-0 flex-1">
            <CheckboxField
              label={data.verification.label}
              checked={values.verifiedOnly}
              onChange={(checked) =>
                updateValue('verifiedOnly', checked)
              }
            />
          </div>

          <span className="shrink-0 text-base font-medium text-[#64748B] dark:text-gray-400 sm:text-lg">
            {data.verification.count}
          </span>
        </div>
      </div>
    </WhiteCard>
  );
}

interface FilterHeadingProps {
  icon: React.ReactNode;
  title: string;
}

function FilterHeading({ icon, title }: FilterHeadingProps) {
  return (
    <div className="flex items-center gap-2.5 text-[#64748B] dark:text-gray-300">
      <span className="shrink-0 text-[#34749C] dark:text-blue-300">
        {icon}
      </span>

      <h4 className="text-sm font-extrabold uppercase tracking-[0.12em] sm:text-base">
        {title}
      </h4>
    </div>
  );
}