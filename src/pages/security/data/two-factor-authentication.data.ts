import type { TwoFactorAuthenticationData } from '../types/two-factor-authentication.types';

export const twoFactorAuthenticationData: TwoFactorAuthenticationData = {
  title: 'Double authentification',

  enabledTitle: 'Activée',
  disabledTitle: 'Désactivée',

  description:
    'Facultative pour les membres. À chaque connexion, un code à usage unique est demandé en plus du mot de passe.',

  applicationTitle: 'Application d’authentification',

  applicationDescription:
    'Scannez un code avec Google Authenticator, Microsoft Authenticator ou une application équivalente, puis saisissez le code affiché.',

  actionLabel: 'Activer',
};