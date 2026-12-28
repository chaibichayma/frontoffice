import { PageHeader } from '../../../components/common/pageheader';
import { ConsentSection } from './consent-section';
import { DeleteAccountSection } from './delete-account-section';
import { ExportPersonalDataSection } from './export-personal-data-section';
import { PersonalDataInfoSection } from './personal-data-info-section';

export function PersonalDataSection() {
  const handleOpenPrivacyPolicy = () => {
    console.log('Ouverture de la politique de confidentialité');
  };

  const handlePrepareExport = () => {
    console.log('Préparation de l’export des données');
  };
  const handleDeleteAccount = () => {
    console.log('Demande de suppression du compte');
  };

  return (
    <div className="w-full min-w-0 space-y-6">
      <PageHeader
        title="Mes données personnelles"
        description="Vos droits, exercés directement d’ici, sans écrire à personne."
      />

      <PersonalDataInfoSection
        onOpenPrivacyPolicy={handleOpenPrivacyPolicy}
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
  {/* À gauche */}
  <ExportPersonalDataSection
    onPrepareExport={handlePrepareExport}
  />

  {/* À droite */}
  <ConsentSection
    onConsentChange={(id, enabled) => {
      console.log('Consentement modifié :', id, enabled);
    }}
    onManageCookies={() => {
      console.log('Gestion des cookies');
    }}
  />
</div>
<DeleteAccountSection
        onDelete={handleDeleteAccount}
      />
    </div>
  );
}