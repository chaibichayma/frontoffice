
export interface DeleteStructureData {
  title: string;
  description: string;
  administratorNotice: string;
  consequences: {
    id: string;
    message: string;
  }[];
  footerMessage: string;
  buttonLabel: string;
}

export interface DeleteStructureSectionProps {
  data?: DeleteStructureData;
  onDelete?: () => void;
}
