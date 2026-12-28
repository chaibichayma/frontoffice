import type { ConsentData } from '../types/consent.types';

export const consentData: ConsentData = {
  title: 'Mes consentements',

  description:
    'Révocables à tout moment ; le changement s’applique immédiatement.',

  items: [
    {
      id: 'newsletter',
      title: 'Lettre d’information mensuelle',
      description: 'Les nouveautés du réseau, une fois par mois.',
      enabled: true,
    },
    {
      id: 'analytics',
      title: 'Mesure d’audience',
      description:
        'Statistiques de visite agrégées, pour améliorer les pages.',
      enabled: false,
    },
    {
      id: 'external-content',
      title: 'Contenus externes',
      description:
        'Vidéos et cartes intégrées dans les pages d’événement.',
      enabled: true,
    },
  ],

  manageCookiesLabel: 'Gérer les cookies de ce navigateur',
};