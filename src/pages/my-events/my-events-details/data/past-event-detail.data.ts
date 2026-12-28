import type { PastEventAppointment, PastEventContactsData, PastEventDetailData } from '../types/past-event-detail.types';

export const pastEventDetails: PastEventDetailData[] = [
  {
    // Même ID que dans past-events.data.ts
    eventId: 'rendez-vous-energie-solaire',

    eventPageUrl: '/events/rendez-vous-energie-solaire',

    statistics: [
      {
        number: 212,
        label: 'participants',
      },
      {
        number: 58,
        label: 'structures',
      },
      {
        number: 640,
        label: 'rendez-vous tenus',
      },
    ],

    description:
      "Une journée consacrée à l’énergie solaire, réunissant les professionnels et les acteurs du secteur pour échanger et développer des opportunités de collaboration.",

    documents: [
      {
        id: 'bilan-energie-solaire-2026',
        name: 'Bilan de l’édition 2026.pdf',
        format: 'PDF',
        size: '2,1 Mo',
        downloadUrl: '/media/documents/bilan-edition-2026.pdf',
      },
    ],
  },
];


export const pastEventAppointments: PastEventAppointment[] = [
  {
    id: 'appointment-1',
    name: 'Chuck Berri',
    date: '18 juin, 10 h 00',
    location: 'en salle, table 4',
    status: 'Tenu',
    statusVariant: 'success',
  },
  {
    id: 'appointment-2',
    name: 'Nina Simon',
    date: '18 juin, 15 h 30',
    location: 'en ligne',
    status: 'Tenu',
    statusVariant: 'success',
  },
  {
    id: 'appointment-3',
    name: 'Jimmi Hendrix',
    date: '19 juin, 09 h 30',
    location: 'en salle',
    status: 'Annulé',
    statusVariant: 'danger',
  },
];


export const pastEventContacts: PastEventContactsData[] = [
  {
    eventId: 'rendez-vous-energie-solaire',

    contacts: [
      {
        id: 'chuck-berri',
        name: 'Chuck Berri',
        initials: 'CB',
        company: 'Office méditerranéen des PME',
        meetingDate: 'rencontré le 18 juin, en salle',
        meetingMode: 'En salle',
        privateNote:
          'Intéressé par nos huiles bio pour son salon de mars ; envoyer le catalogue.',
      },
      {
        id: 'nina-simon',
        name: 'Nina Simon',
        initials: 'NS',
        company: 'Experte',
        meetingDate: 'rencontrée le 18 juin, en ligne',
        meetingMode: 'En ligne',
        privateNote: 'Diagnostic export proposé en janvier.',
      },
    ],
  },
];