import { Hourglass } from 'lucide-react';

import { ColoredBanner } from '../../../components/common/colored-banner';

export function OpportunityAlertBanner() {
  return (
    <ColoredBanner
      variant="warning"
      icon={<Hourglass size={25} strokeWidth={2} />}
      title="3 opportunités se clôturent dans les dix prochains jours :"
      description="elles apparaissent en premier ; les clôturées restent visibles en fin de liste. Chaque opportunité se lit librement ; le dossier et la façon de candidater s'ouvrent aux membres."
      buttonLabel="Créer un compte"
      buttonTo="/register"
      className="rounded-2xl px-5 py-4 sm:px-6 sm:py-5"
    />
  );
}