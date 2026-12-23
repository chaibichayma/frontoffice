
import type { TeamMember } from '../types/team-members.types';

export const teamMembers: TeamMember[] = [
  {
    id: '1',
    name: 'Janice Joplin',
    role: 'Directrice export',
    image: '/images/janice.jpg',
    isCurrentUser: true,
    canRemoveRole: false,
  },
  {
    id: '2',
    name: 'Aretha Franklyn',
    role: 'Directrice générale',
    image: '/images/aretha.jpg',
    canRemoveRole: true,
  },
];
