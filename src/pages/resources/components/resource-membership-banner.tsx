import { LockKeyhole } from 'lucide-react';

import { ColoredBanner } from '../../../components/common/colored-banner';

interface ResourceMembershipBannerProps {
  className?: string;
  buttonTo?: string;
}

export function ResourceMembershipBanner({
  className,
  buttonTo = '/register',
}: ResourceMembershipBannerProps) {
  return (
    <ColoredBanner
      variant="primary"
      icon={<LockKeyhole size={24} strokeWidth={2} />}
      title="La consultation et le téléchargement sont réservés aux membres."
      description="Vous voyez ici le titre, le type et la date de chaque ressource."
      buttonLabel="Créer un compte"
      buttonTo={buttonTo}
      className={className}
    />
  );
}