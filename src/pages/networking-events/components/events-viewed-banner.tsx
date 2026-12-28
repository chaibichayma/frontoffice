import { ArrowUp, CheckCircle2 } from 'lucide-react';

import { WhiteCard } from '../../../components/common/whitecard';
import { InfoBanner } from '../../../components/common/infobanner';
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
      className="
        w-full rounded-2xl
        border border-dashed border-[#C8CED9]
        bg-white
        dark:border-gray-700 dark:bg-gray-900
      "
    >
      <div className="flex flex-col items-start justify-between gap-5 p-4 sm:flex-row sm:items-center sm:p-6">

        {/* MESSAGE */}
        <div className="min-w-0 flex-1">
          <InfoBanner
            icon={<CheckCircle2 size={23} />}
            message={
              <span>
                <strong className="font-bold text-[#171F45] dark:text-white">
                  Vous avez vu les 4 événements à venir.
                </strong>{' '}
                Affinez les filtres pour une recherche plus précise.
              </span>
            }
            className="items-center gap-4 text-base sm:text-lg"
            iconClassName="text-[#258675] dark:text-emerald-400"
            textClassName="leading-relaxed"
          />
        </div>

        {/* BUTTON */}
        <AppButton
          variant="outline"
          size="md"
          onClick={handleBackToTop}
          icon={<ArrowUp size={21} />}
          className="
            w-full shrink-0 rounded-lg
            border-[#C8CED9] bg-white
            text-[#52617D]
            sm:w-auto
            dark:bg-gray-900 dark:text-gray-200
          "
        >
          Revenir en haut
        </AppButton>

      </div>
    </WhiteCard>
  );
}