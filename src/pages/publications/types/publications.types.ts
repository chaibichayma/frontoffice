
export type PublicationStatus =
  | 'online'
  | 'pending'
  | 'refused'
  | 'hidden'
  | 'draft';

export type PublicationType =
  | 'Produit'
  | 'Service'
  | 'Opportunité';

export interface Publication {
  id: string;
  title: string;
  type: PublicationType;
  status: PublicationStatus;
  modified: string;
  views: number;
  contacts: number;
  organization: string;
  notice?: string;
}

export interface PublicationStats {
  total: number;
  online: number;
  toValidate: number;
  toCorrect: number;
}

export interface PublicationsData {
  title: string;
  description: string;
  statsDescription: string;
  stats: PublicationStats;
  publications: Publication[];
}

export interface PublicationsSectionProps {
  data?: PublicationsData;
  onCreate?: () => void;
  onEdit?: (publication: Publication) => void;
  onHide?: (publication: Publication) => void;
  onDelete?: (publication: Publication) => void;
}
