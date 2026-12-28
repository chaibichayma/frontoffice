import type { NewsPageData } from '../types/news.types';

export const newsPageData: NewsPageData = {
  title: 'Actualités',
  description:
    "Ce qui bouge dans l'écosystème économique euro-méditerranéen.",

  categories: [
    { label: 'Tous', value: 'all' },
    { label: 'Agroalimentaire', value: 'agroalimentaire' },
    { label: 'Énergie', value: 'energie' },
    { label: 'Logistique', value: 'logistique' },
    { label: 'Numérique', value: 'numerique' },
    { label: 'Santé & MedTech', value: 'sante-medtech' },
    { label: 'Économie bleue', value: 'economie-bleue' },
  ],

  dateOptions: [
    { label: 'Toutes les dates', value: 'all' },
    { label: "Aujourd'hui", value: 'today' },
    { label: 'Cette semaine', value: 'week' },
    { label: 'Ce mois-ci', value: 'month' },
    { label: 'Cette année', value: 'year' },
  ],
};