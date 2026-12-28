import { useState } from 'react';

import {
  Filter,
  Tag,
  Globe,
  Layers,
} from 'lucide-react';

import { cn } from '@/lib/utils';

import { WhiteCard } from '../../../components/common/whitecard';
import { AppButton } from '../../../components/common/appbutton';
import { AppSearch } from '../../../components/common/appsearch';
import { SelectField } from '../../../components/common/selectfield';

import { marketplaceFiltersData } from '../data/marketplace-filters.data';

import type { MarketplaceFilterValues } from '../types/marketplace-filters.types';
import { CheckboxField } from '../../../components/common/checkbox-field';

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
    updateFilters(initialFilters);
  };

  return (
    <WhiteCard
      padding="md"
      showHeader={false}
      className={cn('w-full', className)}
      contentClassName="space-y-7 sm:space-y-8"
    >
      {/* FILTER HEADER */}
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <Filter
            size={22}
            strokeWidth={2}
            className="text-[#344054] dark:text-gray-200"
          />

          <h2 className="text-xl font-bold text-[#171F45] dark:text-white sm:text-2xl">
            {data.title}
          </h2>
        </div>

        <AppButton
          type="button"
          variant="link"
          size="md"
          onClick={handleReset}
          className="shrink-0 text-base font-semibold text-[#35658E] hover:text-[#293B70] sm:text-lg"
        >
          Tout effacer
        </AppButton>
      </div>

      {/* KEYWORDS */}
      <div className="space-y-3">
        <div className="flex items-center gap-3">
          <Filter
            size={18}
            className="text-[#35658E] dark:text-blue-300"
          />

          <h3 className="text-sm font-extrabold tracking-[0.12em] text-[#64748B] dark:text-gray-300 sm:text-base">
            {data.keywordLabel}
          </h3>
        </div>

        <AppSearch
          value={filters.keyword}
          onChange={(keyword) =>
            updateFilters({ ...filters, keyword })
          }
          placeholder={data.keywordPlaceholder}
          className="min-h-[52px]"
          inputClassName="text-base sm:text-lg"
        />
      </div>

      {/* TYPE */}
      <div className="space-y-4">
        <div className="flex items-center gap-3">
          <Tag
            size={18}
            className="text-[#35658E] dark:text-blue-300"
          />

          <h3 className="text-sm font-extrabold tracking-[0.12em] text-[#64748B] dark:text-gray-300 sm:text-base">
            {data.typeLabel}
          </h3>
        </div>

        <div className="space-y-3 pl-1">
          {data.typeOptions.map((option) => (
            <div
              key={option.value}
              className="flex items-center justify-between gap-3"
            >
              <CheckboxField
                id={`marketplace-type-${option.value}`}
                label={option.label}
                checked={filters.types.includes(option.value)}
                onChange={(checked) =>
                  handleTypeChange(option.value, checked)
                }
                className="min-w-0"
                labelClassName="text-base sm:text-lg"
              />

              <span className="shrink-0 text-base font-medium text-[#64748B] dark:text-gray-400 sm:text-lg">
                {option.count.toLocaleString('fr-FR')}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* COUNTRY */}
      <div className="space-y-4">
        <div className="flex items-center gap-3">
          <Globe
            size={19}
            className="text-[#35658E] dark:text-blue-300"
          />

          <h3 className="text-sm font-extrabold tracking-[0.12em] text-[#64748B] dark:text-gray-300 sm:text-base">
            {data.countryLabel}
          </h3>
        </div>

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
          containerClassName="gap-0"
          className="min-h-[52px]"
          selectClassName="text-base font-medium sm:text-lg"
        />
      </div>

      {/* SECTOR */}
      <div className="space-y-4">
        <div className="flex items-center gap-3">
          <Layers
            size={19}
            className="text-[#35658E] dark:text-blue-300"
          />

          <h3 className="text-sm font-extrabold tracking-[0.12em] text-[#64748B] dark:text-gray-300 sm:text-base">
            {data.sectorLabel}
          </h3>
        </div>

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
          containerClassName="gap-0"
          className="min-h-[52px]"
          selectClassName="text-base font-medium sm:text-lg"
        />
      </div>
    </WhiteCard>
  );
}