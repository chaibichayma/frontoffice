
import { ArrowUp, CheckCircle2 } from 'lucide-react';

import { WhiteCard } from '../../../components/common/whitecard';
import { AppButton } from '../../../components/common/appbutton';

export function EventsViewedBanner() {
  const handleBackToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <WhiteCard
      padding="none"
      className="
        w-full rounded-2xl
        border border-dashed border-[#C8CED9]
        bg-white shadow-none
        dark:border-gray-700 dark:bg-gray-900
      "
    >
      <div className="
        flex w-full min-w-0 flex-col
        items-start justify-between gap-4
        p-4 sm:flex-row sm:items-center sm:gap-5 sm:px-6 sm:py-5
      ">
        {/* MESSAGE */}
        <div className="flex min-w-0 flex-1 items-center gap-4">
          <CheckCircle2
            size={23}
            strokeWidth={2}
            className="shrink-0 text-[#258675] dark:text-emerald-400"
          />

          <p className="min-w-0 text-base font-normal leading-relaxed text-[#52617D] dark:text-gray-300 sm:text-lg">
            <strong className="font-bold text-[#171F45] dark:text-white">
              Vous avez vu les 4 événements à venir.
            </strong>{' '}
            Affinez les filtres pour une recherche plus précise.
          </p>
        </div>

        {/* BUTTON */}
        <AppButton
          variant="outline"
          label="Revenir en haut"
          size="md"
          onClick={handleBackToTop}
          icon={<ArrowUp size={20} />}
        />
      </div>
    </WhiteCard>
  );
}
