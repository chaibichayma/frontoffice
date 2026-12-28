import type { SelectOption } from '../../../components/common/selectfield';

interface ResourcesPageData {
  title: string;
  description: string;
  totalResources: number;
  sortOptions: SelectOption[];
}

export const resourcesPageData: ResourcesPageData = {
  title: 'Ressources',
  description:
    'Guides, études et modèles partagés par les membres du réseau.',
  totalResources: 3540,

  sortOptions: [
    { label: 'Plus récentes', value: 'recent' },
    { label: 'Plus anciennes', value: 'oldest' },
    { label: 'Plus consultées', value: 'popular' },
    { label: 'Ordre alphabétique', value: 'alphabetical' },
  ],
};