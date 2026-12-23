
import type { PublicationsData } from '../types/publications.types';

export const publicationsData: PublicationsData = {
  title: 'Publications de Sahel Agri Coop',

  description:
    'Produits, services et opportunités publiés au nom de la structure. Chaque publication, et chaque modification, est relue par l’équipe BCD avant sa mise en ligne.',

  statsDescription:
    '3 en ligne, 2 en attente de validation, 1 refusée, 1 masquée, 1 brouillon · vues et contacts sur 30 jours',

  stats: {
    total: 7,
    online: 3,
    toValidate: 2,
    toCorrect: 2,
  },

  publications: [
    {
      id: 'pub-001',
      title: 'Huile d’olive extra vierge biologique, bidon 5 L',
      type: 'Produit',
      status: 'online',
      modified: 'modifiée 12 oct.',
      views: 214,
      contacts: 9,
      organization: 'Sahel Agri Coop',
    },
    {
      id: 'pub-002',
      title: 'Conditionnement sous marque distributeur',
      type: 'Service',
      status: 'pending',
      modified: 'modifiée hier',
      views: 88,
      contacts: 3,
      organization: 'Sahel Agri Coop',
      notice: 'La version validée reste en ligne pendant la relecture.',
    },
    {
      id: 'pub-003',
      title: 'Huile d’olive en vrac pour professionnels',
      type: 'Produit',
      status: 'online',
      modified: 'modifiée le 10 oct.',
      views: 176,
      contacts: 7,
      organization: 'Sahel Agri Coop',
    },
    {
      id: 'pub-004',
      title: 'Distribution de produits agricoles',
      type: 'Service',
      status: 'pending',
      modified: 'modifiée le 9 oct.',
      views: 65,
      contacts: 2,
      organization: 'Sahel Agri Coop',
    },
    {
      id: 'pub-005',
      title: 'Recherche de partenaires commerciaux',
      type: 'Opportunité',
      status: 'refused',
      modified: 'modifiée le 8 oct.',
      views: 42,
      contacts: 1,
      organization: 'Sahel Agri Coop',
    },
    {
      id: 'pub-006',
      title: 'Huile d’olive traditionnelle',
      type: 'Produit',
      status: 'hidden',
      modified: 'modifiée le 7 oct.',
      views: 31,
      contacts: 0,
      organization: 'Sahel Agri Coop',
    },
    {
      id: 'pub-007',
      title: 'Nouvelle offre de conditionnement',
      type: 'Service',
      status: 'draft',
      modified: 'enregistrée le 6 oct.',
      views: 0,
      contacts: 0,
      organization: 'Sahel Agri Coop',
    },
  ],
};
