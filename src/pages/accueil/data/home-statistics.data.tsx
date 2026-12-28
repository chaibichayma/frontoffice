
import {
  Building2,
  UserRound,
  Globe,
  FileText,
  Table2,
  Box,
  UsersRound,
  CalendarDays,
} from 'lucide-react';

import type { HomeStatisticsData } from '../types/home-statistics.types';

export const homeStatisticsData: HomeStatisticsData = {
  title: 'La plateforme en chiffres',
  description: "Le réseau tel qu'il se présente aujourd'hui.",

  statistics: [
    {
      id: 'structures',
      value: 2847,
      label: 'Structures',
      icon: <Building2 size={52} strokeWidth={1.7} />,
    },
    {
      id: 'experts',
      value: 1204,
      label: 'Experts',
      icon: <UserRound size={52} strokeWidth={1.7} />,
    },
    {
      id: 'countries',
      value: 68,
      label: 'Pays représentés',
      icon: <Globe size={52} strokeWidth={1.7} />,
    },
    {
      id: 'opportunities',
      value: 1392,
      label: 'Opportunités ouvertes',
      icon: <FileText size={52} strokeWidth={1.7} />,
    },
    {
      id: 'resources',
      value: 3540,
      label: 'Ressources et documents',
      icon: <Table2 size={52} strokeWidth={1.7} />,
    },
    {
      id: 'products',
      value: 1876,
      label: 'Produits et services',
      icon: <Box size={52} strokeWidth={1.7} />,
    },
    {
      id: 'members',
      value: 9310,
      label: 'Inscrits',
      icon: <UsersRound size={52} strokeWidth={1.7} />,
    },
    {
      id: 'events',
      value: 1047,
      label: 'Événements à venir',
      icon: <CalendarDays size={52} strokeWidth={1.7} />,
    },
  ],
};
