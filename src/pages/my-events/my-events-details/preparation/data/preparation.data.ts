import type { PreparationData } from '../types/preparation.types';

export const preparationData: PreparationData = {
  title: 'Ma préparation',
  description: "Un fil qui vous accompagne jusqu'au jour J.",

  steps: [
    {
      id: 'profile',
      title: 'Profil complété',
      description:
        'Votre fiche est complète à 72 %. Les participants la consultent avant d’accepter un rendez-vous.',
      completed: true,
    },
    {
      id: 'search',
      title: 'Ce que je cherche',
      description:
        'Distributeur, financement ; Italie et Espagne. Repris de votre profil.',
      completed: true,
    },
    {
      id: 'presence',
      title: 'Présence déclarée',
      description: 'En salle et en ligne, les deux jours.',
      completed: true,
    },
    {
      id: 'appointments',
      title: 'Premiers rendez-vous pris',
      description: '5 rendez-vous sur 21 créneaux. Visez-en au moins 8.',
      completed: false,
      actionLabel: 'Compléter',
    },
  ],
};