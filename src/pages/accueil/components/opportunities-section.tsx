import {
  BriefcaseBusiness,
  Award,
  FileText,
} from 'lucide-react';

import { cn } from '@/lib/utils';

import { Container } from '../../../components/common/container';
import { PageHeader } from '../../../components/common/pageheader';
import { AppButton } from '../../../components/common/appbutton';
import { DeadlineCard } from '../../../components/common/deadline-card';

import type { OpportunitiesSectionData } from '../types/accueil.types';

interface OpportunitiesSectionProps {
  data: OpportunitiesSectionData;
  className?: string;
  cardClassName?: string;
}

export function OpportunitiesSection({
  data,
  className,
  cardClassName,
}: OpportunitiesSectionProps) {
  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'Emploi':
        return <BriefcaseBusiness size={16} />;

      case 'Stage':
        return <Award size={16} />;

      case "Appel d'offres":
        return <FileText size={16} />;

      default:
        return <FileText size={16} />;
    }
  };

  return (
    <section
      className={cn(
        'w-full py-10 sm:py-12 lg:py-16',
        className,
      )}
    >
      <Container width="fluid">
        {/* HEADER */}
        <PageHeader
          title={data.title}
          description={data.description}
          className="mb-8 sm:mb-10"
          actions={
            <AppButton
              to={data.buttonTo}
              variant="outline"
              size="lg"
              className="!min-h-[52px]"
            >
              {data.buttonLabel}
            </AppButton>
          }
        />

        {/* OPPORTUNITIES */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          {data.opportunities.map((opportunity) => (
            <DeadlineCard
              key={opportunity.id}
              countdown={opportunity.countdown}
              closingDate={opportunity.closingDate}
              category={opportunity.category}
              categoryVariant={opportunity.categoryVariant}
              categoryIcon={getCategoryIcon(opportunity.category)}
              title={opportunity.title}
              metaItems={[
                <span className="inline-flex items-center gap-2 font-semibold text-[#52617D] dark:text-gray-300">
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-[#34729F] text-white">
                    {opportunity.companyIcon}
                  </span>
                  {opportunity.company}
                </span>,
                <span className="inline-flex items-center gap-2">
                  <span>{opportunity.countryFlag}</span>
                  {opportunity.country}
                </span>,
              ]}
              to={opportunity.to}
              urgency={opportunity.urgency ?? 'default'}
              className={cn(
                'min-h-[170px]',
                cardClassName,
              )}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}