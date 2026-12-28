import { useState } from 'react';
import { Plus } from 'lucide-react';

import { cn } from '@/lib/utils';

import { MarketplaceOfferCard } from './marketplace-offer-card';

import { marketplaceOffersData } from '../data/marketplace-offers.data';

import { AppButton } from '../../../components/common/appbutton';

interface MarketplaceOffersSectionProps {
  className?: string;
}

const TOTAL_OFFERS = 1876;
const INITIAL_OFFERS = 3;
const OFFERS_PER_CLICK = 3;

export function MarketplaceOffersSection({
  className,
}: MarketplaceOffersSectionProps) {
  const [visibleCount, setVisibleCount] = useState(INITIAL_OFFERS);

  const visibleOffers = marketplaceOffersData.slice(0, visibleCount);

  const handleShowMore = () => {
    setVisibleCount((previous) =>
      Math.min(previous + OFFERS_PER_CLICK, marketplaceOffersData.length),
    );
  };

  const hasMore = visibleCount < marketplaceOffersData.length;

  return (
    <section className={cn('w-full', className)}>

      {/* OFFERS GRID */}
      <div className="grid w-full grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {visibleOffers.map((offer) => (
          <MarketplaceOfferCard
            key={offer.id}
            offer={offer}
            className="h-full"
          />
        ))}
      </div>

      {/* PAGINATION */}
      <div className="mt-10 flex flex-col items-center gap-4 sm:mt-12">

        {/* COUNTER */}
        <p className="text-base font-medium text-[#64748B] dark:text-gray-400 sm:text-lg">
          <span className="font-extrabold text-[#52617D] dark:text-gray-200">
            {visibleOffers.length}
          </span>{' '}
          sur{' '}
          <span className="font-extrabold text-[#52617D] dark:text-gray-200">
            {TOTAL_OFFERS.toLocaleString('fr-FR')}
          </span>
        </p>

        {/* SHOW MORE BUTTON */}
        {hasMore && (
          <AppButton
            type="button"
            variant="outline"
            size="lg"
            onClick={handleShowMore}
            icon={<Plus size={20} />}
            iconPosition="left"
            className={cn(
              'min-h-[58px] min-w-[220px]',
              'justify-center rounded-lg',
              'border-[#C8CED9] bg-transparent',
              'text-base font-bold text-[#344054]',
              'hover:bg-white hover:text-[#293B70]',
              'dark:border-gray-700 dark:text-gray-200',
              'dark:hover:bg-gray-800',
            )}
          >
            Afficher plus
          </AppButton>
        )}

      </div>
    </section>
  );
}