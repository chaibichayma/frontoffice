import { useState } from 'react';
import {
  Building2,
  Filter,
  Globe,
  Layers3,
  Search,
  ShieldCheck,
  Users,
} from 'lucide-react';

import { cn } from '@/lib/utils';

import { WhiteCard } from '../../../components/common/whitecard';
import { AppButton } from '../../../components/common/appbutton';
import { AppSearch } from '../../../components/common/appsearch';
import { SelectField } from '../../../components/common/selectfield';

import type {
  StructureFiltersData,
  StructureFiltersValues,
} from '../types/structure-filters.types';
import { CheckboxField } from '../../../components/common/checkbox-field';

interface StructureFiltersProps {
  data: StructureFiltersData;
  values: StructureFiltersValues;
  onChange: (values: StructureFiltersValues) => void;
  className?: string;
}

export function StructureFilters({
  data,
  values,
  onChange,
  className,
}: StructureFiltersProps) {
  const [showAllSubTypes, setShowAllSubTypes] = useState(false);
  const [showAllSectors, setShowAllSectors] = useState(false);

  const updateField = <K extends keyof StructureFiltersValues>(
    field: K,
    value: StructureFiltersValues[K],
  ) => {
    onChange({ ...values, [field]: value });
  };

  const toggleArrayValue = (
    field: 'types' | 'subTypes' | 'sectors',
    value: string,
    checked: boolean,
  ) => {
    const current = values[field];

    updateField(
      field,
      checked
        ? [...current, value]
        : current.filter((item) => item !== value),
    );
  };

  const clearFilters = () => {
    onChange({
      keyword: '',
      types: [],
      subTypes: [],
      country: 'all',
      sectors: [],
      size: 'all',
      verifiedOnly: false,
    });
  };

  const visibleSubTypes = showAllSubTypes
    ? data.subTypes
    : data.subTypes.slice(0, data.initialVisibleSubTypes);

  const visibleSectors = showAllSectors
    ? data.sectors
    : data.sectors.slice(0, data.initialVisibleSectors);

  const sectionTitle =
    'flex items-center gap-2 text-sm font-extrabold uppercase tracking-wider text-[#64748B] dark:text-gray-300';

  const iconClass = 'size-[18px] shrink-0 text-[#34749C] dark:text-blue-400';

  const renderOptions = (
    options: typeof data.types,
    field: 'types' | 'subTypes' | 'sectors',
  ) =>
    options.map((option) => (
      <div
        key={option.value}
        className="flex items-center justify-between gap-3"
      >
        <CheckboxField
          label={option.label}
          checked={values[field].includes(option.value)}
          onChange={(checked) =>
            toggleArrayValue(field, option.value, checked)
          }
          className="min-w-0 flex-1"
        />

        <span className="shrink-0 text-base font-medium text-[#64748B] dark:text-gray-400">
          {option.count.toLocaleString('fr-FR')}
        </span>
      </div>
    ));

  return (
    <WhiteCard
      showHeader={false}
      padding="md"
      className={cn(
        'w-full min-w-0 rounded-2xl border border-[#DCE3ED]',
        'bg-white shadow-sm dark:border-gray-700 dark:bg-gray-900',
        className,
      )}
    >
      <div className="flex flex-col gap-7">
        {/* HEADER */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-3">
            <Filter size={20} className="text-[#171F45] dark:text-white" />
            <h2 className="text-lg font-extrabold text-[#171F45] dark:text-white">
              Filtres
            </h2>
          </div>

          <AppButton
            variant="ghost"
            size="sm"
            onClick={clearFilters}
            className="shrink-0 !px-1 text-[#34729F]"
          >
            Tout effacer
          </AppButton>
        </div>

        {/* KEYWORDS */}
        <div className="flex flex-col gap-3">
          <h3 className={sectionTitle}>
            <Search className={iconClass} />
            Mots-clés
          </h3>

          <AppSearch
            placeholder="Nom, activité, pays..."
            value={values.keyword}
            onChange={(value) => updateField('keyword', value)}
            fullWidth
            className="w-full"
          />
        </div>

        {/* TYPES */}
        <div className="flex flex-col gap-4">
          <h3 className={sectionTitle}>
            <Building2 className={iconClass} />
            Type de structure
          </h3>

          <div className="flex flex-col gap-3">
            {renderOptions(data.types, 'types')}
          </div>
        </div>

        {/* SUBTYPES */}
        <div className="flex flex-col gap-4">
          <h3 className={sectionTitle}>
            <Layers3 className={iconClass} />
            Sous-type
          </h3>

          <div className="flex flex-col gap-3">
            {renderOptions(visibleSubTypes, 'subTypes')}
          </div>

          {data.subTypes.length > data.initialVisibleSubTypes && (
            <button
              type="button"
              onClick={() => setShowAllSubTypes((previous) => !previous)}
              className="self-start text-sm font-bold text-[#34729F] hover:underline dark:text-blue-400"
            >
              {showAllSubTypes
                ? 'Voir moins'
                : `Voir les ${data.subTypes.length - data.initialVisibleSubTypes} autres sous-types`}
            </button>
          )}
        </div>

        {/* COUNTRY */}
        <div className="flex flex-col gap-3">
          <h3 className={sectionTitle}>
            <Globe className={iconClass} />
            Pays
          </h3>

          <SelectField
            id="structure-country"
            aria-label="Filtrer par pays"
            value={values.country}
            onChange={(event) => updateField('country', event.target.value)}
            options={data.countries}
            containerClassName="gap-0"
            className="min-h-12"
            selectClassName="text-base"
          />
        </div>

        {/* SECTORS */}
        <div className="flex flex-col gap-4">
          <h3 className={sectionTitle}>
            <Layers3 className={iconClass} />
            Secteur d'activité
          </h3>

          <div className="flex flex-col gap-3">
            {renderOptions(visibleSectors, 'sectors')}
          </div>

          {data.sectors.length > data.initialVisibleSectors && (
            <button
              type="button"
              onClick={() => setShowAllSectors((previous) => !previous)}
              className="self-start text-sm font-bold text-[#34729F] hover:underline dark:text-blue-400"
            >
              {showAllSectors
                ? 'Voir moins'
                : `Voir les ${data.sectors.length - data.initialVisibleSectors} secteurs`}
            </button>
          )}
        </div>

        {/* SIZE */}
        <div className="flex flex-col gap-3">
          <h3 className={sectionTitle}>
            <Users className={iconClass} />
            Taille
          </h3>

          <SelectField
            id="structure-size"
            aria-label="Filtrer par taille"
            value={values.size}
            onChange={(event) => updateField('size', event.target.value)}
            options={data.sizes}
            containerClassName="gap-0"
            className="min-h-12"
            selectClassName="text-base"
          />
        </div>

        {/* VERIFICATION */}
        <div className="flex flex-col gap-4">
          <h3 className={sectionTitle}>
            <ShieldCheck className={iconClass} />
            Vérification
          </h3>

          <div className="flex items-center justify-between gap-3">
            <CheckboxField
              label="Vérifiés uniquement"
              checked={values.verifiedOnly}
              onChange={(checked) => updateField('verifiedOnly', checked)}
              className="min-w-0 flex-1"
            />

            <span className="shrink-0 text-base font-medium text-[#64748B] dark:text-gray-400">
              {data.verifiedCount.toLocaleString('fr-FR')}
            </span>
          </div>
        </div>
      </div>
    </WhiteCard>
  );
}