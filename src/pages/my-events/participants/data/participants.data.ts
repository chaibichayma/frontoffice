
import type { ParticipantsData } from '../types/participants.types';

export const participantsData: ParticipantsData = {
  title: 'Participants qui pourraient vous intéresser',

  description:
    "D'après les secteurs, les pays et ce que vous cherchez",

  searchCriteria: 'distributeur, financement ; Italie, Espagne',

  participants: [
    {
      id: 1,
      name: 'Billie Holiday',
      position: 'Responsable export',
      organization: 'Consorzio Agrumi Etna',
      country: 'Italie',
      countryFlag: '🇮🇹',
      sector: 'Agroalimentaire',
      verified: true,
      relevanceMessage:
        'Secteur Agroalimentaire en commun ; pays Italie, que vous ciblez.',
      appointmentLabel: 'Rendez-vous',
    },
    {
      id: 2,
      name: 'Muddy Waterz',
      position: 'Acheteur grande distribution',
      organization: 'Consorzio Agrumi Etna',
      country: 'Italie',
      countryFlag: '🇮🇹',
      sector: 'Distribution',
      relevanceMessage:
        'Vous cherchez un distributeur ; il achète pour la grande distribution en Italie.',
      appointmentLabel: 'Rendez-vous',
    },
    {
      id: 3,
      name: 'Ella Fitzgerald',
      position: 'Experte en financement de projets',
      independent: true,
      country: 'Espagne',
      countryFlag: '🇪🇸',
      sector: 'Financement',
      verified: true,
      relevanceMessage:
        "Vous cherchez un financement ; c'est son domaine, en Espagne.",
      status: 'RDV le 14 à 10 h 30',
      statusVariant: 'success',
      appointmentLabel: 'Autre',
    },
  ],
};
