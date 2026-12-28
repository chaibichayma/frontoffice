
import { useState } from 'react';
import { CalendarDays, Clock3, Sparkles, Plus } from 'lucide-react';

import { cn } from '@/lib/utils';

import { WhiteCard } from '../../../components/common/whitecard';
import { AppButton } from '../../../components/common/appbutton';
import { StatusBadge } from '../../../components/common/statusbadge';
import { InfoBanner } from '../../../components/common/infobanner';

import type { NewsResultsData, NewsArticle } from '../types/news-results.types';
import { EventCard } from '../../../components/common/event-card';

interface NewsResultsSectionProps {
  data: NewsResultsData;
  className?: string;
  onArticleClick?: (article: NewsArticle) => void;
}

export function NewsResultsSection({
  data,
  className,
  onArticleClick,
}: NewsResultsSectionProps) {
  const [visibleCount, setVisibleCount] = useState(
    data.initialVisibleCount,
  );

  const visibleArticles = data.articles.slice(0, visibleCount);

  const displayedCount = Math.min(
    visibleCount + 1,
    data.totalArticles,
  );

  const hasMore = visibleCount < data.articles.length;

  const handleArticleClick = (article: NewsArticle) => {
    onArticleClick?.(article);
  };

  return (
    <section className={cn('w-full min-w-0 space-y-6 sm:space-y-8', className)}>
      {/* ACTUALITÉ À LA UNE */}
      <WhiteCard
        padding="none"
        showHeader={false}
        className="overflow-hidden"
      >
        <div className="grid min-w-0 grid-cols-1 lg:grid-cols-[1.35fr_1fr]">
          {/* IMAGE */}
          <div className="min-h-[230px] overflow-hidden bg-[#E8EDF5] dark:bg-gray-800 sm:min-h-[300px] lg:min-h-[380px]">
            <img
              src={data.featured.image}
              alt={data.featured.imageAlt}
              className="size-full min-h-[230px] object-cover sm:min-h-[300px] lg:min-h-[380px]"
            />
          </div>

          {/* CONTENT */}
          <div className="flex min-w-0 flex-col justify-center p-5 sm:p-7 lg:p-8">
            <div className="mb-3 flex items-center gap-2 text-sm font-bold uppercase tracking-wide text-[#34749C] dark:text-blue-300">
              <Sparkles size={18} />
              À la une
            </div>

            {/* CATEGORY + DATE + READING TIME */}
            <div className="mb-4 flex flex-wrap items-center gap-2 text-sm sm:text-base">
              <StatusBadge
                variant={data.featured.categoryVariant}
                size="sm"
              >
                {data.featured.category}
              </StatusBadge>

              <span className="flex items-center gap-1.5 text-[#64748B] dark:text-gray-400">
                <CalendarDays size={17} />
                {data.featured.date}
              </span>

              <span className="flex items-center gap-1.5 text-[#64748B] dark:text-gray-400">
                <Clock3 size={17} />
                {data.featured.readingTime} min de lecture
              </span>
            </div>

            <h2 className="text-2xl font-extrabold leading-tight text-[#171F45] dark:text-white sm:text-3xl lg:text-4xl">
              {data.featured.title}
            </h2>

            <p className="mt-4 text-base leading-relaxed text-[#52617D] dark:text-gray-300 sm:text-lg">
              {data.featured.description}
            </p>

            <div className="mt-5">
              <AppButton
                to={data.featured.to}
                variant="link"
                size="md"
                icon={<span>→</span>}
                iconPosition="right"
                className="!px-0 font-bold text-[#34749C] dark:text-blue-300"
                onClick={() => handleArticleClick(data.featured)}
              >
                Lire l'article
              </AppButton>
            </div>
          </div>
        </div>
      </WhiteCard>

      {/* LISTE DES ACTUALITÉS */}
      <div className="grid min-w-0 grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {visibleArticles.map((article) => (
          <EventCard
            key={article.id}
            image={article.image}
            imageAlt={article.imageAlt}
            day={article.day}
            month={article.month}
            showDateBadge={false}
            showButton={false}
            status={{
              label: article.category,
              variant: article.categoryVariant,
            }}
            title={article.title}
            information={[
              {
                id: `${article.id}-date`,
                icon: <CalendarDays size={18} />,
                message: article.date,
              },
              {
                id: `${article.id}-reading`,
                icon: <Clock3 size={18} />,
                message: `${article.readingTime} min de lecture`,
              },
              {
                id: `${article.id}-description`,
                icon: <span />,
                message: article.description,
              },
            ]}
            className="h-full"
            contentClassName="p-4 sm:p-5"
          >
            {/* Le composant EventCard n'expose pas de children */}
          </EventCard>
        ))}
      </div>

      {/* COMPTEUR + AFFICHER PLUS */}
      <div className="flex flex-col items-center gap-4 pt-2">
        <p className="text-base font-semibold text-[#64748B] dark:text-gray-400 sm:text-lg">
          {displayedCount} sur {data.totalArticles}
        </p>

        {hasMore && (
          <AppButton
            variant="outline"
            size="lg"
            icon={<Plus size={20} />}
            onClick={() =>
              setVisibleCount((current) =>
                Math.min(current + 3, data.articles.length),
              )
            }
            className="min-h-[54px] min-w-[200px]"
          >
            {data.loadMoreLabel}
          </AppButton>
        )}
      </div>
    </section>
  );
}
