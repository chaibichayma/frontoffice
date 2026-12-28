
import { Info } from 'lucide-react';

import { InfoBanner } from '../../../components/common/infobanner';

export function AgendaInfoBanner() {
  return (
    <InfoBanner
      icon={<Info size={20} strokeWidth={2} />}
      message={
        <>
          BCD relaie ces événements.{' '}
          <strong className="font-extrabold text-[#344054] dark:text-white">
            L'inscription se fait directement auprès de chaque organisateur
          </strong>
          , depuis la fiche de l'événement.
        </>
      }
      className="items-start gap-3 rounded-xl px-4 py-3 text-base sm:px-5 sm:py-4 sm:text-lg"
      iconClassName="mt-0.5 text-[#34749C] dark:text-blue-400"
      textClassName="font-medium leading-relaxed text-[#52617D] dark:text-gray-300"
    />
  );
}
