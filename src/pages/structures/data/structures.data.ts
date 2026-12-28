import type { StructuresPageData } from '../types/structures.types';

export const structuresPageData: StructuresPageData = {
  title: 'Structures',
  description: 'Les structures du réseau, filtrées selon votre projet.',
  totalStructures: 1990,

  sortOptions: [
    { label: 'Plus récentes', value: 'recent' },
    { label: 'Plus anciennes', value: 'oldest' },
    { label: 'Nom A à Z', value: 'name-asc' },
    { label: 'Nom Z à A', value: 'name-desc' },
  ],
};