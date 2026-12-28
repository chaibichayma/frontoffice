export type MarketplaceOfferType = 'product' | 'service';

export interface MarketplaceOffer {
  id: string;
  title: string;
  type: MarketplaceOfferType;
  structureName: string;
  initials: string;
  logoColor: string;
  country: string;
  countryFlag: string;
  verified: boolean;
  image: string;
  imageAlt: string;
  buttonTo: string;
}