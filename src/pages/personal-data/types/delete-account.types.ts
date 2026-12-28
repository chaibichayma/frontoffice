import type { ReactNode } from 'react';

export interface DeleteAccountItem {
  id: number;
  icon: ReactNode;
  message: string;
}

export interface DeleteAccountData {
  title: string;
  description: string;
  items: DeleteAccountItem[];
  warningTitle: string;
  warningDescription: string;
  footerMessage: string;
  deleteButtonLabel: string;
}

export interface DeleteAccountSectionProps {
  data?: DeleteAccountData;
  onDelete?: () => void;
}