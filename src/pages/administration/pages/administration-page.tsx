
import { useState } from 'react';
import { Eye } from 'lucide-react';

import { PageHeader } from '../../../components/common/pageheader';
import { AppButton } from '../../../components/common/appbutton';
import { AdministrationTabs } from '../components/administration-tabs';

import {
  administrationTabDescriptions,
} from '../data/administration.data';

import type {
  AdministrationPageProps,
  AdministrationTabValue,
} from '../types/administration.types';
import { TeamSection } from '../components/team-section';
import { PublicProfileVisibility } from '../components/public-profile-visibility';
import { VerificationSection } from '../components/verification-section';
import { DeleteStructureSection } from '../components/delete-structure-section';

export function AdministrationPage({
  onOpenPublicProfile,
}: AdministrationPageProps) {
  const [activeTab, setActiveTab] =
    useState<AdministrationTabValue>('team');



  return (
    <div className="w-full min-w-0 space-y-6">
      {/* PAGE HEADER */}
      <PageHeader
        title="Administration de Sahel Agri Coop"
        description="La fiche publique, les personnes et les droits de la structure."
        actions={
          <AppButton
            variant="outline"
            size="md"
            icon={<Eye size={21} />}
            onClick={onOpenPublicProfile}
            className="shrink-0"
          >
            Voir la fiche publique
          </AppButton>
        }
      />

      {/* NAVIGATION */}
      <AdministrationTabs
        value={activeTab}
        onChange={setActiveTab}
      />

      {/* SELECTED TAB CONTENT */}
      <div className="w-full min-w-0">

        {/* TAB COMPONENTS */}
        {activeTab === 'team' && (
  <div className="mt-6">
    <TeamSection />
  </div>
)}

        {activeTab === 'public-profile' && (
          <div className="mt-6">
            <PublicProfileVisibility />
          </div>
        )}

        {activeTab === 'verification' && (
  <div className="mt-6 w-full min-w-0">
    <VerificationSection />
  </div>
)}


        {activeTab === 'settings' && (
  <div className="mt-6 w-full min-w-0">
    <DeleteStructureSection
      onDelete={() => {
        console.log('Demande de suppression de la structure');
      }}
    />
  </div>
)}
      </div>
    </div>
  );
}
