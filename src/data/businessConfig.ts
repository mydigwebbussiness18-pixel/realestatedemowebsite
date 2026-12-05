export type Language = 'en' | 'gu';

export type InquiryIntent =
  | 'general'
  | 'flat'
  | 'bungalow'
  | 'shop'
  | 'office'
  | 'land'
  | 'plot'
  | 'sell'
  | 'rent';

/**
 * Centralized theme tokens and layout switches.
 * Edit values here to customize colors, fonts, logo crest, and visible sections across the site.
 */
export const SITE_CUSTOMIZATION = {
  colors: {
    navy: '#102B46',
    gold: '#C5A46D',
    goldAccessible: '#7C5E2B',
    ivory: '#F6F4EF',
    charcoal: '#252525',
  },
  fonts: {
    display: '"Cormorant Garamond", "Noto Sans Gujarati", Georgia, serif',
    body: '"Plus Jakarta Sans", "Noto Sans Gujarati", system-ui, -apple-system, sans-serif',
  },
  showBrandCrest: true,
  sections: {
    officeShowcase: true,
    propertyCategories: true,
    featuredProperties: true,
    landSpecialists: true,
    whyChoose: true,
    aboutUs: true,
    googleReviews: true,
    contact: true,
    floatingWhatsApp: true,
  },
} as const;

export const BUSINESS_CONFIG = {
  brandName: 'RAJ REAL ESTATE',
  founderName: 'Jagdishsinh Vaghela',
  gujaratiTagline: 'ગાંધીનગરનું જૂનું અને જાણીતું વિશ્વસનીય નામ',
  englishTagline: 'Your Trusted Real Estate Partner in Gandhinagar',
  primaryPhoneDisplay: '93284 01717',
  primaryPhoneHref: 'tel:+919328401717',
  secondaryPhoneDisplay: '097251 52599',
  secondaryPhoneHref: 'tel:+919725152599',
  founderPhoneDisplay: '+91 97251 52599',
  founderPhoneHref: 'tel:+919725152599',
  founderWhatsappE164: '919725152599',
  whatsappNumberE164: '919328401717',
  address:
    '5, Sarthak Era, Surya Road, Near Pramukh Horizon, Sargasan, Gandhinagar, Gujarat 382419, India.',
  shortLocation: 'Sargasan, Gandhinagar, Gujarat',
  googleBusinessProfile: {
    rating: '4.9',
    reviewCount: 18,
    category: 'Real Estate Builders & Construction Company',
    // Replace with the verified Google Business Profile share link when supplied
    profileUrl:
      'https://www.google.com/maps/search/?api=1&query=RAJ+REAL+ESTATE+5+Sarthak+Era+Surya+Road+Sargasan+Gandhinagar+Gujarat+382419',
    mapsEmbedQuery:
      'https://maps.google.com/maps?q=Sarthak%20Era%20Sargasan%20Gandhinagar%20Gujarat%20382419&t=&z=15&ie=UTF8&iwloc=&output=embed',
  },
  // Replace any generated or WebP/AVIF path below with actual company photography when available
  images: {
    heroVilla: '/src/assets/images/hero_luxury_villa_1796506850746.jpg',
    apartmentInterior: '/src/assets/images/luxury_apartment_interior_1796506850730.jpg',
    bungalowExterior: '/src/assets/images/independent_bungalow_exterior_1796506851264.jpg',
    commercialOffice: '/src/assets/images/commercial_office_showroom_1796506851122.jpg',
    aerialLandPlots: '/src/assets/images/aerial_land_plots_1796506851623.jpg',
    agriculturalLand: '/src/assets/images/agricultural_investment_land_1796506851764.jpg',
    officePhoto: '/assets/aistudio/image_6361947e.png',
    brandLogo: '/assets/aistudio/image_eb9a8f70.png',
  },
} as const;

export function buildWhatsAppUrl(
  customMessage?: string,
  phoneE164: string = BUSINESS_CONFIG.whatsappNumberE164
): string {
  const message =
    customMessage ||
    'Hello RAJ REAL ESTATE, I am interested in your property services. Please share more details.';
  return `https://wa.me/${phoneE164}?text=${encodeURIComponent(message)}`;
}

export function getIntentWhatsAppMessage(intent: InquiryIntent, subject?: string): string {
  const label = subject ? ` (${subject})` : '';
  switch (intent) {
    case 'flat':
      return `Hello RAJ REAL ESTATE, I am looking for a Flat / Luxury Apartment in Gandhinagar${label}. Please share available options and details.`;
    case 'bungalow':
      return `Hello RAJ REAL ESTATE, I am interested in a Bungalow / Independent House in Gandhinagar${label}. Kindly share more information.`;
    case 'shop':
      return `Hello RAJ REAL ESTATE, I am inquiring about a Commercial Shop / Showroom space in Gandhinagar${label}. Please share available details.`;
    case 'office':
      return `Hello RAJ REAL ESTATE, I am looking for Commercial Office Space in Gandhinagar${label}. Please share suitable options.`;
    case 'land':
      return `Hello RAJ REAL ESTATE, I would like to inquire about Land properties (Residential / Commercial / Agricultural / Investment)${label}. Please connect with me.`;
    case 'plot':
      return `Hello RAJ REAL ESTATE, I am interested in buying or selling a Plot in Gandhinagar${label}. Please share current guidance and details.`;
    case 'sell':
      return `Hello RAJ REAL ESTATE, I want to sell my property in Gandhinagar${label}. Please assist me with valuation and buyer inquiries.`;
    case 'rent':
      return `Hello RAJ REAL ESTATE, I am looking for a Rental / Lease property in Gandhinagar${label}. Kindly share suitable options.`;
    case 'general':
    default:
      return 'Hello RAJ REAL ESTATE, I am interested in your property services. Please share more details.';
  }
}
