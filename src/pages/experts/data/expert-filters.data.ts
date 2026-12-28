import type { ExpertFiltersData } from '../types/expert-filters.types';

export const expertFiltersData: ExpertFiltersData = {
  title: 'Filtres',

  searchPlaceholder: 'Nom, compétence, mission...',

  domains: [
    { label: 'Commerce international', value: 'commerce-international', count: 212 },
    { label: 'Droit des affaires', value: 'droit-affaires', count: 96 },
    { label: 'Financement de projets', value: 'financement-projets', count: 143 },
    { label: 'Énergies renouvelables', value: 'energies-renouvelables', count: 88 },
    { label: 'Logistique', value: 'logistique', count: 121 },
    { label: 'Marketing international', value: 'marketing-international', count: 74 },
    { label: 'Transport maritime', value: 'transport-maritime', count: 65 },
    { label: 'Développement commercial', value: 'developpement-commercial', count: 102 },
    { label: 'Fiscalité', value: 'fiscalite', count: 54 },
    { label: 'Industrie', value: 'industrie', count: 89 },
    { label: 'Informatique', value: 'informatique', count: 110 },
    { label: 'Ressources humaines', value: 'ressources-humaines', count: 42 },
    { label: 'Conseil stratégique', value: 'conseil-strategique', count: 77 },
    { label: 'Qualité et certification', value: 'qualite-certification', count: 51 },
  ],

  countries: [
    { label: 'Tunisie', value: 'tunisie' },
    { label: 'France', value: 'france' },
    { label: 'Maroc', value: 'maroc' },
    { label: 'Algérie', value: 'algerie' },
    { label: 'Italie', value: 'italie' },
    { label: 'Allemagne', value: 'allemagne' },
    { label: 'Égypte', value: 'egypte' },
  ],

  sectors: [
    { label: 'Agroalimentaire', value: 'agroalimentaire' },
    { label: 'Agriculture', value: 'agriculture' },
    { label: 'Industrie', value: 'industrie' },
    { label: 'Transport et logistique', value: 'transport-logistique' },
    { label: 'Énergie', value: 'energie' },
    { label: 'Technologies', value: 'technologies' },
  ],

  languages: [
    { label: 'Français', value: 'francais', count: 804 },
    { label: 'Anglais', value: 'anglais', count: 932 },
    { label: 'Arabe', value: 'arabe', count: 611 },
    { label: 'Espagnol', value: 'espagnol', count: 248 },
    { label: 'Italien', value: 'italien', count: 197 },
    { label: 'Allemand', value: 'allemand', count: 84 },
    { label: 'Portugais', value: 'portugais', count: 63 },
    { label: 'Chinois', value: 'chinois', count: 45 },
    { label: 'Turc', value: 'turc', count: 38 },
    { label: 'Russe', value: 'russe', count: 31 },
    { label: 'Néerlandais', value: 'neerlandais', count: 22 },
    { label: 'Japonais', value: 'japonais', count: 15 },
  ],

  targetCountries: [
    { label: 'France', value: 'france' },
    { label: 'Allemagne', value: 'allemagne' },
    { label: 'Italie', value: 'italie' },
    { label: 'Canada', value: 'canada' },
    { label: 'Maroc', value: 'maroc' },
    { label: 'Tunisie', value: 'tunisie' },
  ],

  objectives: [
    { label: 'Client', value: 'client', count: 318 },
    { label: 'Partenaire technique', value: 'partenaire-technique', count: 142 },
    { label: 'Financement', value: 'financement', count: 61 },
    { label: 'Expertise ou conseil', value: 'expertise-conseil', count: 96 },
    { label: 'Accompagnement', value: 'accompagnement', count: 74 },
    { label: 'Formation', value: 'formation', count: 52 },
    { label: 'Mise en relation', value: 'mise-en-relation', count: 43 },
    { label: 'Autre', value: 'autre', count: 18 },
  ],

  verification: {
    label: 'Vérifiés uniquement',
    count: 488,
  },

  countryPlaceholder: 'Tous les pays',
  sectorPlaceholder: 'Tous les secteurs',
  targetCountryPlaceholder: 'Tous les pays ciblés',
};