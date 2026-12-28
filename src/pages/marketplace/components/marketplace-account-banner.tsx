
import { cn } from '@/lib/utils';

import { AppButton } from '../../../components/common/appbutton';
import { BlueInfoCard } from '../../../components/common/blue-info-card';

import { marketplaceBannerData } from '../data/marketplace-banner.data';

interface MarketplaceAccountBannerProps {
  className?: string;
}

export function MarketplaceAccountBanner({
  className,
}: MarketplaceAccountBannerProps) {
  const data = marketplaceBannerData;

  return (
    <BlueInfoCard
      title={data.title}
      description={data.description}
      icon={data.icon}
      className={cn(
        'relative',
        'sm:pr-[280px]',
        'rounded-2xl',
        'p-4 sm:p-5 lg:p-6',
        className,
      )}
      iconClassName="size-11 sm:size-13 rounded-xl"
      titleClassName="block text-base font-extrabold leading-snug sm:text-lg lg:text-xl"
      descriptionClassName="mt-1 block text-sm font-medium leading-relaxed sm:text-base lg:text-lg"
    >
      <div
        className={cn(
          'flex justify-end',
          'sm:absolute sm:right-6 sm:top-1/2 sm:-translate-y-1/2',
        )}
      >
        <AppButton
          to={data.buttonTo}
          variant="success"
          size="lg"
          className={cn(
            'min-h-[52px] w-full justify-center',
            'whitespace-nowrap rounded-lg',
            'bg-[#218477] px-5 py-3',
            'text-base font-bold text-white',
            'hover:bg-[#176D63]',
            'sm:w-auto sm:px-6 sm:text-lg',
          )}
        >
          {data.buttonLabel}
        </AppButton>
      </div>
    </BlueInfoCard>
  );
}
