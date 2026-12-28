export interface StructureSortOption {
  label: string;
  value: string;
}

export interface StructuresPageData {
  title: string;
  description: string;
  totalStructures: number;
  sortOptions: StructureSortOption[];
}

export interface Structure {
  id: number;
  name: string;
  country: string;
  countryFlag: string;
  type: string;
  description: string;
  sectors: string[];
  avatar?: string;
  initials?: string;
  verified: boolean;
  to: string;
}

export interface StructureResultSectionProps {
  data: Structure[];
  totalStructures: number;
}