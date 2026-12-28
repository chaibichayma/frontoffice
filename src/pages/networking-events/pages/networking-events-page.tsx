
import { useState } from 'react';
import { ListFilter } from 'lucide-react';

import { PageHeader } from '../../../components/common/pageheader';
import { SelectField } from '../../../components/common/selectfield';

import { Header } from '../../../layouts/demo1/components/header';
import { MainNavbar } from '../../../layouts/demo1/components/main-navbar';
import { Footer } from '../../../layouts/demo1/components/footer';

import { NetworkingEventsFilters } from '../components/networking-events-filters';
import { NetworkingEventSteps } from '../components/networking-event-steps';
import { UpcomingEventsSection } from '../components/upcoming-events-section';
import { EventsViewedBanner } from '../components/events-viewed-banner';
import { PastEventsSection } from '../components/past-events-section';

import { networkingEventsPageData } from '../data/networking-events.data';

import type { NetworkingEventsFilterValues } from '../types/networking-events-filters.types';

type SortOption = 'date-asc' | 'date-desc' | 'name-asc' | 'name-desc';

const initialFilters: NetworkingEventsFilterValues = {
  formats: [],
  country: '',
  sector: '',
  date: 'all-dates',
};

export function NetworkingEventsPage() {
  const [sortBy, setSortBy] = useState<SortOption>('date-asc');

  const [filters, setFilters] =
    useState<NetworkingEventsFilterValues>(initialFilters);

  const data = networkingEventsPageData;

  return (
    <div className="flex min-h-screen w-full flex-col overflow-x-hidden bg-[#F3F5FA] dark:bg-gray-950">

      {/* HEADER */}
      <Header />

      {/* NAVBAR */}
      <MainNavbar />

      {/* MAIN CONTENT */}
      <main className="w-full flex-1 py-5 sm:py-7 lg:py-10">
        <div className="mx-auto w-full max-w-[1440px] px-3 sm:px-5 lg:px-8 xl:px-10">

          {/* PAGE HEADER */}
          <PageHeader
            title={data.title}
            description={data.description}
            className="!mb-4"
            titleClassName="!text-2xl sm:!text-3xl md:!text-[40px] lg:!text-[48px]"
            descriptionClassName="!text-sm sm:!text-base lg:!text-xl"
            actions={
              <div className="w-full min-w-0 sm:w-[260px] lg:w-[290px]">
                <SelectField
                  options={data.sortOptions ?? []}
                  value={sortBy}
                  onChange={(event) =>
                    setSortBy(event.target.value as SortOption)
                  }
                  icon={<ListFilter size={20} />}
                  placeholder="Trier les événements"
                  className="!min-h-[46px] sm:!min-h-[52px]"
                  selectClassName="!text-sm sm:!text-base lg:!text-lg"
                  containerClassName="!gap-0"
                />
              </div>
            }
          />

          {/* OPEN EVENTS COUNT */}
          <p className="mt-3 text-sm font-semibold text-[#64748B] dark:text-gray-400 sm:text-base lg:text-lg">
            <span className="font-bold text-[#171F45] dark:text-white">
              {data.openEventsCount}
            </span>{' '}
            événements ouverts aux inscriptions
          </p>

          {/* MAIN GRID */}
          <div className="mt-5 grid grid-cols-1 items-start gap-5 sm:mt-7 sm:gap-6 lg:grid-cols-[minmax(260px,320px)_minmax(0,1fr)] xl:grid-cols-[340px_minmax(0,1fr)]">

            {/* FILTERS */}
            <aside className="w-full min-w-0 lg:sticky lg:top-6">
              <NetworkingEventsFilters
                filters={filters}
                onChange={setFilters}
              />
            </aside>

            {/* EVENTS CONTENT */}
            <section className="min-w-0 space-y-6 sm:space-y-8">

              {/* HOW IT WORKS */}
              <div className="min-w-0">
                <NetworkingEventSteps />
              </div>

              {/* UPCOMING EVENTS */}
              <div className="min-w-0">
                <UpcomingEventsSection sortBy={sortBy} />
              </div>

              {/* EVENTS VIEWED BANNER */}
              <div className="min-w-0">
                <EventsViewedBanner />
              </div>

              {/* PAST EVENTS */}
              <div className="min-w-0 pt-2 sm:pt-4">
                <PastEventsSection />
              </div>

            </section>
          </div>
        </div>
      </main>

      {/* FOOTER */}
      <Footer />
    </div>
  );
}
