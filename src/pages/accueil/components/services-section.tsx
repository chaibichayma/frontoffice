import { FeatureColumns } from "../../../components/common/feature-columns";
import { PageHeader } from "../../../components/common/pageheader";
import { ServicesSectionData } from "../types/accueil.types";
import { cn } from '@/lib/utils';

interface ServicesSectionProps {
  data: ServicesSectionData;
  className?: string;
}

export function ServicesSection({
  data,
  className,
}: ServicesSectionProps) {
  return (
    <section
      className={cn(
        'w-full bg-[#EAF2FC] dark:bg-gray-950',
        'py-12 sm:py-16 lg:py-20',
        className,
      )}
    >
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-10">
        {/* HEADER */}
        <PageHeader
          title={data.title}
          description={data.description}
          className="!mb-8 sm:!mb-10 lg:!mb-12"
          titleClassName="!text-3xl sm:!text-4xl lg:!text-5xl"
          descriptionClassName="!mt-3 !text-lg sm:!text-xl"
        />

        {/* SERVICES */}
        <FeatureColumns
          items={data.items}
          className="xl:grid-cols-3"
          itemClassName="px-5 py-8 sm:px-8 sm:py-10 lg:px-8"
          iconClassName="mb-7"
          titleClassName="text-2xl sm:text-3xl"
          descriptionClassName="text-base sm:text-lg"
          linkClassName="text-base sm:text-lg"
        />
      </div>
    </section>
  );
}