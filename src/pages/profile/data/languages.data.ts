
import type { LanguagesFormData } from '../types/languages.types';
import type { SelectOption } from '@/components/common/selectfield';

export const initialLanguagesData: LanguagesFormData = {
  interfaceLanguage: 'fr',
  contentLanguage: 'fr',
};

export const languageOptions: SelectOption[] = [
  {
    label: 'Français',
    value: 'fr',
  },
  {
    label: 'English',
    value: 'en',
  },
  
];

export const contentLanguageOptions: SelectOption[] = [
  ...languageOptions,
  {
    label: 'Aucune seconde langue',
    value: '',
  },
];

export const languageNotes = {
  interface: 'Les emails suivent ce choix.',
  content:
    'La seconde langue est facultative. Sans elle, vos textes s’affichent avec « Disponible en français uniquement ».',
};
