import type { VisibilityValue } from '@/components/common/visibilitycontrol';

export interface ContactFieldData {
  value: string;
  visibility: VisibilityValue;
}

export const contactInitialData = {
  website: {
    value: 'https://sahelagri.tn',
    visibility: 'public',
  },
  email: {
    value: 'contact@sahelagri.tn',
    visibility: 'members',
  },
  phone: {
    value: '+216 73 680 200',
    visibility: 'members',
  },
  address: {
    value: 'Route de Ksour Essef, Mahdia',
    visibility: 'members',
  },
  registrationNumber: 'B 0123452014',
  brochureName: 'Brochure-Sahel-Agri-Coop-2026.pdf',
  brochureDescription: 'PDF · 2,1 Mo · ajoutée le 3 mars 2026',
  facebook: 'https://www.facebook.com/sahelagricoop',
  linkedin: 'https://www.linkedin.com/company/sahel-agri-coop',
  x: '',
};