import { MemberProfile } from "../types/member.types";


export const memberProfile: MemberProfile = {
  id: 1,

  firstName: 'Janice',
  lastName: 'Joplin',
  fullName: 'Janice Joplin',

  position: 'Directrice export',
  organization: 'Sahel Agri Coop',

  country: 'Tunisie',
  countryFlag: '🇹🇳',

  languages: ['Français', 'arabe'],

  role: 'Membre',

  avatar: '/images/member-placeholder.png',

  editProfilePath: '/profile/edit',

  metadata: [
    {
      label: 'Statut',
      value: 'Membre',
      icon: 'users',
    },
    {
      label: 'Pays',
      value: 'Tunisie',
      icon: 'map-pin',
    },
    {
      label: 'Langues',
      value: 'Français, arabe',
      icon: 'languages',
    },
  ],

  presentation: {
  title: 'Présentation',
  description:
    "Je dirige l’export de Sahel Agri Coop, coopérative de 340 oléiculteurs du Sahel tunisien. Je cherche des distributeurs fiables en Europe du Sud.",
},


needs: {
  title: 'Ce que je cherche',

  description:
    "Des distributeurs en Italie et en Espagne pour notre huile d’olive biologique, et un financement pour une seconde ligne de conditionnement.",

  objectivesTitle: 'Objectifs',

  objectives: [
    'Distributeur',
    'Financement',
  ],

  countriesTitle: 'Pays cibles',

  countries: [
    {
      name: 'Italie',
      flag: '🇮🇹',
    },
    {
      name: 'Espagne',
      flag: '🇪🇸',
    },
  ],
},


sectors: {
  title: "Secteurs d’activité",
  sectors: [
    {
      name: 'Agroalimentaire',
      isPrimary: true,
    },
    {
      name: 'Logistique',
      isPrimary: false,
    },
  ],
},

affiliation: {
  title: 'Affiliation',
  organization: 'Sahel Agri Coop',
  city: 'Mahdia',
  country: 'Tunisie',
  countryFlag: '🇹🇳',
  description: 'Administratrice de la structure depuis mars 2024.',
  logo: '/images/sahel-agri-coop.png',
  verified: true,
  organizationPath: '/partners/structures/sahel-agri-coop',
},

socialPrivacy: {
  socialTitle: 'Réseaux sociaux',

  socialLinks: [
    {
      platform: 'LinkedIn',
      url: 'https://www.linkedin.com/',
      icon: 'linkedin',
    },
  ],

  privacy: {
    title: 'Jamais affiché',
    description:
      'Email, téléphone et site d’un membre ne figurent jamais sur sa page : on lui écrit par la messagerie BCD.',
  },
},
};
