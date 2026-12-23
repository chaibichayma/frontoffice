import {
  Users,
  Video,
  MonitorSmartphone,
} from 'lucide-react';
import { CategoryTabItem } from '../../../components/common/categorytabs';
import { SelectOption } from '../../../components/common/selectfield';
import { MultiSelectOption } from '../../../components/common/multiselectfield';



export const eventFormatOptions: CategoryTabItem[] = [
  {
    value: 'in-person',
    label: 'En salle',
    icon: Users,
  },
  {
    value: 'online',
    label: 'En ligne',
    icon: Video,
  },
  {
    value: 'hybrid',
    label: 'Hybride',
    icon: MonitorSmartphone,
  },
];

export const durationOptions: SelectOption[] = [
  { label: 'Une demi-journée', value: 'half-day' },
  { label: '1 jour', value: '1-day' },
  { label: '2 jours', value: '2-days' },
  { label: '3 jours', value: '3-days' },
  { label: 'Plus de 3 jours', value: 'more-than-3-days' },
];

export const participantsOptions: SelectOption[] = [
  { label: 'Moins de 30', value: 'less-than-30' },
  { label: '30 à 60', value: '30-60' },
  { label: '60 à 100', value: '60-100' },
  { label: '100 à 200', value: '100-200' },
  { label: 'Plus de 200', value: 'more-than-200' },
];

export const sectorOptions: MultiSelectOption[] = [
  { label: 'Agriculture', value: 'agriculture' },
  { label: 'Agroalimentaire', value: 'agroalimentaire' },
  { label: 'Oléiculture', value: 'oleiculture' },
  { label: 'Produits de la mer', value: 'produits-de-la-mer' },
  { label: 'Économie bleue', value: 'economie-bleue' },
  { label: 'Énergie', value: 'energie' },
  { label: 'Énergies renouvelables', value: 'energies-renouvelables' },
  { label: 'BTP', value: 'btp' },
  { label: 'Matériaux de construction', value: 'materiaux-construction' },
  { label: 'Industrie', value: 'industrie' },
  { label: 'Ingénierie', value: 'ingenierie' },
  { label: 'Santé & MedTech', value: 'sante-medtech' },
  { label: 'Numérique', value: 'numerique' },
  { label: 'Commerce et distribution', value: 'commerce-distribution' },
  { label: 'Commerce en ligne', value: 'commerce-en-ligne' },
  { label: 'Logistique', value: 'logistique' },
  { label: 'Transport maritime', value: 'transport-maritime' },
  { label: 'Tourisme', value: 'tourisme' },
  { label: 'Textile', value: 'textile' },
  { label: 'Finance', value: 'finance' },
  { label: 'Services aux entreprises', value: 'services-entreprises' },
  { label: 'Formation', value: 'formation' },
  { label: 'Recherche et innovation', value: 'recherche-innovation' },
];

export const initialEventRequestFormData = {
  eventTitle: '',
  objective: '',
  format: 'hybrid',
  period: '',
  duration: '',
  countries: '',
  participants: '',
  sectors: [],
  contactName: '',
  structure: '',
  email: '',
  phone: '',
};