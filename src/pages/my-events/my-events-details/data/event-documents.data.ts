
import type { EventDocumentsData } from '../types/event-documents.types';

export const eventDocumentsData: EventDocumentsData = {
  title: 'Documents',

  documents: [
    {
      id: 1,
      name: 'Programme détaillé',
      format: 'PDF',
      size: '820 Ko',
      updatedAt: 'mis à jour le 27 oct.',
    },
    {
      id: 2,
      name: 'Plan du Palais des congrès',
      format: 'PDF',
      size: '1,4 Mo',
    },
    {
      id: 3,
      name: 'Guide du participant en ligne.pdf',
      format: 'PDF',
      size: '640 Ko',
    },
  ],
};
