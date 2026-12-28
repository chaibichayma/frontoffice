import {
  Box,
  Sun,
  BadgeCheck,
} from 'lucide-react';

import type { MarketplaceOffer } from '../types/marketplace-offer.types';

import { EventCard } from '../../../components/common/event-card';

interface MarketplaceOfferCardProps {
  offer: MarketplaceOffer;
  className?: string;
}

export function MarketplaceOfferCard({
  offer,
  className,
}: MarketplaceOfferCardProps) {
  const isProduct = offer.type === 'product';

  return (
    <EventCard
      image={offer.image}
      imageAlt={offer.imageAlt}
      day=""
      month=""
      showDateBadge={false}
      title={offer.title}
      status={{
        label: isProduct ? 'Produit' : 'Service',
        variant: isProduct ? 'info' : 'success',
        icon: isProduct ? (
          <Box size={15} strokeWidth={2} />
        ) : (
          <Sun size={15} strokeWidth={2} />
        ),
      }}
      information={[
        {
          id: `structure-${offer.id}`,
          icon: (
            <div
              className="flex size-10 shrink-0 items-center justify-center rounded-lg text-sm font-extrabold text-white"
              style={{ backgroundColor: offer.logoColor }}
            >
              {offer.initials}
            </div>
          ),
          message: (
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2">
                <span className="truncate font-bold text-[#344054] dark:text-white">
                  {offer.structureName}
                </span>

                {offer.verified && (
                  <BadgeCheck
                    size={21}
                    fill="#15966B"
                    color="#15966B"
                    className="shrink-0"
                    strokeWidth={2}
                  />
                )}
              </div>

              <div className="mt-1 flex items-center gap-2 text-[#64748B] dark:text-gray-400">
                <span className="text-lg leading-none">
                  {offer.countryFlag}
                </span>
                <span>{offer.country}</span>
              </div>
            </div>
          ),
        },
      ]}
      buttonLabel="En savoir plus"
      buttonTo={offer.buttonTo}
      buttonVariant="outline"
      className={className}
      imageClassName="h-[250px] sm:h-[280px] lg:h-[365px]"
      contentClassName="p-4 sm:p-5"
    />
  );
}