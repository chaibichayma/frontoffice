import { AffiliationRequests } from './affiliation-requests';
import { SentInvitationsSection } from './sent-invitations-section';

import type { SentInvitation } from '../types/sent-invitations.types';
import { TeamMembersSection } from './team-members-section';
import { MembersSection } from './members-section';
import { StructureVisitsSection } from './structure-visits-section';

export function TeamSection() {
  const handleAcceptRequest = (request: unknown) => {
    console.log('Demande acceptée :', request);
  };

  const handleRefuseRequest = (request: unknown) => {
    console.log('Demande refusée :', request);
  };

  const handleCancelInvitation = (invitation: SentInvitation) => {
    console.log('Invitation annulée :', invitation);
  };

  const handleInviteColleague = () => {
    console.log('Ouvrir le formulaire d’invitation');
  };

  return (
    <div className="w-full min-w-0 space-y-6">
      <AffiliationRequests
        onAccept={handleAcceptRequest}
        onRefuse={handleRefuseRequest}
      />

      <SentInvitationsSection
        onCancelInvitation={handleCancelInvitation}
        onInviteColleague={handleInviteColleague}
      />
      <TeamMembersSection
  onRemoveRole={(member) => {
    console.log('Retirer le rôle :', member);
  }}
  onInviteAdmin={() => {
    console.log('Inviter un administrateur');
  }}
/>

<MembersSection
  onInviteAsAdmin={(member) => {
    console.log('Inviter comme administrateur :', member);
  }}
  onRemoveMember={(member) => {
    console.log('Retirer le membre :', member);
  }}
/>

<StructureVisitsSection
  totalVisits={38}
  unconnectedVisitors={26}
/>
    </div>
  );
}