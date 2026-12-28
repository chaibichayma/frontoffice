import { PageHeader } from '../../../components/common/pageheader';
import { DiscreetNavigationSection } from './discreet-navigation-section';
import { LoginEmailSection } from './login-email-section';
import { PasswordSection } from './password-section';
import { TwoFactorAuthenticationSection } from './two-factor-authentication-section';

export function SecuritySection() {
  const handleChangeEmail = () => {
    console.log('Changer l’adresse email');
  };

  return (
    <div className="w-full min-w-0 space-y-6">
      <PageHeader
        title="Sécurité"
        description="Votre email de connexion, votre mot de passe et la façon dont vous apparaissez quand vous consultez une fiche."
        className="mb-0"
      />

<div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
  {/* COLONNE GAUCHE */}
  <div className="flex min-w-0 flex-col gap-6">
    <LoginEmailSection
      onChangeEmail={handleChangeEmail}
    />

    <PasswordSection
      onSubmit={(values) => {
        console.log('Modification du mot de passe :', values);
      }}
    />
  </div>

  {/* COLONNE DROITE */}
  <div className="flex min-w-0 flex-col gap-6">
    <TwoFactorAuthenticationSection
      onToggle={(enabled) => {
        console.log('Double authentification :', enabled);
      }}
      onActivate={() => {
        console.log('Configurer l’application d’authentification');
      }}
    />

    <DiscreetNavigationSection
      onToggle={(enabled) => {
        console.log('Navigation discrète :', enabled);
      }}
    />
  </div>
</div>
    </div>
  );
}