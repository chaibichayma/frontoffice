import { useState } from 'react';
import { List } from 'lucide-react';

import { cn } from '@/lib/utils';

import { Header } from '../../../layouts/demo1/components/header';
import { MainNavbar } from '../../../layouts/demo1/components/main-navbar';
import { Footer } from '../../../layouts/demo1/components/footer';

import { Container } from '../../../components/common/container';
import { PageHeader } from '../../../components/common/pageheader';
import { SelectField } from '../../../components/common/selectfield';

import { StructureFilters } from '../components/structure-filters';

import { structuresPageData } from '../data/structures.data';
import { structureFiltersData } from '../data/structure-filters.data';

import type { StructureFiltersValues } from '../types/structure-filters.types';
import { StructureMembershipBanner } from '../components/structure-membership-banner';
import { StructureResultSection } from '../components/structure-result-section';
import { structureResultsData } from '../data/structure-results.data';

const initialFilters: StructureFiltersValues = {
  keyword: '',
  types: [],
  subTypes: [],
  country: 'all',
  sectors: [],
  size: 'all',
  verifiedOnly: false,
};

export function StructuresPage() {
  const [sortBy, setSortBy] = useState('recent');
  const [filters, setFilters] =
    useState<StructureFiltersValues>(initialFilters);

  const data = structuresPageData;

  return (
    <div className="flex min-h-screen w-full flex-col overflow-x-hidden bg-[#F1F4FA] dark:bg-gray-950">
      <Header />
      <MainNavbar />

      <main className="w-full flex-1 bg-[#F1F4FA] py-5 dark:bg-gray-950 sm:py-7 lg:py-10">
        <Container
          width="fixed"
          className="!w-full !px-4 sm:!px-6 lg:!px-8"
        >
          <PageHeader
            title={data.title}
            description={data.description}
            className="mb-5 sm:mb-6 lg:mb-7"
            titleClassName={cn(
              'text-3xl font-extrabold leading-tight',
              'text-[#171F45] dark:text-white',
              'sm:text-4xl lg:text-5xl',
            )}
            descriptionClassName={cn(
              'mt-2 text-base font-medium leading-relaxed',
              'text-[#52617D] dark:text-gray-300',
              'sm:mt-3 sm:text-lg lg:text-xl',
            )}
          />

          {/* RESULTS COUNT + SORT */}
          <div className="flex min-w-0 flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="min-w-0 text-sm font-medium leading-relaxed text-[#64748B] dark:text-gray-400 sm:text-base lg:text-lg">
              <span className="font-extrabold text-[#171F45] dark:text-white">
                {data.totalStructures.toLocaleString('fr-FR')}
              </span>{' '}
              structures correspondent à votre recherche
            </p>

            <div className="w-full shrink-0 sm:w-[260px] lg:w-[300px]">
              <SelectField
                id="structures-sort"
                aria-label="Trier les structures"
                value={sortBy}
                onChange={(event) => setSortBy(event.target.value)}
                options={data.sortOptions}
                icon={<List size={20} strokeWidth={2} />}
                placeholder="Trier par"
                containerClassName="gap-0"
                className="min-h-[48px] sm:min-h-[52px] lg:min-h-[60px]"
                selectClassName="text-base font-medium sm:text-lg"
              />
            </div>
          </div>

          {/* FILTERS + RESULTS */}
          <div className="mt-6 grid min-w-0 grid-cols-1 items-start gap-5 sm:mt-8 sm:gap-6 lg:grid-cols-[300px_minmax(0,1fr)] xl:grid-cols-[350px_minmax(0,1fr)]">
            <aside className="w-full min-w-0">
              <StructureFilters
                data={structureFiltersData}
                values={filters}
                onChange={setFilters}
              />
            </aside>

           <section className="flex min-w-0 flex-col gap-6">
  <StructureMembershipBanner buttonTo="/register" />

  <StructureResultSection
    data={structureResultsData}
    totalStructures={data.totalStructures}
  />
</section>
          </div>
        </Container>
      </main>

      <Footer />
    </div>
  );
}