
import type { CurrentAffiliation } from '../types/affiliation.types';

export const currentAffiliation: CurrentAffiliation = {
  id: 'affiliation-001',

  organizationName: 'Sahel Agri Coop',
  organizationLogo: undefined,
  organizationInitials: 'SA',

  city: 'Mahdia',
  country: 'Tunisie',
  organizationType: 'Organisation',
  isVerified: true,

  status: {
    label: 'Affiliation active',
    variant: 'success',
  },

  role: 'Directrice export',
  roleDescription:
    'Affiché sur la fiche de la structure, dans la liste des membres.',

  isAdministrator: true,
  administrationLabel: 'Vous êtes administratrice',

  since: 'Depuis mars 2024',
  canLeave: true,
};
