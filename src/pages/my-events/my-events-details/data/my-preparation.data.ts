
import type { MyPreparationData } from '../types/my-preparation.types';

export const myPreparationData: MyPreparationData = {
  title: 'Ma préparation',
  completedSteps: 3,
  totalSteps: 4,

  steps: [
    {
      id: 1,
      title: 'Profil complété',
      description:
        'Votre fiche est complète à 72 %. Les participants la consultent avant d’accepter un rendez-vous.',
      completed: true,
    },
    {
      id: 2,
      title: 'Ce que je cherche',
      description:
        'Distributeur, financement ; Italie et Espagne. Repris de votre profil.',
      completed: true,
    },
    {
      id: 3,
      title: 'Présence déclarée',
      description:
        'En salle et en ligne, les deux jours.',
      completed: true,
    },
    {
      id: 4,
      title: 'Premiers rendez-vous pris',
      description:
        '5 rendez-vous sur 21 créneaux. Visez-en au moins 8.',
      completed: false,
      actionLabel: 'Compléter',
    },
  ],
};
