import type { MultiSelectOption } from '@/components/common/multiselectfield';

export const activitySectorOptions: MultiSelectOption[] = [
  { value: 'agriculture', label: 'Agriculture' },
  { value: 'agroalimentaire', label: 'Agroalimentaire' },
  { value: 'oleiculture', label: 'Oléiculture' },
  { value: 'produits-mer', label: 'Produits de la mer' },
  { value: 'economie-bleue', label: 'Économie bleue' },
  { value: 'energie', label: 'Énergie' },
  { value: 'energies-renouvelables', label: 'Énergies renouvelables' },
  { value: 'btp', label: 'BTP' },
  { value: 'materiaux-construction', label: 'Matériaux de construction' },
  { value: 'industrie', label: 'Industrie' },
  { value: 'ingenierie', label: 'Ingénierie' },
  { value: 'sante-medtech', label: 'Santé & MedTech' },
  { value: 'numerique', label: 'Numérique' },
  { value: 'commerce-distribution', label: 'Commerce et distribution' },
  { value: 'e-commerce', label: 'Commerce en ligne' },
  { value: 'logistique', label: 'Logistique' },
  { value: 'transport-maritime', label: 'Transport maritime' },
  { value: 'tourisme', label: 'Tourisme' },
  { value: 'textile', label: 'Textile' },
  { value: 'finance', label: 'Finance' },
  { value: 'services-entreprises', label: 'Services aux entreprises' },
  { value: 'formation', label: 'Formation' },
  { value: 'recherche-innovation', label: 'Recherche et innovation' },
];

export const activityInitialData = {
  sectors: ['agriculture', 'agroalimentaire', 'oleiculture'],
  description:
    "Coopérative de 340 oléiculteurs du Sahel tunisien, huile d'olive extra vierge et biologique. Créée en 2014, elle exporte vers l’Italie, l’Espagne et le Canada.",
  descriptionVisibility: 'public' as const,
  shortDescription:
    "Coopérative de 340 oléiculteurs du Sahel tunisien, huile d'olive extra vierge et biologique.",
  shortDescriptionVisibility: 'public' as const,
  offers: [
    'Huile d’olive extra vierge',
    'Huile biologique certifiée',
    'Conditionnement sous marque',
  ],
  offersVisibility: 'public' as const,
  seeks: ['Embouteilleur partenaire'],
  seeksVisibility: 'public' as const,
};