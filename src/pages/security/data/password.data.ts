import type { PasswordData } from '../types/password.types';

export const passwordData: PasswordData = {
  title: 'Mot de passe',

  modifiedDate: 'Modifié le 12 septembre 2026.',

  currentPasswordLabel: 'Mot de passe actuel',

  newPasswordLabel: 'Nouveau mot de passe',

  showLabel: 'Afficher',

  hideLabel: 'Masquer',

  strengthLabel: 'Robustesse',

  requirements: [
    {
      id: 'minLength',
      label: '8 caractères au moins',
    },
    {
      id: 'number',
      label: 'Un chiffre',
    },
    {
      id: 'letter',
      label: 'Une lettre',
    },
    {
      id: 'strongLength',
      label: '12 caractères ou un symbole',
    },
  ],

  buttonLabel: 'Changer le mot de passe',
};