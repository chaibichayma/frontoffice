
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
import { CheckboxField } from '../../../components/common/checkbox-field';

import type {
  StructureFiltersData,
  StructureFiltersValues,
} from '../types/structure-filters.types';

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

  // SECTION TITLE
  const sectionTitle =
    'flex items-center gap-2.5 text-sm font-bold uppercase tracking-[0.12em] text-[#64748B] dark:text-gray-300';

  const iconClass =
    'size-[17px] shrink-0 text-[#34749C] dark:text-blue-400';

  // CHECKBOX OPTIONS
  const renderOptions = (
    options: typeof data.types,
    field: 'types' | 'subTypes' | 'sectors',
  ) =>
    options.map((option) => (
      <CheckboxField
        key={option.value}
        label={option.label}
        count={option.count.toLocaleString('fr-FR')}
        checked={values[field].includes(option.value)}
        onChange={(checked) =>
          toggleArrayValue(field, option.value, checked)
        }
        
      />
    ));

  // SEE MORE BUTTON
  const seeMoreClass =
    'self-start text-base font-bold text-[#34729F] transition-colors hover:text-[#29346F] hover:underline dark:text-blue-400 dark:hover:text-blue-300';

  return (
    <WhiteCard
      showHeader={false}
      padding="md"
      className={cn(
        'w-full min-w-0 rounded-2xl',
        'border border-[#DCE3ED]',
        'bg-white shadow-sm',
        'dark:border-gray-700 dark:bg-[#1F2937]',
        className,
      )}
    >
      <div className="flex flex-col gap-7 sm:gap-8">

        {/* HEADER */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-3">
            <Filter
              size={19}
              strokeWidth={1.8}
              className="shrink-0 text-[#171F45] dark:text-white"
            />

            <h2 className="text-lg font-bold text-[#171F45] dark:text-white">
              Filtres
            </h2>
          </div>

          <AppButton
            variant="link"
            label="Tout effacer"
            size="sm"
            onClick={clearFilters}
          />
        </div>

        {/* KEYWORDS */}
        <div className="flex min-w-0 flex-col gap-3">
          <h3 className={sectionTitle}>
            <Search className={iconClass} />
            Mots-clés
          </h3>

          <AppSearch
            placeholder="Nom, activité, pays..."
            value={values.keyword}
            onChange={(value) => updateField('keyword', value)}
            fullWidth
          />
        </div>

        {/* TYPES */}
        <div className="flex flex-col gap-5">
          <h3 className={sectionTitle}>
            <Building2 className={iconClass} />
            Type de structure
          </h3>

          <div className="flex flex-col gap-4">
            {renderOptions(data.types, 'types')}
          </div>
        </div>

        {/* SUBTYPES */}
        <div className="flex flex-col gap-5">
          <h3 className={sectionTitle}>
            <Layers3 className={iconClass} />
            Sous-type
          </h3>

          <div className="flex flex-col gap-4">
            {renderOptions(visibleSubTypes, 'subTypes')}
          </div>

          {data.subTypes.length > data.initialVisibleSubTypes && (
            <button
              type="button"
              onClick={() =>
                setShowAllSubTypes((previous) => !previous)
              }
              className={seeMoreClass}
            >
              {showAllSubTypes
                ? 'Voir moins'
                : `Voir les ${data.subTypes.length - data.initialVisibleSubTypes} autres sous-types`}
            </button>
          )}
        </div>

        {/* COUNTRY */}
        <div className="flex flex-col gap-4">
          <h3 className={sectionTitle}>
            <Globe className={iconClass} />
            Pays
          </h3>

          <SelectField
            id="structure-country"
            aria-label="Filtrer par pays"
            value={values.country}
            onChange={(event) =>
              updateField('country', event.target.value)
            }
            options={data.countries}
          />
        </div>

        {/* SECTORS */}
        <div className="flex flex-col gap-5">
          <h3 className={sectionTitle}>
            <Layers3 className={iconClass} />
            Secteur d'activité
          </h3>

          <div className="flex flex-col gap-4">
            {renderOptions(visibleSectors, 'sectors')}
          </div>

          {data.sectors.length > data.initialVisibleSectors && (
            <AppButton
  type="button"
  variant="link"
  size="sm"
  onClick={() => setShowAllSectors((previous) => !previous)}
  className={cn(
    'hover:!underline dark:!text-blue-400',
    seeMoreClass,
  )}
>
  {showAllSectors
    ? 'Voir moins'
    : `Voir les ${data.sectors.length - data.initialVisibleSectors} secteurs`}
</AppButton>
          )}
        </div>

        {/* SIZE */}
        <div className="flex flex-col gap-4">
          <h3 className={sectionTitle}>
            <Users className={iconClass} />
            Taille
          </h3>

          <SelectField
            id="structure-size"
            aria-label="Filtrer par taille"
            value={values.size}
            onChange={(event) =>
              updateField('size', event.target.value)
            }
            options={data.sizes}
          />
        </div>

        {/* VERIFICATION */}
        <div className="flex flex-col gap-5">
          <h3 className={sectionTitle}>
            <ShieldCheck className={iconClass} />
            Vérification
          </h3>

          <CheckboxField
            label="Vérifiés uniquement"
            count={data.verifiedCount.toLocaleString('fr-FR')}
            checked={values.verifiedOnly}
            onChange={(checked) =>
              updateField('verifiedOnly', checked)
            }
          />
        </div>

      </div>
    </WhiteCard>
  );
}
