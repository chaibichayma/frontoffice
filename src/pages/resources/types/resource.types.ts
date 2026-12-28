import type { ReactNode } from 'react';
import type { StatusBadgeVariant } from '../../../components/common/statusbadge';

export interface ResourceMetaItem {
  id: string;
  content: ReactNode;
}

export interface Resource {
  id: string;
  image: string;
  imageAlt: string;

  type: string;
  typeVariant?: StatusBadgeVariant;

  format: string;
  formatVariant?: StatusBadgeVariant;

  title: string;
  description: string;

  metaItems: ReactNode[];

  buttonLabel?: string;
  to?: string;
  onClick?: () => void;

  isLocked?: boolean;
}