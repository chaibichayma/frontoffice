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
        />

        {/* SERVICES */}
        <FeatureColumns
          items={data.items}
        />
      </div>
    </section>
  );
}