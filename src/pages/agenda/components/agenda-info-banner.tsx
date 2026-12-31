import { Info } from 'lucide-react';

import { ColoredBanner } from '../../../components/common/colored-banner';

export function AgendaInfoBanner() {
  return (
    <ColoredBanner
      icon={<Info size={20} strokeWidth={2} />}
      title="BCD relaie ces événements."
      description="L'inscription se fait directement auprès de chaque organisateur, depuis la fiche de l'événement."
      variant="info"
      className="rounded-xl !p-3 sm:!p-4"
      contentClassName="items-center gap-3"
    />
  );
}