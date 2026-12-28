
import type { AgendaPageData } from '../types/agenda.types';


export const agendaPageData: AgendaPageData = {
  title: 'Agenda',
  description: 'Salons, forums et conférences relayés par BCD dans la région.',
  totalEvents: 175,

  sortOptions: [
    { label: 'Date la plus proche', value: 'nearest' },
    { label: 'Date la plus éloignée', value: 'furthest' },
    { label: 'Les plus récents', value: 'recent' },
  ],

  eventTypes: [
    { label: 'Salon', value: 'salon', count: 38 },
    { label: 'Conférence', value: 'conference', count: 54 },
    { label: 'Forum', value: 'forum', count: 22 },
    { label: 'Webinaire', value: 'webinaire', count: 61 },
    { label: 'Atelier', value: 'atelier', count: 17 },
    { label: 'Journée portes ouvertes', value: 'portes-ouvertes', count: 9 },
  ],

  countries: [
    { label: 'Tous les pays', value: '' },
    { label: 'Tunisie', value: 'tunisie' },
    { label: 'France', value: 'france' },
    { label: 'Maroc', value: 'maroc' },
    { label: 'Algérie', value: 'algerie' },
    { label: 'Italie', value: 'italie' },
    { label: 'Espagne', value: 'espagne' },
  ],

  sectors: [
    { label: 'Tous les secteurs', value: '' },
    { label: 'Agroalimentaire', value: 'agroalimentaire' },
    { label: 'Énergie', value: 'energie' },
    { label: 'Logistique', value: 'logistique' },
    { label: 'Numérique', value: 'numerique' },
    { label: 'Santé & MedTech', value: 'sante-medtech' },
    { label: 'Économie bleue', value: 'economie-bleue' },
  ],

  dateOptions: [
    { label: 'Ce mois-ci', value: 'this-month' },
    { label: 'Les 3 prochains mois', value: 'next-3-months' },
    { label: "Toute l'année", value: 'all-year' },
  ],
};

