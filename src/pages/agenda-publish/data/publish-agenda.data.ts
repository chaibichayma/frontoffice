import type {
  PublishAgendaData,
  PublishAgendaFormData,
} from '../types/publish-agenda.types';

export const publishAgendaData: PublishAgendaData = {
  title: 'Publier un événement Agenda',
  description:
    'Salon, conférence, webinaire : un événement que les membres consultent, sans inscription sur BCD.',

  organizationName: 'Sahel Agri Coop',

  organizationDescription:
    'Vous publiez au nom de la structure, que vous administrez. Un expert administrateur choisit ici entre « en mon nom » et « au nom de la structure ».',

  formTitle: 'Informations sur l’événement',

  reviewMessage:
    'Relu par l’équipe BCD avant la mise en ligne.',

  eventTypes: [
    { label: 'Journée portes ouvertes', value: 'open-day' },
    { label: 'Salon', value: 'salon' },
    { label: 'Conférence', value: 'conference' },
    { label: 'Webinaire', value: 'webinar' },
    { label: 'Formation', value: 'training' },
    { label: 'Autre', value: 'other' },
  ],

  countries: [
    { label: 'Tunisie', value: 'Tunisie' },
    { label: 'France', value: 'France' },
    { label: 'Maroc', value: 'Maroc' },
    { label: 'Algérie', value: 'Algérie' },
    { label: 'Italie', value: 'Italie' },
    { label: 'Autre', value: 'Autre' },
  ],

  sectors: [
    { label: 'Agriculture', value: 'Agriculture' },
    { label: 'Agroalimentaire', value: 'Agroalimentaire' },
    { label: 'Oléiculture', value: 'Oléiculture' },
    { label: 'Produits de la mer', value: 'Produits de la mer' },
    { label: 'Économie bleue', value: 'Économie bleue' },
    { label: 'Énergie', value: 'Énergie' },
    { label: 'Énergies renouvelables', value: 'Énergies renouvelables' },
    { label: 'BTP', value: 'BTP' },
    { label: 'Matériaux de construction', value: 'Matériaux de construction' },
    { label: 'Industrie', value: 'Industrie' },
    { label: 'Ingénierie', value: 'Ingénierie' },
    { label: 'Santé & MedTech', value: 'Santé & MedTech' },
    { label: 'Numérique', value: 'Numérique' },
    { label: 'Finance', value: 'Finance' },
    { label: 'Services aux entreprises', value: 'Services aux entreprises' },
    { label: 'Formation', value: 'Formation' },
    { label: 'Recherche et innovation', value: 'Recherche et innovation' },
  ],
};

export const initialPublishAgendaData: PublishAgendaFormData = {
  banner: null,
  poster: null,
  title: 'Journées portes ouvertes de la coopérative',
  eventType: 'open-day',
  description:
    'Deux jours pour visiter nos oliveraies et notre moulin, rencontrer les producteurs et déguster la récolte 2026. Accueil des acheteurs professionnels sur rendez-vous le vendredi.',
  startDate: '2026-11-20',
  endDate: '2026-11-21',
  isOnline: false,
  location: 'Route de Ksour Essef, Mahdia',
  country: 'Tunisie',
  sectors: ['Agriculture', 'Agroalimentaire', 'Oléiculture'],
  externalLink: 'https://sahelagri.tn/portes-ouvertes',
};