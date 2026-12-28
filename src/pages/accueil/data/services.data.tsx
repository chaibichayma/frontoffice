import {
  BookOpenText,
  Award,
  ArrowLeftRight,
  Building2,
  BriefcaseBusiness,
  Store,
} from 'lucide-react';
import { ServicesSectionData } from '../types/accueil.types';


export const servicesData: ServicesSectionData = {
  title: 'Nos services',
  description:
    'Six outils pour trouver, rencontrer et faire affaire dans toute la région.',

  items: [
    {
      id: 'structures',
      icon: <Building2 size={64} strokeWidth={1.8} />,
      title: 'Structures',
      description:
        'Identifiez et contactez directement les acteurs économiques de la région euro-méditerranéenne.',
      linkLabel: "Explorer l'annuaire",
      to: '/structures',
      accentColor: 'blue',
    },
    {
      id: 'experts',
      icon: <Award size={64} strokeWidth={1.8} />,
      title: 'Experts',
      description:
        "Trouvez l'expert reconnu qu'il vous faut, par secteur et par pays, et échangez sans intermédiaire.",
      linkLabel: 'Consulter les experts',
      to: '/experts',
      accentColor: 'blue',
    },
    {
      id: 'networking',
      icon: <ArrowLeftRight size={64} strokeWidth={1.8} />,
      title: 'Événements de réseautage',
      description:
        "Des rencontres d'affaires en ligne, en salle ou hybrides, pour transformer un contact en partenariat.",
      linkLabel: 'Voir les événements',
      to: '/networking-events',
      accentColor: 'maroon',
    },
    {
      id: 'marketplace',
      icon: <Store size={64} strokeWidth={1.8} />,
      title: 'Marché B2B',
      description:
        "Présentez vos produits et services, et découvrez l'offre des autres membres.",
      linkLabel: 'Parcourir le Marché B2B',
      to: '/marketplace',
      accentColor: 'blue',
    },
    {
      id: 'opportunities',
      icon: <BriefcaseBusiness size={64} strokeWidth={1.8} />,
      title: 'Opportunités',
      description:
        "Appels d'offres, appels à projets, emplois et stages publiés par les membres.",
      linkLabel: 'Voir les opportunités',
      to: '/opportunities',
      accentColor: 'blue',
    },
    {
      id: 'resources',
      icon: <BookOpenText size={64} strokeWidth={1.8} />,
      title: 'Ressources',
      description:
        "Guides, études et outils pratiques pour préparer vos projets à l'international.",
      linkLabel: 'Consulter les ressources',
      to: '/resources',
      accentColor: 'blue',
    },
  ],
};