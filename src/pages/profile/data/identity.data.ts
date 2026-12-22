
import type { SelectOption } from '@/components/common/selectfield';
import type { MultiSelectOption } from '@/components/common/multiselectfield';
import type { IdentityFormData } from '../types/identity.types';

export const identityInitialData: IdentityFormData = {
  firstName: 'Janice',
  lastName: 'Joplin',
  position: 'Directrice export',
  country: 'TN',
  description:
    'Je dirige l’export de Sahel Agri Coop, coopérative de 340 oléiculteurs du Sahel tunisien. Je cherche des distributeurs fiables en Europe du Sud.',
  languages: ['fr', 'ar'],
  sectors: ['agroalimentaire', 'logistique'],
  photo: null,
};

export const countryOptions: SelectOption[] = [
  { label: 'Tunisie', value: 'TN' },
  { label: 'France', value: 'FR' },
  { label: 'Maroc', value: 'MA' },
  { label: 'Algérie', value: 'DZ' },
  { label: 'Italie', value: 'IT' },
  { label: 'Espagne', value: 'ES' },
  { label: 'Allemagne', value: 'DE' },
  { label: 'Canada', value: 'CA' },
  { label: 'Belgique', value: 'BE' },
  { label: 'Portugal', value: 'PT' },
];

export const languageOptions: MultiSelectOption[] = [
  { label: 'Français', value: 'fr' },
  { label: 'Anglais', value: 'en' },
  { label: 'Arabe', value: 'ar' },
  { label: 'Espagnol', value: 'es' },
  { label: 'Italien', value: 'it' },
  { label: 'Allemand', value: 'de' },
  { label: 'Portugais', value: 'pt' },
  { label: 'Grec', value: 'el' },
  { label: 'Turc', value: 'tr' },
  { label: 'Maltais', value: 'mt' },
  { label: 'Albanais', value: 'sq' },
  { label: 'Croate', value: 'hr' },
];

export const sectorOptions: MultiSelectOption[] = [
  { label: 'Agriculture', value: 'agriculture' },
  { label: 'Agroalimentaire', value: 'agroalimentaire' },
  { label: 'Oléiculture', value: 'oleiculture' },
  { label: 'Produits de la mer', value: 'produits-mer' },
  { label: 'Économie bleue', value: 'economie-bleue' },
  { label: 'Énergie', value: 'energie' },
  { label: 'Énergies renouvelables', value: 'energies-renouvelables' },
  { label: 'BTP', value: 'btp' },
  { label: 'Matériaux de construction', value: 'materiaux' },
  { label: 'Industrie', value: 'industrie' },
  { label: 'Ingénierie', value: 'ingenierie' },
  { label: 'Santé & MedTech', value: 'sante' },
  { label: 'Numérique', value: 'numerique' },
  { label: 'Commerce et distribution', value: 'commerce' },
  { label: 'Commerce en ligne', value: 'ecommerce' },
  { label: 'Logistique', value: 'logistique' },
  { label: 'Transport maritime', value: 'transport-maritime' },
  { label: 'Tourisme', value: 'tourisme' },
  { label: 'Textile', value: 'textile' },
  { label: 'Finance', value: 'finance' },
  { label: 'Services aux entreprises', value: 'services' },
  { label: 'Formation', value: 'formation' },
  { label: 'Recherche et innovation', value: 'recherche' },
];
