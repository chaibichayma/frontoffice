
import { useState } from 'react';

import {
  Home,
  ChevronRight,
  Eye,
  Pencil,
  Users,
  MapPin,
  Languages,
  UserRound,
} from 'lucide-react';

import { memberProfile } from '../data/member.data';

import { WhiteCard } from '@/components/common/whitecard';
import { InlineMeta } from '@/components/common/inline-meta';
import { AppButton } from '@/components/common/appbutton';
import { InfoBanner } from '@/components/common/infobanner';
import { Header } from '@/layouts/demo1/components/header';
import { MainNavbar } from '@/layouts/demo1/components/main-navbar';
import { MemberPresentation } from '../components/MemberPresentation';
import { MemberNeeds } from '../components/MemberNeeds';
import { MemberSectors } from '../components/MemberSectors';
import { MemberAffiliation } from '../components/MemberAffiliation';
import { MemberSocialPrivacy } from '../components/MemberSocialPrivacy';
import { Breadcrumb } from '@/layouts/demo1/components/breadcrumb';

const metaIcons = {
  users: Users,
  'map-pin': MapPin,
  languages: Languages,
};

export function MemberPage() {
  const member = memberProfile;
  const [imageError, setImageError] = useState(false);

  return (
    <div className="w-full min-w-0 min-h-screen bg-[#F0F3FA] dark:bg-[#111827]">
        <Header />
        <MainNavbar />

      {/* BREADCRUMB */}
<div className="w-full border-y border-[#E1E6F0] bg-[#F5F7FB] dark:border-gray-700 dark:bg-gray-900">
  <div className="mx-auto w-full max-w-[1560px] px-4 py-4 sm:px-6 lg:px-8">
    <Breadcrumb
  items={[
    { title: 'Accueil', path: '/' },
    { title: 'Mon espace', path: '/dashboard' },
    { title: member.fullName },
  ]}
  className="!mb-0 !text-sm !font-normal !text-[#64748B]"
/>
  </div>
</div>

      {/* MAIN CONTENT */}
      <main className="relative min-h-[calc(100vh-190px)] w-full overflow-hidden">

        {/* BLUE COVER */}
        <div className="absolute inset-x-0 top-0 h-[210px] bg-gradient-to-r from-[#29346F] to-[#31558B]" />

        {/* CONTENT CONTAINER */}
        <div className="relative mx-auto w-full max-w-[1560px] px-4 pb-12 pt-16 sm:px-6 lg:px-8 lg:pt-[104px]">

          {/* MEMBER PROFILE CARD */}
          <WhiteCard
            padding="none"
            showHeader={false}
            className="rounded-2xl border border-[#E1E6F0] shadow-md"
            contentClassName="!px-5 !py-3 sm:!px-6 sm:!py-4 lg:!px-7 lg:!py-4"
          >
            <div className="flex min-w-0 flex-col gap-5 sm:flex-row sm:items-center sm:gap-7">

              {/* AVATAR */}
              <div className="flex size-[100px] shrink-0 items-center justify-center overflow-hidden rounded-xl bg-[#EAF1FA] sm:size-[125px]">

                {!imageError && member.avatar ? (
                  <img
                    src={member.avatar}
                    alt={`Photo de ${member.fullName}`}
                    onError={() => setImageError(true)}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <UserRound
                    className="size-20 text-[#9DB3D2] sm:size-24"
                    strokeWidth={1.2}
                  />
                )}

              </div>

              {/* MEMBER DETAILS */}
              <div className="min-w-0 flex-1">

                <h1 className="break-words text-3xl font-bold tracking-tight text-[#171F45] dark:text-white sm:text-3xl lg:text-3xl">
                  {member.fullName}
                </h1>

                <p className="mt-2 text-base text-[#52617D] dark:text-gray-300 sm:text-lg lg:text-xl">
                  {member.position}
                  {' · '}
                  {member.organization}
                </p>

                {/* MEMBER METADATA */}
                <InlineMeta
                  className="mt-5 gap-x-5 gap-y-3"
                  items={member.metadata.map((item) => {
                    const Icon = metaIcons[item.icon];

                    return (
                      <>
                        <Icon size={18} />

                        <span
                          className={
                            item.icon === 'users'
                              ? 'font-semibold text-[#52617D] dark:text-gray-300'
                              : ''
                          }
                        >
                          {item.value}
                        </span>

                        {item.icon === 'map-pin' && (
                          <span className="text-lg">
                            {member.countryFlag}
                          </span>
                        )}
                      </>
                    );
                  })}
                />

              </div>

              {/* EDIT PROFILE BUTTON */}
              <div className="flex shrink-0 sm:self-start">

                <AppButton
                  to={member.editProfilePath}
                  variant="outline"
                  size="md"
                  icon={<Pencil size={17} />}
                  label="Modifier mon profil"
                />

              </div>

            </div>
          </WhiteCard>

          {/* INFORMATION BANNER */}
          <InfoBanner
            icon={<Eye size={19} />}
            message={
              <>
                <strong className="font-bold">
                  Vous voyez votre page comme les autres membres.
                </strong>{' '}
                Elle n’a pas d’aperçu public : un visiteur non connecté est
                invité à se connecter. Les autres membres y trouvent le bouton
                « Envoyer un message ».
              </>
            }
            className="mt-5 px-3 sm:px-5"
          />

          {/* MEMBER PRESENTATION */}
{/* MEMBER DETAILS - TWO COLUMNS */}
<div className="mt-6 grid grid-cols-1 items-start gap-6 lg:grid-cols-3">

  {/* LEFT COLUMN */}
  <div className="flex min-w-0 flex-col gap-6 lg:col-span-2">

    {/* MEMBER PRESENTATION */}
    <MemberPresentation
      presentation={member.presentation}
    />

    {/* MEMBER NEEDS */}
    <MemberNeeds
      needs={member.needs}
    />

    {/* MEMBER SECTORS */}
    <MemberSectors
      sectors={member.sectors}
    />

  </div>

  {/* RIGHT COLUMN */}
  <div className="flex min-w-0 flex-col gap-6">

    {/* MEMBER AFFILIATION */}
    <MemberAffiliation
      affiliation={member.affiliation}
    />

    {/* MEMBER SOCIAL NETWORKS AND PRIVACY */}
    <MemberSocialPrivacy
      data={member.socialPrivacy}
    />

  </div>

</div>

        </div>
      </main>
    </div>
  );
}
