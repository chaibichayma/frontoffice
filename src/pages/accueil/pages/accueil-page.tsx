
import { Header } from '../../../layouts/demo1/components/header';
import { MainNavbar } from '../../../layouts/demo1/components/main-navbar';
import { Footer } from '../../../layouts/demo1/components/footer';

import { HeroCarousel } from '../../../components/common/hero-carousel';

import { aboutBcdData, accueilPageData, ctaData, latestNewsData, opportunitiesData, partnersData, recentExpertsData, recentStructuresData } from '../data/accueil.data';
import { HomeSearchFiltersValues } from '../types/home-search.types';
import { HomeSearchFilters } from '../components/home-search-filters';
import { homeSearchFiltersData } from '../data/home-search.data';
import { HomeStatisticsSection } from '../components/home-statistics-section';
import { homeStatisticsData } from '../data/home-statistics.data';
import { servicesData } from '../data/services.data';
import { ServicesSection } from '../components/services-section';
import { RecentStructuresSection } from '../components/recent-structures-section';
import { RecentExpertsSection } from '../components/recent-experts-section';
import { BenefitsSection } from '../components/benefits-section';
import { benefitsData, recentEventsData } from '../data/benefits.data';
import { CTASection } from '../components/cta-section';
import { OpportunitiesSection } from '../components/opportunities-section';
import { RecentEventsSection } from '../components/recent-events-section';
import { LatestNewsSection } from '../components/latest-news-section';
import { AboutBcdSection } from '../components/about-bcd-section';
import { PartnersSection } from '../components/partners-section';

export function AccueilPage() {
  const handleSearch = (values: HomeSearchFiltersValues) => {
    console.log('Recherche :', values);

    // À connecter ultérieurement à ton API
    // ou à ta page de résultats.
  };

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-[#F1F4FA] dark:bg-gray-950">
      {/* HEADER */}
      <Header />

      {/* NAVIGATION */}
      <MainNavbar />

      <main className="w-full">
        {/* HERO CAROUSEL */}
        <HeroCarousel
          slides={accueilPageData.slides}
          duration={6000}
          autoPlay
          className="min-h-[560px] sm:min-h-[600px] lg:min-h-[650px]"
        />

        {/* SEARCH FILTERS - OVERLAPPING HERO */}
        <HomeSearchFilters
          data={homeSearchFiltersData}
          onSearch={handleSearch}
          className="relative z-20 -mt-12 translate-y-10 pb-8 sm:-mt-16 sm:translate-y-10 lg:-mt-16 lg:translate-y-12"
        />

        <HomeStatisticsSection data={homeStatisticsData} />
        <ServicesSection data={servicesData} />
         <RecentStructuresSection
          data={recentStructuresData}
        />
        <RecentExpertsSection data={recentExpertsData} />

         <BenefitsSection
    data={benefitsData}
    className="bg-[#F1F4FA] dark:bg-gray-950"
  />

  <CTASection data={ctaData} />
  <OpportunitiesSection data={opportunitiesData} />
  <RecentEventsSection data={recentEventsData} />
  <LatestNewsSection data={latestNewsData} />
   <AboutBcdSection data={aboutBcdData} />

        {/* AUTRES SECTIONS DE LA PAGE D'ACCUEIL */}
        <section className="mx-auto w-full max-w-[1440px] px-5 py-12 sm:px-8 lg:px-10">
          {/* Ajouter ici les autres sections */}
        </section>
      </main>

      {/* FOOTER */}
      <Footer />
    </div>
  );
}
