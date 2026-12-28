
import { useState, type FormEvent } from 'react';
import { cn } from '@/lib/utils';

import type {
  HomeSearchFiltersData,
  HomeSearchFiltersValues,
} from '../types/home-search.types';

import { WhiteCard } from '../../../components/common/whitecard';
import { AppSearch } from '../../../components/common/appsearch';
import { SelectField } from '../../../components/common/selectfield';
import { AppButton } from '../../../components/common/appbutton';

interface HomeSearchFiltersProps {
  data: HomeSearchFiltersData;
  onSearch: (values: HomeSearchFiltersValues) => void;
  className?: string;
}

export function HomeSearchFilters({
  data,
  onSearch,
  className,
}: HomeSearchFiltersProps) {
  const [query, setQuery] = useState('');
  const [type, setType] = useState('all');
  const [country, setCountry] = useState('all');
  const [sector, setSector] = useState('all');

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    onSearch({
      query: query.trim(),
      type,
      country,
      sector,
    });
  };

  return (
    <div
      className={cn(
        'relative z-20 -mt-20 w-full px-4 sm:-mt-24 sm:px-6 lg:px-8',
        className,
      )}
    >
      <div className="mx-auto w-full max-w-[1440px]">
        <WhiteCard
          padding="none"
          className="rounded-2xl border-0 shadow-[0_12px_35px_rgba(15,23,42,0.12)]"
        >
          <form
            onSubmit={handleSubmit}
            className="grid grid-cols-1 items-end gap-4 p-4 sm:grid-cols-2 sm:p-6 lg:grid-cols-6 lg:gap-4 lg:p-7"
          >
            {/* SEARCH */}
            <div className="min-w-0 lg:col-span-2">
              <label className="mb-2 block text-base font-bold text-[#344054] dark:text-gray-200">
                Que cherchez-vous ?
              </label>

              <AppSearch
                value={query}
                onChange={setQuery}
                placeholder="Nom, activité, mot-clé..."
                className="min-h-[48px] sm:min-h-[60px]"
                inputClassName="text-base sm:text-lg"
              />
            </div>

            {/* TYPE */}
            <SelectField
              label="Type"
              value={type}
              onChange={(event) => setType(event.target.value)}
              options={data.types ?? []}
              placeholder="Tous les contenus"
              containerClassName="gap-2"
              labelClassName="!text-base sm:!text-lg"
              selectClassName="!text-base sm:!text-lg !font-medium"
            />

            {/* COUNTRY */}
            <SelectField
              label="Pays"
              value={country}
              onChange={(event) => setCountry(event.target.value)}
              options={data.countries ?? []}
              placeholder="Tous les pays"
              containerClassName="gap-2"
              labelClassName="!text-base sm:!text-lg"
              selectClassName="!text-base sm:!text-lg !font-medium"
            />

            {/* SECTOR */}
            <SelectField
              label="Secteur"
              value={sector}
              onChange={(event) => setSector(event.target.value)}
              options={data.sectors ?? []}
              placeholder="Tous les secteurs"
              containerClassName="gap-2"
              labelClassName="!text-base sm:!text-lg"
              selectClassName="!text-base sm:!text-lg !font-medium"
            />

            {/* SEARCH BUTTON */}
            <div className="min-w-0">
              <AppButton
                type="submit"
                variant="success"
                size="lg"
                fullWidth
                className="min-h-[48px] rounded-lg px-4 text-base sm:min-h-[60px] sm:text-lg"
              >
                Rechercher
              </AppButton>
            </div>
          </form>
        </WhiteCard>
      </div>
    </div>
  );
}
