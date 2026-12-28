
import { cn } from '@/lib/utils';


import type { BenefitsSectionData } from '../types/accueil.types';
import { Container } from '../../../components/common/container';
import { PageHeader } from '../../../components/common/pageheader';
import { WhiteCard } from '../../../components/common/whitecard';

interface BenefitsSectionProps {
  data: BenefitsSectionData;
  className?: string;
  cardClassName?: string;
}

export function BenefitsSection({
  data,
  className,
  cardClassName,
}: BenefitsSectionProps) {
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
        />

        {/* BENEFITS */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {data.items.map((item) => {
            const isMaroon = item.accentColor === 'maroon';

            return (
              <WhiteCard
                key={item.id}
                padding="lg"
                showHeader={false}
                className={cn(
                  'flex h-full min-h-[280px] flex-col',
                  'rounded-2xl',
                  'transition-all duration-200',
                  'hover:-translate-y-1 hover:shadow-md',
                  cardClassName,
                )}
              >
                {/* ICON */}
                <div
                  className={cn(
                    'mb-7 flex size-20 shrink-0 items-center justify-center',
                    'rounded-[20px] text-white',
                    isMaroon
                      ? 'bg-[#781D1D]'
                      : 'bg-[#29346F]',
                  )}
                >
                  {item.icon}
                </div>

                {/* TITLE */}
                <h3
                  className={cn(
                    'text-xl font-bold leading-snug',
                    'text-[#171F45] dark:text-white',
                    'sm:text-2xl',
                  )}
                >
                  {item.title}
                </h3>

                {/* DESCRIPTION */}
                <p
                  className={cn(
                    'mt-4 text-base font-medium leading-relaxed',
                    'text-[#52617D] dark:text-gray-300',
                    'sm:text-lg',
                  )}
                >
                  {item.description}
                </p>
              </WhiteCard>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
