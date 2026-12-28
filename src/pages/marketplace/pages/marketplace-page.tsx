import { useState } from 'react';
import { List } from 'lucide-react';

import { cn } from '@/lib/utils';

import { marketplacePageData } from '../data/marketplace.data';

import { SelectField } from '../../../components/common/selectfield';
import { PageHeader } from '../../../components/common/pageheader';

import { Header } from '../../../layouts/demo1/components/header';
import { MainNavbar } from '../../../layouts/demo1/components/main-navbar';
import { Footer } from '../../../layouts/demo1/components/footer';
import { MarketplaceFilters } from '../components/marketplace-filters';
import { MarketplaceFilterValues } from '../types/marketplace-filters.types';
import { MarketplaceAccountBanner } from '../components/marketplace-account-banner';
import { MarketplaceOffersSection } from '../components/marketplace-offers-section';

export function MarketplacePage() {
  const [sortBy, setSortBy] = useState('recent');

  const data = marketplacePageData;

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-[#F1F4FA] dark:bg-gray-950">

      {/* HEADER */}
      <Header />

      {/* MAIN NAVBAR */}
      <MainNavbar />

      {/* MAIN CONTENT */}
      <main className="w-full py-8 sm:py-10 lg:py-12">
        <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-8">

          {/* PAGE HEADER */}
          <PageHeader
            title={data.title}
            description={data.description}
            className="mb-3"
            titleClassName={cn(
              'text-4xl font-extrabold',
              'text-[#171F45] dark:text-white',
              'sm:text-5xl lg:text-5xl',
            )}
            descriptionClassName={cn(
              'mt-3 text-lg font-medium',
              'text-[#52617D] dark:text-gray-300',
              'sm:text-xl',
            )}
          />

          {/* RESULTS COUNT + SORT */}
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

            {/* TOTAL OFFERS */}
            <p className="text-base font-medium text-[#64748B] dark:text-gray-400 sm:text-lg">
              <span className="font-extrabold text-[#171F45] dark:text-white">
                {data.totalOffers.toLocaleString('fr-FR')}
              </span>{' '}
              offres correspondent à votre recherche
            </p>

            {/* SORT SELECT */}
            <div className="w-full sm:w-[275px]">
              <SelectField
                id="marketplace-sort"
                aria-label="Trier les offres"
                value={sortBy}
                onChange={(event) => setSortBy(event.target.value)}
                options={data.sortOptions}
                icon={<List size={20} strokeWidth={2} />}
                placeholder="Trier par"
                containerClassName="gap-0"
                className="min-h-[52px] sm:min-h-[60px]"
                selectClassName="text-base font-medium sm:text-lg"
              />
            </div>
          </div>

          {/* MARKETPLACE CONTENT */}
          {/* MARKETPLACE CONTENT */}
          
<section className="mt-8">
  <div className="grid grid-cols-1 gap-6 lg:grid-cols-[340px_minmax(0,1fr)] xl:grid-cols-[370px_minmax(0,1fr)]">

    {/* SIDEBAR FILTERS */}
    <aside className="w-full">
      <MarketplaceFilters
        onFiltersChange={(filters: MarketplaceFilterValues) => {
          console.log('Filtres sélectionnés :', filters);
        }}
      />
    </aside>

    {/* OFFERS LIST */}
    <div className="flex min-w-0 flex-col gap-6">
  <MarketplaceAccountBanner />
  <MarketplaceOffersSection />
</div>

  </div>
</section>

        </div>
      </main>

      {/* FOOTER */}
      <Footer />

    </div>
  );
}