import { useState } from 'react';

import { IdentitySection } from './identity-section';
import { ActivitySection } from './ActivitySection';

import { publicProfileInfo } from '../data/public-profile.data';
import { activityInitialData } from '../data/activity.data';
import { initialSocialData } from '../../profile/data/social.data';

import type {
  IdentityFormData,
  PublicProfileVisibilityProps,
} from '../types/public-profile.types';

import type { ActivityFormData } from '../types/activity.types';
import type { SocialFormData } from '../../profile/types/social.types';

import { InfoBanner } from '../../../components/common/infobanner';
import { SocialSection } from './SocialSection';

const initialIdentity: IdentityFormData = {
  logo: null,
  denomination: 'Sahel Agri Coop',
  type: 'organization',
  subtype: 'cooperative',
  size: '10-49',
  sizeVisibility: 'public',
  creationYear: '2014',
  country: 'Tunisie',
  city: 'Mahdia',
  cityVisibility: 'public',
};

export function PublicProfileVisibility({
  items = publicProfileInfo,
}: PublicProfileVisibilityProps) {
  const [identity, setIdentity] =
    useState<IdentityFormData>(initialIdentity);

  const [activity, setActivity] =
    useState<ActivityFormData>(activityInitialData);

  const [social, setSocial] =
    useState<SocialFormData>(initialSocialData);

  const title = items.find(
    (item) => item.id === 'visibility-title',
  );

  const visibilityItems = items.filter(
    (item) =>
      item.id !== 'visibility-title' &&
      item.id !== 'notice',
  );

  const notice = items.find(
    (item) => item.id === 'notice',
  );

  const handleSaveIdentity = () => {
    console.log('Identité enregistrée :', identity);
  };

  const handleSaveActivity = () => {
    console.log('Activité enregistrée :', activity);
  };

  const handleSaveSocial = (data: SocialFormData) => {
    console.log('Coordonnées et réseaux sociaux enregistrés :', data);
  };

  return (
    <div className="w-full min-w-0 space-y-6">
      {/* PUBLIC PROFILE VISIBILITY */}
      <section className="w-full min-w-0 space-y-3">
        {title && (() => {
          const Icon = title.icon;

          return (
            <InfoBanner
              message={title.message}
              icon={<Icon size={19} />}
              className="text-base sm:text-lg font-bold"
            />
          );
        })()}

        <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
          {visibilityItems.map((item) => {
            const Icon = item.icon;

            return (
              <InfoBanner
                key={item.id}
                message={item.message}
                icon={<Icon size={19} />}
                className="w-fit text-base sm:text-lg font-medium"
              />
            );
          })}
        </div>

        {notice && (() => {
          const Icon = notice.icon;

          return (
            <InfoBanner
              message={notice.message}
              icon={<Icon size={19} />}
              className="items-start text-base sm:text-lg"
              textClassName="leading-relaxed"
            />
          );
        })()}
      </section>

      {/* IDENTITY SECTION */}
      <IdentitySection
        value={identity}
        onChange={setIdentity}
        onSave={handleSaveIdentity}
      />

      {/* ACTIVITY SECTION */}
      <ActivitySection
        value={activity}
        onChange={setActivity}
        onSave={handleSaveActivity}
      />

      {/* CONTACTS, DOCUMENTS AND SOCIAL NETWORKS */}
      <SocialSection
        value={social}
        onChange={setSocial}
        onSave={handleSaveSocial}
      />
    </div>
  );
}