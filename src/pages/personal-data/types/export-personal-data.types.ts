import type { ReactNode } from 'react';

export interface ExportPersonalDataItem {
  title: string;
  description: string;
  icon: ReactNode;
}

export interface ExportPersonalDataData {
  title: string;
  description: string;
  lastExport: ExportPersonalDataItem;
  footerMessage: string;
  buttonLabel: string;
}

export interface ExportPersonalDataSectionProps {
  data?: ExportPersonalDataData;
  onPrepareExport?: () => void;
}