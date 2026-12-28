
import { cn } from '@/lib/utils';

import { PageHeader } from '../../../components/common/pageheader';
import { PartnerMarquee } from '../../../components/common/partner-marquee';

import type { PartnersSectionProps } from '../types/accueil.types';

export function PartnersSection({
  data,
  className,
  marqueeClassName,
}: PartnersSectionProps) {
  return (
    <section
      className={cn(
        'w-full overflow-hidden py-10 sm:py-12 lg:py-16',
        className,
      )}
    >
      <PageHeader
        title={data.title}
        description={data.description}
        className="mb-8 sm:mb-10"
        titleClassName="text-3xl font-extrabold text-[#171F45] dark:text-white sm:text-4xl lg:text-5xl"
        descriptionClassName="mt-3 text-lg font-medium text-[#52617D] dark:text-gray-300 sm:text-xl"
      />

      <PartnerMarquee
        speed="normal"
        className={cn(
          'bg-[#F1F4FA] dark:bg-gray-900',
          'py-5 sm:py-7',
          marqueeClassName,
        )}
      >
        {data.partners.map((partner) => {
          const content = (
            <div className="flex shrink-0 items-center gap-3">
              <div className="flex size-14 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-white p-2 dark:bg-gray-800">
                <img
                  src={partner.logo}
                  alt={partner.name}
                  loading="lazy"
                  className="size-full object-contain"
                />
              </div>

              <span className="whitespace-nowrap text-lg font-bold text-[#52617D] dark:text-gray-300 sm:text-xl">
                {partner.name}
              </span>
            </div>
          );

          return partner.website ? (
            <a
              key={partner.id}
              href={partner.website}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-opacity duration-200 hover:opacity-70"
            >
              {content}
            </a>
          ) : (
            <div key={partner.id}>
              {content}
            </div>
          );
        })}
      </PartnerMarquee>
    </section>
  );
}
