import type { AvailabilityData } from '../types/availability.types';

export const availabilityData: AvailabilityData = {
  title: 'Mes disponibilités',

  description:
    'Les autres participants ne voient que les créneaux où vous êtes libre.',

  options: [
    {
      label: 'Sam. 14 matin',
      value: 'saturday-morning',
    },
    {
      label: 'Sam. 14 après-midi',
      value: 'saturday-afternoon',
    },
    {
      label: 'Dim. 15 matin',
      value: 'sunday-morning',
    },
    {
      label: 'Dim. 15 après-midi',
      value: 'sunday-afternoon',
    },
  ],

  defaultSelected: [
    'saturday-morning',
    'saturday-afternoon',
    'sunday-morning',
  ],

  footerMessage: 'Les rendez-vous déjà pris ne sont pas touchés.',

  saveLabel: 'Enregistrer',
};