
export interface EventDocument {
  id: number;
  name: string;
  format: string;
  size: string;
  updatedAt?: string;
  downloadUrl?: string;
}

export interface EventDocumentsData {
  title: string;
  documents: EventDocument[];
}
