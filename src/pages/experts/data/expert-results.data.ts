import type { ExpertResultSectionData } from '../types/expert-results.types';

export const expertResultsData: ExpertResultSectionData = {
  initialVisibleCount: 6,
  loadMoreCount: 3,

  banner: {
    title: 'Vous parcourez les experts en visiteur.',
    description:
      "Les fiches se lisent librement ; le téléphone, le site, le CV et la messagerie s'ouvrent avec un compte gratuit.",
    buttonLabel: 'Créer un compte',
    buttonTo: '/register',
  },

  experts: [
    {
      id: '1',
      name: 'Nina Simon',
      position: 'Conseillère en commerce international',
      country: 'Tunisie',
      countryFlag: '🇹🇳',
      description:
        'Accompagne les PME agroalimentaires vers la grande distribution européenne.',
      sectors: ['Agroalimentaire', 'Commerce et distribution'],
      verified: true,
      to: '/partners/experts/1',
    },
    {
      id: '2',
      name: 'Miles Davies',
      position: 'Avocat en droit des affaires',
      country: 'Maroc',
      countryFlag: '🇲🇦',
      description:
        'Contrats de distribution, implantation de filiales et arbitrage commercial.',
      sectors: ['Services aux entreprises'],
      verified: true,
      to: '/partners/experts/2',
    },
    {
      id: '3',
      name: 'Jimmi Hendrix',
      position: 'Ingénieur conseil, énergie solaire',
      country: 'Italie',
      countryFlag: '🇮🇹',
      description:
        'Études de faisabilité et suivi de chantier pour des centrales photovoltaïques.',
      sectors: ['Énergies renouvelables', 'Ingénierie', 'Industrie'],
      verified: false,
      to: '/partners/experts/3',
    },
    {
      id: '4',
      name: 'Etta James',
      position: 'Consultante en marketing digital',
      country: 'Maroc',
      countryFlag: '🇲🇦',
      description:
        "Stratégies d'export en ligne, places de marché et marques employeur.",
      sectors: ['Numérique', 'Services aux entreprises', 'Commerce en ligne'],
      verified: true,
      to: '/partners/experts/4',
    },
    {
      id: '5',
      name: 'Bibi King',
      position: 'Conseiller en tourisme et hôtellerie',
      country: 'Grèce',
      countryFlag: '🇬🇷',
      description:
        "Positionnement d'établissements et coopération entre destinations méditerranéennes.",
      sectors: ['Tourisme', 'Économie bleue'],
      verified: false,
      to: '/partners/experts/5',
    },
    {
      id: '6',
      name: 'Chuck Berri',
      position: 'Analyste financier, fintech',
      country: 'Liban',
      countryFlag: '🇱🇧',
      description:
        "Évaluation d'entreprises, levées de fonds et paiements transfrontaliers.",
      sectors: ['Finance', 'Numérique', 'Services aux entreprises'],
      verified: true,
      to: '/partners/experts/6',
    },
  ],
};