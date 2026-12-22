
import type { PrivateFormData } from '../types/private.types';
import type { SelectOption } from '@/components/common/selectfield';

export const initialPrivateData: PrivateFormData = {
  phone: '+216 73 680 214',
  civility: 'madame',
  ageRange: '35-44',
};

export const civilityOptions: SelectOption[] = [
  {
    label: 'Madame',
    value: 'madame',
  },
  {
    label: 'Monsieur',
    value: 'monsieur',
  },
  {
    label: 'Autre',
    value: 'other',
  },
];

export const ageRangeOptions: SelectOption[] = [
  {
    label: '18 à 24 ans',
    value: '18-24',
  },
  {
    label: '25 à 34 ans',
    value: '25-34',
  },
  {
    label: '35 à 44 ans',
    value: '35-44',
  },
  {
    label: '45 à 54 ans',
    value: '45-54',
  },
  {
    label: '55 à 64 ans',
    value: '55-64',
  },
  {
    label: '65 ans et plus',
    value: '65+',
  },
];

export const privateVisibilityLabels = {
  phone: 'Privé',
  statistics: 'Privé · statistiques seulement',
};


