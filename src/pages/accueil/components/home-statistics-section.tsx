
import { cn } from '@/lib/utils';
import { NumberCard } from '../../../components/common/number-card';
import { PageHeader } from '../../../components/common/pageheader';
import type { HomeStatisticsData } from '../types/home-statistics.types';

interface HomeStatisticsSectionProps {
  data: HomeStatisticsData;
  className?: string;
}

export function HomeStatisticsSection({
  data,
  className,
}: HomeStatisticsSectionProps) {
  return (
    <section
      className={cn(
        'w-full bg-[#F0F3FA] px-5 py-10',
        'dark:bg-gray-950 sm:px-8 lg:px-10 lg:py-14',
        className,
      )}
    >
      <div className="mx-auto w-full max-w-[1440px]">
        {/* SECTION HEADER */}
        <PageHeader
          title={data.title}
          description={data.description}
          className="!mb-8 !flex-col !gap-2"
          titleClassName="!text-[#171F45] dark:!text-white"
          descriptionClassName="!mt-3 !text-[#52617D] dark:!text-gray-300"
        />

        {/* STATISTICS GRID */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {data.statistics.map((statistic) => (
            <NumberCard
              key={statistic.id}
              value={statistic.value}
              label={statistic.label}
              icon={statistic.icon}
              duration={1800}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
