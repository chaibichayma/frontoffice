export interface StructureRepresentative {
  id: string;
  name: string;
  position: string;
  appointmentLabel?: string;
}

export interface RepresentedStructure {
  id: string;
  name: string;
  verified: boolean;
  countryFlag: string;
  country: string;
  sector: string;
  icon: 'citrus' | 'waves' | 'compass' | 'building';
  representatives: StructureRepresentative[];
}

export interface RepresentedStructuresData {
  title: string;
  totalCount: number;
  structures: RepresentedStructure[];
  information: string;
}