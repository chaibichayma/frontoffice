
import { useState } from 'react';
import { List } from 'lucide-react';

import { cn } from '@/lib/utils';

import { Header } from '../../../layouts/demo1/components/header';
import { MainNavbar } from '../../../layouts/demo1/components/main-navbar';
import { Footer } from '../../../layouts/demo1/components/footer';

import { Container } from '../../../components/common/container';
import { PageHeader } from '../../../components/common/pageheader';
import { SelectField } from '../../../components/common/selectfield';

import { AgendaFilters } from '../components/agenda-filters';
import { agendaPageData } from '../data/agenda.data';
import { AgendaInfoBanner } from '../components/agenda-info-banner';
import { AgendaEventsSection } from '../components/agenda-events-section';
import { agendaEventsData } from '../data/agenda-events.data';

export function AgendaPage() {
  const data = agendaPageData;

  // TRI
  const [sortBy, setSortBy] = useState('nearest');

  // FILTRES
  const [selectedTypes, setSelectedTypes] = useState<string[]>([]);
  const [selectedCountry, setSelectedCountry] = useState('');
  const [selectedSector, setSelectedSector] = useState('');
  const [selectedDate, setSelectedDate] = useState('next-3-months');

  // RÉINITIALISATION
  const handleClearFilters = () => {
    setSelectedTypes([]);
    setSelectedCountry('');
    setSelectedSector('');
    setSelectedDate('next-3-months');
  };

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

          {/* COUNT + SORT */}
          <div className="flex min-w-0 flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="min-w-0 text-sm font-medium leading-relaxed text-[#64748B] dark:text-gray-400 sm:text-base lg:text-lg">
              <span className="font-extrabold text-[#171F45] dark:text-white">
                {data.totalEvents.toLocaleString('fr-FR')}
              </span>{' '}
              événements à venir
            </p>

            {/* SORT SELECT */}
            <div className="w-full shrink-0 sm:w-[260px] lg:w-[290px]">
              <SelectField
                id="agenda-sort"
                aria-label="Trier les événements"
                value={sortBy}
                onChange={(event) => setSortBy(event.target.value)}
                options={data.sortOptions}
                icon={<List size={20} strokeWidth={2} />}
                placeholder="Trier par"
                containerClassName="gap-0"
                className="min-h-[48px] sm:min-h-[56px]"
                selectClassName="text-base font-medium sm:text-lg"
              />
            </div>
          </div>

          {/* MAIN CONTENT */}
          <section className="mt-6 grid min-w-0 grid-cols-1 items-start gap-5 sm:mt-8 lg:grid-cols-[320px_minmax(0,1fr)] lg:gap-6 xl:grid-cols-[360px_minmax(0,1fr)]">

            {/* SIDEBAR FILTERS */}
            <aside className="min-w-0">
              <AgendaFilters
                data={data}
                selectedTypes={selectedTypes}
                selectedCountry={selectedCountry}
                selectedSector={selectedSector}
                selectedDate={selectedDate}
                onTypesChange={setSelectedTypes}
                onCountryChange={setSelectedCountry}
                onSectorChange={setSelectedSector}
                onDateChange={setSelectedDate}
                onClear={handleClearFilters}
              />
            </aside>

            {/* EVENTS RESULTS */}
            {/* INFORMATION */}
<div className="mt-5 sm:mt-6">
  <AgendaInfoBanner />
  <AgendaEventsSection
  data={agendaEventsData}
  className="mt-6"
/>
</div>


          </section>
        </Container>
      </main>

      <Footer />
    </div>
  );
}
