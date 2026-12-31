
import { useState, type ReactNode } from 'react';

import {
  Filter,
  Search,
  Tag,
  Globe,
  Layers,
} from 'lucide-react';

import { cn } from '@/lib/utils';

import { WhiteCard } from '../../../components/common/whitecard';
import { AppButton } from '../../../components/common/appbutton';
import { AppSearch } from '../../../components/common/appsearch';
import { SelectField } from '../../../components/common/selectfield';
import { CheckboxField } from '../../../components/common/checkbox-field';

import { marketplaceFiltersData } from '../data/marketplace-filters.data';

import type {
  MarketplaceFilterValues,
} from '../types/marketplace-filters.types';

interface MarketplaceFiltersProps {
  className?: string;
  onFiltersChange?: (filters: MarketplaceFilterValues) => void;
}

const initialFilters: MarketplaceFilterValues = {
  keyword: '',
  types: [],
  country: '',
  sector: '',
};

export function MarketplaceFilters({
  className,
  onFiltersChange,
}: MarketplaceFiltersProps) {
  const [filters, setFilters] =
    useState<MarketplaceFilterValues>(initialFilters);

  const data = marketplaceFiltersData;

  const updateFilters = (updatedFilters: MarketplaceFilterValues) => {
    setFilters(updatedFilters);
    onFiltersChange?.(updatedFilters);
  };

  const handleTypeChange = (type: string, checked: boolean) => {
    const updatedTypes = checked
      ? [...filters.types, type]
      : filters.types.filter((item) => item !== type);

    updateFilters({
      ...filters,
      types: updatedTypes,
    });
  };

  const handleReset = () => {
    updateFilters({
      keyword: '',
      types: [],
      country: '',
      sector: '',
    });
  };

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

            <h2 className="text-lg font-bold text-[#171F45] dark:text-white">
              {data.title}
            </h2>
          </div>

          <AppButton
            type="button"
            variant="link"
            size="sm"
            onClick={handleReset}
          >
            Tout effacer
          </AppButton>
        </div>

        {/* MOTS-CLÉS */}
        <div className="flex flex-col gap-4">
          <FilterHeading
            icon={<Search size={17} />}
            title={data.keywordLabel}
          />

          <AppSearch
            value={filters.keyword}
            onChange={(keyword) =>
              updateFilters({ ...filters, keyword })
            }
            placeholder={data.keywordPlaceholder}
            fullWidth
          />
        </div>

        {/* TYPE */}
        <div className="flex flex-col gap-5">
          <FilterHeading
            icon={<Tag size={18} />}
            title={data.typeLabel}
          />

          <div className="flex flex-col gap-3">
            {data.typeOptions.map((option) => (
              <CheckboxField
                key={option.value}
                id={`marketplace-type-${option.value}`}
                label={option.label}
                count={option.count.toLocaleString('fr-FR')}
                checked={filters.types.includes(option.value)}
                onChange={(checked) =>
                  handleTypeChange(option.value, checked)
                }
              />
            ))}
          </div>
        </div>

        {/* PAYS */}
        <div className="flex flex-col gap-4">
          <FilterHeading
            icon={<Globe size={18} />}
            title={data.countryLabel}
          />

          <SelectField
            id="marketplace-country"
            value={filters.country}
            onChange={(event) =>
              updateFilters({
                ...filters,
                country: event.target.value,
              })
            }
            options={data.countries}
            placeholder={data.countryPlaceholder}
          />
        </div>

        {/* SECTEUR D'ACTIVITÉ */}
        <div className="flex flex-col gap-4">
          <FilterHeading
            icon={<Layers size={18} />}
            title={data.sectorLabel}
          />

          <SelectField
            id="marketplace-sector"
            value={filters.sector}
            onChange={(event) =>
              updateFilters({
                ...filters,
                sector: event.target.value,
              })
            }
            options={data.sectors}
            placeholder={data.sectorPlaceholder}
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

      <h3
        className={cn(
          'text-sm font-bold uppercase tracking-[0.12em]',
          'text-[#64748B] dark:text-gray-300',
        )}
      >
        {title}
      </h3>
    </div>
  );
}
