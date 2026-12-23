import { createElement } from 'react';

import {
  Send,
  Search,
  Sun,
  Handshake,
} from 'lucide-react';

import type { EventRequestData } from '../types/event-request.types';

export const eventRequestData: EventRequestData = {
  title: "Demander l’organisation d’un événement B2B",

  description:
    "Une demande que l’équipe BCD instruit, puis transforme en événement de réseautage.",

  cardTitle: 'Comment ça se passe',

  steps: [
    {
      id: 1,
      title: '1. Vous demandez',
      description: 'Vous décrivez l’événement souhaité.',
      actor: 'VOUS',
      icon: createElement(Send, { size: 20 }),
      variant: 'default',
    },
    {
      id: 2,
      title: '2. BCD instruit',
      description: 'L’équipe étudie la demande et vous contacte si besoin.',
      actor: 'ÉQUIPE BCD',
      icon: createElement(Search, { size: 20 }),
      variant: 'highlight',
    },
    {
      id: 3,
      title: '3. BCD crée',
      description:
        'L’équipe configure l’événement, les sessions et les inscriptions.',
      actor: 'ÉQUIPE BCD',
      icon: createElement(Sun, { size: 20 }),
      variant: 'highlight',
    },
    {
      id: 4,
      title: '4. L’événement ouvre',
      description: 'Il est publié ; vous en êtes co-organisateur.',
      actor: 'ENSEMBLE',
      icon: createElement(Handshake, { size: 20 }),
      variant: 'default',
    },
  ],

  information:
    'Il n’y a pas de bouton « Publier » : un événement de réseautage est toujours créé par l’équipe BCD, à partir de la demande d’une structure. Les experts peuvent publier dans l’Agenda, mais pas demander un événement de réseautage.',
};