
import { useState } from 'react';
import { Eye } from 'lucide-react';


import { ProfileVisibilityInfo } from './components/profile-visibility-info';
import { profileCategoryTabs } from './data/profile.data';
import { PageHeader } from '../../components/common/pageheader';
import { AppButton } from '../../components/common/appbutton';
import { CategoryTabs } from '../../components/common/categorytabs';
import { IdentitySection } from './components/identity-section';
import { SearchSection } from './components/search-section';
import { SocialSection } from './components/social-section';
import { PrivateSection } from './components/private-section';
import { LanguagesSection } from './components/languages-section';

export function ProfilePage() {
  const [activeCategory, setActiveCategory] = useState('identity');

  return (
    <div className="w-full min-w-0 space-y-5">
      {/* PAGE HEADER */}
      <PageHeader
        title="Mon profil"
        description="Votre page membre : une seule page, visible des membres connectés. Chaque section s’enregistre séparément."
        className="mb-6"
      />

      {/* PROFILE ACTION */}
      <div className="flex flex-wrap items-center gap-3">
        <AppButton
          variant="outline"
          size="lg"
          label="Voir ma page membre"
          icon={<Eye size={20} />}
          to="/profile/member"
          className="w-full sm:w-auto"
        />
      </div>

      {/* PROFILE VISIBILITY */}
      <ProfileVisibilityInfo />

      {/* PROFILE CATEGORY TABS */}
      <CategoryTabs
        items={profileCategoryTabs}
        value={activeCategory}
        onChange={setActiveCategory}
        fullWidth
      />

      {/* ACTIVE CATEGORY CONTENT */}
      <div className="w-full min-w-0">
        {activeCategory === 'identity' && (
  <IdentitySection
    onSave={(data) => {
      console.log('Données à enregistrer :', data);
    }}
  />
)}

        {activeCategory === 'search' && (
  <SearchSection
    onSave={(data) => {
      console.log('Données enregistrées :', data);
    }}
  />
)}

        {activeCategory === 'social' && (
  <SocialSection
    onSave={(data) => {
      console.log('Données des réseaux sociaux :', data);
    }}
  />
)}

        {activeCategory === 'private' && (
  <PrivateSection
    onSave={(data) => {
      console.log('Informations privées :', data);
    }}
  />
)}

        {activeCategory === 'languages' && (
  <LanguagesSection
    onSave={(data) => {
      console.log('Préférences linguistiques :', data);
    }}
  />
)}
      </div>
    </div>
  );
}
