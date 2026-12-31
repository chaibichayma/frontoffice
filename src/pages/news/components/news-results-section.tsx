
import { useState } from 'react';
import {
  CalendarDays,
  Clock3,
  Sparkles,
  ArrowRight,
  Plus,
} from 'lucide-react';

import { cn } from '@/lib/utils';

import { WhiteCard } from '../../../components/common/whitecard';
import { AppButton } from '../../../components/common/appbutton';
import { StatusBadge } from '../../../components/common/statusbadge';

import type {
  NewsResultsData,
  NewsArticle,
} from '../types/news-results.types';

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
    visibleCount,
    data.totalArticles,
  );

  const hasMore = visibleCount < data.articles.length;

  const handleArticleClick = (article: NewsArticle) => {
    onArticleClick?.(article);
  };

  return (
    <section
      className={cn(
        'w-full min-w-0 space-y-6 sm:space-y-8',
        className,
      )}
    >
      {/* FEATURED NEWS */}
      <WhiteCard
        padding="none"
        showHeader={false}
        className={cn(
          'w-full min-w-0 overflow-hidden',
          'rounded-2xl border border-[#DCE3ED]',
          'bg-white shadow-sm',
          'dark:border-gray-700 dark:bg-[#1F2937]',
        )}
        contentClassName="!p-0"
      >
        <div className="grid min-w-0 grid-cols-1 lg:grid-cols-[1.35fr_1fr]">
          {/* IMAGE */}
          <div className="relative min-h-[240px] overflow-hidden bg-[#E8EDF5] dark:bg-gray-800 sm:min-h-[320px] lg:min-h-[450px]">
            <img
              src={data.featured.image}
              alt={data.featured.imageAlt}
              loading="lazy"
              className="absolute inset-0 size-full object-cover"
            />
          </div>

          {/* CONTENT */}
          <div className="flex min-w-0 flex-col justify-center p-5 sm:p-7 lg:p-8">
            <div className="mb-2 flex items-center gap-2 text-sm font-bold uppercase tracking-wide text-[#34749C] dark:text-blue-300">
              <Sparkles size={17} />
              <span>À la une</span>
            </div>

            {/* CATEGORY + DATE + READING TIME */}
            <div className="mb-3 flex flex-wrap items-center gap-x-3 gap-y-2">
              <StatusBadge
                variant={data.featured.categoryVariant}
                size="sm"
              >
                {data.featured.category}
              </StatusBadge>

              <span className="inline-flex items-center gap-1.5 text-sm text-[#64748B] dark:text-gray-400 sm:text-base">
                <CalendarDays size={17} className="shrink-0" />
                {data.featured.date}
              </span>

              <span className="inline-flex items-center gap-1.5 text-sm text-[#64748B] dark:text-gray-400 sm:text-base">
                <Clock3 size={17} className="shrink-0" />
                {data.featured.readingTime} min de lecture
              </span>
            </div>

            {/* TITLE */}
            <h2 className="break-words text-2xl font-bold leading-tight text-[#171F45] dark:text-white sm:text-3xl">
              {data.featured.title}
            </h2>

            {/* DESCRIPTION */}
            <p className="mt-3 text-base font-normal leading-relaxed text-[#596579] dark:text-gray-300 sm:text-lg">
              {data.featured.description}
            </p>

            {/* ACTION */}
            <div className="mt-4">
              <AppButton
                to={data.featured.to}
                variant="link"
                size="md"
                icon={<ArrowRight size={18} />}
                iconPosition="right"
                onClick={() => handleArticleClick(data.featured)}
              >
                Lire l'article
              </AppButton>
            </div>
          </div>
        </div>
      </WhiteCard>

      {/* NEWS GRID */}
      <div className="grid min-w-0 grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {visibleArticles.map((article) => (
          <WhiteCard
            key={article.id}
            padding="none"
            showHeader={false}
            className={cn(
              'flex h-full min-w-0 flex-col overflow-hidden',
              'rounded-2xl border border-[#DCE3ED]',
              'bg-white shadow-sm transition-shadow duration-200',
              'hover:shadow-md',
              'dark:border-gray-700 dark:bg-[#1F2937]',
            )}
            contentClassName="!flex !h-full !min-w-0 !flex-col !p-0"
          >
            {/* IMAGE */}
            <div className="relative aspect-[16/9] w-full shrink-0 overflow-hidden bg-[#E8EDF5] dark:bg-gray-800">
              <img
                src={article.image}
                alt={article.imageAlt}
                loading="lazy"
                className="size-full object-cover transition-transform duration-300 hover:scale-[1.02]"
              />
            </div>

            {/* CONTENT */}
            <div className="flex min-w-0 flex-1 flex-col p-5 sm:p-6">
              {/* CATEGORY + DATE */}
              <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                <StatusBadge
                  variant={article.categoryVariant}
                  size="sm"
                >
                  {article.category}
                </StatusBadge>

                <span className="inline-flex items-center gap-1.5 text-sm text-[#64748B] dark:text-gray-400 sm:text-base">
                  <CalendarDays
                    size={17}
                    className="shrink-0"
                  />
                  {article.date}
                </span>
              </div>

              {/* READING TIME */}
              <div className="mt-3 flex items-center gap-1.5 text-sm text-[#64748B] dark:text-gray-400 sm:text-base">
                <Clock3 size={17} className="shrink-0" />
                <span>{article.readingTime} min de lecture</span>
              </div>

              {/* TITLE */}
              <h3 className="mt-3 line-clamp-2 break-words text-lg font-bold leading-snug text-[#171F45] dark:text-white sm:text-xl">
                {article.title}
              </h3>

              {/* DESCRIPTION */}
              <p className="mt-3 line-clamp-3 text-base font-normal leading-relaxed text-[#596579] dark:text-gray-300">
                {article.description}
              </p>

              {/* ACTION */}
              <div className="mt-auto pt-4">
                <AppButton
                  to={article.to}
                  variant="link"
                  size="md"
                  icon={<ArrowRight size={18} />}
                  iconPosition="right"
                  onClick={() => handleArticleClick(article)}
                >
                  Lire l'article
                </AppButton>
              </div>
            </div>
          </WhiteCard>
        ))}
      </div>

      {/* COUNT + LOAD MORE */}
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
          >
            {data.loadMoreLabel}
          </AppButton>
        )}
      </div>
    </section>
  );
}
