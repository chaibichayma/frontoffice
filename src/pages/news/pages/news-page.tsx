import { useState } from 'react';

import { cn } from '@/lib/utils';

import { Header } from '../../../layouts/demo1/components/header';
import { MainNavbar } from '../../../layouts/demo1/components/main-navbar';
import { Footer } from '../../../layouts/demo1/components/footer';

import { Container } from '../../../components/common/container';
import { PageHeader } from '../../../components/common/pageheader';

import { newsPageData } from '../data/news.data';
import { NewsFilters } from '../components/news-filters';
import { NewsResultsSection } from '../components/news-results-section';
import { newsResultsData } from '../data/news-results.data';

export function NewsPage() {
  const data = newsPageData;

  const [selectedCategory, setSelectedCategory] = useState<string[]>([
    'all',
  ]);

  const [selectedDate, setSelectedDate] = useState('all');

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
            className="mb-6 sm:mb-8"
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

          {/* FILTERS */}
          <section className="mb-8 min-w-0">
            <NewsFilters
              data={data}
              selectedCategory={selectedCategory}
              selectedDate={selectedDate}
              onCategoryChange={setSelectedCategory}
              onDateChange={setSelectedDate}
            />
          </section>

          {/* NEWS RESULTS */}
          <NewsResultsSection
  data={newsResultsData}
  className="mt-6 sm:mt-8"
/>
        </Container>
      </main>

      <Footer />
    </div>
  );
}