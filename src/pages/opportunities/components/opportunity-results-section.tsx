import { useMemo, useState } from 'react';
import {
  MapPin,
  BriefcaseBusiness,
  CalendarDays,
  CheckCircle2,
  Plus,
} from 'lucide-react';

import { cn } from '@/lib/utils';

import { DeadlineCard } from '../../../components/common/deadline-card';
import { AppButton } from '../../../components/common/appbutton';

import type {
  OpportunityResultSectionProps,
} from '../types/opportunity-results.types';

export function OpportunityResultSection({
  data,
  sortBy,
  filters,
}: OpportunityResultSectionProps) {
  const [visibleCount, setVisibleCount] = useState(
    data.initialVisibleCount,
  );

  const filteredItems = useMemo(() => {
    let result = [...data.items];

    // MOTS-CLÉS
    if (filters.keyword.trim()) {
      const keyword = filters.keyword.toLowerCase();

      result = result.filter((item) =>
        [
          item.title,
          item.company,
          item.location,
          ...item.sectors,
        ]
          .join(' ')
          .toLowerCase()
          .includes(keyword),
      );
    }

    // TYPES
    if (filters.types.length > 0) {
      result = result.filter((item) =>
        filters.types.includes(item.category),
      );
    }

    // PAYS
    if (filters.country !== 'all') {
      result = result.filter((item) =>
        item.location.toLowerCase().includes(filters.country.toLowerCase()),
      );
    }

    // SECTEUR
    if (filters.sector !== 'all') {
      result = result.filter((item) =>
        item.sectors.some(
          (sector) => sector.toLowerCase() === filters.sector.toLowerCase(),
        ),
      );
    }

    // OPPORTUNITÉS CLÔTURÉES
    if (!filters.showClosed) {
      result = result.filter((item) => !item.isClosed);
    }

    // TRI
    if (sortBy === 'deadline') {
      result.sort((a, b) => {
        if (a.isClosed) return 1;
        if (b.isClosed) return -1;
        return a.countdown.localeCompare(b.countdown, 'fr', {
          numeric: true,
        });
      });
    }

    return result;
  }, [data.items, filters, sortBy]);

  const visibleItems = filteredItems.slice(0, visibleCount);
  const hasMore = visibleCount < filteredItems.length;

  return (
    <div className="flex w-full min-w-0 flex-col gap-5">
      {/* RESULTS */}
      {visibleItems.length > 0 ? (
        <div className="flex flex-col gap-4">
          {visibleItems.map((item) => (
            <DeadlineCard
              key={item.id}
              countdown={item.countdown}
              closingDate={item.closingDate}
              closingLabel={item.closingLabel}
              urgency={item.urgency}
              category={item.category}
              categoryVariant="info"
              categoryIcon={item.categoryIcon}
              title={item.title}
              to={item.to}
              className={cn(
                'min-h-[180px]',
                item.isClosed && 'opacity-75',
              )}
              dateClassName={
                item.isClosed
                  ? '!bg-[#EEF0F4] !text-[#858D9B] dark:!bg-gray-800 dark:!text-gray-400'
                  : item.urgency === 'warning'
                    ? '!bg-[#FCEBEC] !text-[#8B1725] dark:!bg-red-950 dark:!text-red-300'
                    : ''
              }
              metaItems={[
                <span
                  key="company"
                  className="inline-flex items-center gap-2 font-semibold"
                >
                  <span
                    className="flex size-8 shrink-0 items-center justify-center rounded-lg text-xs font-bold text-white"
                    style={{
                      backgroundColor: item.companyColor ?? '#293B70',
                    }}
                  >
                    {item.companyInitials}
                  </span>

                  <span>{item.company}</span>

                  {item.verified && (
                    <CheckCircle2
                      size={19}
                      className="shrink-0 fill-emerald-600 text-white"
                    />
                  )}
                </span>,

                <span
                  key="location"
                  className="inline-flex items-center gap-2"
                >
                  <MapPin size={19} />
                  {item.location}
                  <span>{item.countryFlag}</span>
                </span>,

                ...(item.contract
                  ? [
                      <span
                        key="contract"
                        className="inline-flex items-center gap-2"
                      >
                        <BriefcaseBusiness size={19} />
                        {item.contract}
                      </span>,
                    ]
                  : []),

                <span
                  key="published"
                  className="inline-flex items-center gap-2"
                >
                  <CalendarDays size={19} />
                  {item.publishedDate}
                </span>,

                ...item.sectors.map((sector) => (
                  <span
                    key={sector}
                    className="rounded-full bg-[#EEF1F6] px-3 py-1 text-sm font-semibold text-[#52617D] dark:bg-gray-700 dark:text-gray-200"
                  >
                    {sector}
                  </span>
                )),
              ]}
            />
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-[#DCE3ED] bg-white px-5 py-12 text-center dark:border-gray-700 dark:bg-gray-900">
          <p className="text-lg font-bold text-[#171F45] dark:text-white">
            Aucune opportunité trouvée
          </p>
          <p className="mt-2 text-sm text-[#64748B] dark:text-gray-400">
            Modifiez vos critères de recherche pour voir d'autres résultats.
          </p>
        </div>
      )}

      {/* RESULTS COUNT */}
      <p className="pt-2 text-center text-base font-semibold text-[#64748B] dark:text-gray-400 sm:text-lg">
        {visibleItems.length.toLocaleString('fr-FR')} sur{' '}
        {filteredItems.length.toLocaleString('fr-FR')}
      </p>

      {/* LOAD MORE */}
      {hasMore && (
        <div className="flex justify-center">
          <AppButton
            variant="outline"
            size="lg"
            onClick={() =>
              setVisibleCount((current) =>
                Math.min(current + data.initialVisibleCount, filteredItems.length),
              )
            }
            icon={<Plus size={21} />}
            className="min-w-[220px] justify-center border-[#C8CED9] px-6 py-3 text-base font-semibold text-[#52617D] hover:bg-white dark:border-gray-700 dark:text-gray-200 dark:hover:bg-gray-800 sm:text-lg"
          >
            {data.loadMoreLabel}
          </AppButton>
        </div>
      )}
    </div>
  );
}