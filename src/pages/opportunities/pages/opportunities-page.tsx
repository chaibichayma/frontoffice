
import { useState } from 'react';
import { List } from 'lucide-react';

import { cn } from '@/lib/utils';

import { Header } from '../../../layouts/demo1/components/header';
import { MainNavbar } from '../../../layouts/demo1/components/main-navbar';
import { Footer } from '../../../layouts/demo1/components/footer';

import { Container } from '../../../components/common/container';
import { PageHeader } from '../../../components/common/pageheader';
import { SelectField } from '../../../components/common/selectfield';

import { OpportunityFilters } from '../components/opportunity-filters';
import { OpportunityResultSection } from '../components/opportunity-results-section';

import { opportunitiesPageData } from '../data/opportunities.data';
import { opportunityFiltersData } from '../data/opportunity-filters.data';
import { opportunityResultsData } from '../data/opportunity-results.data';

import type { OpportunityFiltersValues } from '../types/opportunity-filters.types';
import { OpportunityAlertBanner } from '../components/opportunity-alert-banner';

const initialFilters: OpportunityFiltersValues = {
  keyword: '',
  types: [],
  country: 'all',
  sector: 'all',
  closingDate: 'all',
  showClosed: true,
  publicationDate: 'all',
};

export function OpportunitiesPage() {
  const [sortBy, setSortBy] = useState('deadline');

  const [filters, setFilters] =
    useState<OpportunityFiltersValues>(initialFilters);

  const data = opportunitiesPageData;

  return (
    <div className="flex min-h-screen w-full flex-col overflow-x-hidden bg-[#F1F4FA] dark:bg-gray-950">
      <Header />
      <MainNavbar />

      <main className="w-full flex-1 bg-[#F1F4FA] py-5 dark:bg-gray-950 sm:py-7 lg:py-10">
        <Container
          width="fixed"
          className="!w-full !px-4 sm:!px-6 lg:!px-8"
        >
          {/* PAGE HEADER */}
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
                {data.totalOpportunities.toLocaleString('fr-FR')}
              </span>{' '}
              opportunités ouvertes correspondent à votre recherche
            </p>

            {/* SORT SELECT */}
            <div className="w-full shrink-0 sm:w-[260px] lg:w-[300px]">
              <SelectField
                id="opportunities-sort"
                aria-label="Trier les opportunités"
                value={sortBy}
                onChange={(event) => setSortBy(event.target.value)}
                options={data.sortOptions}
                icon={<List size={20} strokeWidth={2} />}
                placeholder="Trier par"
                containerClassName="gap-0"
                className="min-h-[48px] sm:min-h-[52px] lg:min-h-[56px]"
                selectClassName="text-sm font-medium sm:text-base lg:text-lg"
              />
            </div>
          </div>

          {/* FILTERS + RESULTS */}
          <div
            className={cn(
              'mt-6 grid min-w-0 grid-cols-1 items-start',
              'gap-5 sm:mt-8 sm:gap-6',
              'lg:grid-cols-[280px_minmax(0,1fr)]',
              'xl:grid-cols-[320px_minmax(0,1fr)]',
              '2xl:grid-cols-[360px_minmax(0,1fr)]',
            )}
          >
            {/* FILTERS SIDEBAR */}
            <aside className="w-full min-w-0 lg:sticky lg:top-6">
              <OpportunityFilters
                data={opportunityFiltersData}
                values={filters}
                onChange={setFilters}
                className="w-full"
              />
            </aside>

            {/* OPPORTUNITY RESULTS */}
           <section className="flex w-full min-w-0 flex-col gap-6">
  <OpportunityAlertBanner />

  <OpportunityResultSection
    data={opportunityResultsData}
    sortBy={sortBy}
    filters={filters}
  />
</section>
          </div>
        </Container>
      </main>

      <Footer />
    </div>
  );
}
