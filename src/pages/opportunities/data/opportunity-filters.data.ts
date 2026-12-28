import type { OpportunityFiltersData } from '../types/opportunity-filters.types';

import {
  BriefcaseBusiness,
  CalendarDays,
  Globe,
  Layers3,
  Search,
  Tag,
  Hourglass,
} from 'lucide-react';

export const opportunityFiltersData: OpportunityFiltersData = {
  searchPlaceholder: 'Intitulé, compétence, localisation...',
  countryPlaceholder: 'Tous les pays',
  sectorPlaceholder: 'Tous les secteurs',

  typeOptions: [
    { label: "Appel d'offres", value: 'tender', count: 604 },
    { label: 'Appel à projets', value: 'project', count: 88 },
    { label: 'Appel à consultants', value: 'consultant', count: 57 },
    { label: 'Emploi', value: 'job', count: 521 },
    { label: 'Stage', value: 'internship', count: 267 },
  ],

  countryOptions: [
    { label: 'Tous les pays', value: 'all' },
    { label: 'Tunisie', value: 'tunisia' },
    { label: 'France', value: 'france' },
    { label: 'Maroc', value: 'morocco' },
    { label: 'Algérie', value: 'algeria' },
    { label: 'Égypte', value: 'egypt' },
    { label: 'Liban', value: 'lebanon' },
  ],

  sectorOptions: [
    { label: 'Tous les secteurs', value: 'all' },
    { label: 'Agriculture et agroalimentaire', value: 'agriculture' },
    { label: 'Commerce et distribution', value: 'commerce' },
    { label: 'Industrie', value: 'industry' },
    { label: 'Transport et logistique', value: 'logistics' },
    { label: 'Technologies et informatique', value: 'technology' },
    { label: 'Finance', value: 'finance' },
    { label: 'Environnement et énergie', value: 'environment' },
  ],

  closingDateOptions: [
    { label: 'Dans les 7 jours', value: '7days', count: 38 },
    { label: 'Dans les 30 jours', value: '30days', count: 214 },
    { label: 'Toutes les dates', value: 'all' },
  ],

  publicationDateOptions: [
    { label: 'Cette semaine', value: 'week', count: 96 },
    { label: 'Ce mois-ci', value: 'month', count: 402 },
    { label: 'Toutes les dates', value: 'all' },
  ],
};

export const opportunityFilterIcons = {
  search: Search,
  type: BriefcaseBusiness,
  country: Globe,
  sector: Layers3,
  closingDate: Hourglass,
  publicationDate: CalendarDays,
  category: Tag,
};