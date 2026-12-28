import { LockKeyhole } from 'lucide-react';

import { ColoredBanner } from '../../../components/common/colored-banner';

interface StructureMembershipBannerProps {
  buttonTo?: string;
  onButtonClick?: () => void;
  className?: string;
}

export function StructureMembershipBanner({
  buttonTo,
  onButtonClick,
  className,
}: StructureMembershipBannerProps) {
  return (
    <ColoredBanner
      icon={<LockKeyhole size={24} strokeWidth={2.2} />}
      title="Vous parcourez le catalogue en visiteur."
      description="Les fiches se lisent librement ; les coordonnées et la messagerie s'ouvrent avec un compte gratuit, créé en deux minutes environ."
      buttonLabel="Créer un compte"
      buttonTo={buttonTo}
      onButtonClick={onButtonClick}
      variant="primary"
      className={className}
    />
  );
}