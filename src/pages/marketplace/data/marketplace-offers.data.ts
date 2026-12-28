import type { MarketplaceOffer } from '../types/marketplace-offer.types';

function createPlaceholderImage(
  background: string,
  icon: 'cube' | 'sun',
): string {
  const illustration =
    icon === 'cube'
      ? `
        <g fill="none" stroke="#29345F" stroke-width="5"
           stroke-linecap="round" stroke-linejoin="round">
          <path d="M90 55 L130 75 L130 125 L90 145 L50 125 L50 75 Z"/>
          <path d="M50 75 L90 95 L130 75"/>
          <path d="M90 95 L90 145"/>
        </g>
      `
      : `
        <g fill="none" stroke="#29345F" stroke-width="5"
           stroke-linecap="round">
          <circle cx="90" cy="100" r="14"/>
          <path d="M90 45 V60 M90 140 V155 M35 100 H50 M130 100 H145
                   M51 61 L62 72 M118 128 L129 139
                   M51 139 L62 128 M118 72 L129 61"/>
        </g>
      `;

  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="180" height="180"
         viewBox="0 0 180 180">
      <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${background}"/>
          <stop offset="100%" stop-color="#FFFFFF" stop-opacity=".35"/>
        </linearGradient>
      </defs>
      <rect width="180" height="180" fill="url(#bg)"/>
      ${illustration}
      <rect x="0" y="176" width="180" height="4" fill="#29346F"/>
      <rect x="40" y="176" width="25" height="4" fill="#A12F35"/>
      <rect x="65" y="176" width="45" height="4" fill="#35749C"/>
    </svg>
  `;

  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

export const marketplaceOffersData: MarketplaceOffer[] = [
  {
    id: 'offer-1',
    title: 'Filets de dorade surgelés, calibre 200/300',
    type: 'product',
    structureName: 'Delta Foods',
    initials: 'DF',
    logoColor: '#34749C',
    country: 'Tunisie',
    countryFlag: '🇹🇳',
    verified: true,
    image: createPlaceholderImage('#A9D1F0', 'cube'),
    imageAlt: 'Illustration produit',
    buttonTo: '/marketplace/offer-1',
  },
  {
    id: 'offer-2',
    title: "Huile d'olive extra vierge biologique, vrac et conditionnée",
    type: 'product',
    structureName: 'Sahel Agri Coop',
    initials: 'SA',
    logoColor: '#34415F',
    country: 'Tunisie',
    countryFlag: '🇹🇳',
    verified: true,
    image: createPlaceholderImage('#D5E2B9', 'cube'),
    imageAlt: 'Illustration produit',
    buttonTo: '/marketplace/offer-2',
  },
  {
    id: 'offer-3',
    title: 'Transit et groupage maritime Tanger Med – Europe',
    type: 'service',
    structureName: 'Atlas Logistique',
    initials: 'AL',
    logoColor: '#29346F',
    country: 'Maroc',
    countryFlag: '🇲🇦',
    verified: true,
    image: createPlaceholderImage('#D9DDE8', 'sun'),
    imageAlt: 'Illustration service',
    buttonTo: '/marketplace/offer-3',
  },
  {
    id: 'offer-4',
    title: 'Logiciel de traçabilité pour exportateurs',
    type: 'service',
    structureName: 'Cèdre Numérique',
    initials: 'CN',
    logoColor: '#34415F',
    country: 'Liban',
    countryFlag: '🇱🇧',
    verified: true,
    image: createPlaceholderImage('#C8BDEB', 'sun'),
    imageAlt: 'Illustration service',
    buttonTo: '/marketplace/offer-4',
  },
  {
    id: 'offer-5',
    title: 'Analyseur sanguin portable NMT-4',
    type: 'product',
    structureName: 'Nile MedTech',
    initials: 'NM',
    logoColor: '#07566A',
    country: 'Égypte',
    countryFlag: '🇪🇬',
    verified: false,
    image: createPlaceholderImage('#A5DCE0', 'cube'),
    imageAlt: 'Illustration produit',
    buttonTo: '/marketplace/offer-5',
  },
  {
    id: 'offer-6',
    title: 'Ciment à haute résistance aux sulfates',
    type: 'product',
    structureName: 'Tassili Matériaux',
    initials: 'TM',
    logoColor: '#34415F',
    country: 'Algérie',
    countryFlag: '🇩🇿',
    verified: true,
    image: createPlaceholderImage('#D9CDB8', 'cube'),
    imageAlt: 'Illustration produit',
    buttonTo: '/marketplace/offer-6',
  },
  {
    id: 'offer-7',
    title: 'Transport international et livraison de marchandises',
    type: 'service',
    structureName: 'Express Cargo',
    initials: 'EC',
    logoColor: '#34749C',
    country: 'Tunisie',
    countryFlag: '🇹🇳',
    verified: true,
    image: createPlaceholderImage('#C6D9EC', 'sun'),
    imageAlt: 'Illustration service',
    buttonTo: '/marketplace/offer-7',
  },
  {
    id: 'offer-8',
    title: 'Dattes Deglet Nour de qualité export',
    type: 'product',
    structureName: 'Sahara Export',
    initials: 'SE',
    logoColor: '#9A713A',
    country: 'Tunisie',
    countryFlag: '🇹🇳',
    verified: true,
    image: createPlaceholderImage('#E8D5AC', 'cube'),
    imageAlt: 'Illustration produit',
    buttonTo: '/marketplace/offer-8',
  },
  {
    id: 'offer-9',
    title: 'Conseil et accompagnement à l’export',
    type: 'service',
    structureName: 'Global Trade Consulting',
    initials: 'GT',
    logoColor: '#536A91',
    country: 'France',
    countryFlag: '🇫🇷',
    verified: true,
    image: createPlaceholderImage('#C6D4E9', 'sun'),
    imageAlt: 'Illustration service',
    buttonTo: '/marketplace/offer-9',
  },
];