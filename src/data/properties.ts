import { BUSINESS_CONFIG, type InquiryIntent } from './businessConfig';

export type CategoryFilter = 'all' | 'residential' | 'commercial' | 'land';
export type TransactionMode = 'all' | 'buy' | 'sell' | 'rent' | 'lease';

export interface PropertyCategoryItem {
  id: string;
  filterGroup: CategoryFilter;
  searchTypeValue: string;
  titleEn: string;
  titleGu: string;
  subtitleEn: string;
  subtitleGu: string;
  image?: string;
  webpSrc?: string;
  avifSrc?: string;
  svgVariant?: 'shop' | 'commercial-land';
  intent: InquiryIntent;
}

export interface DemoPropertyItem {
  id: string;
  categoryGroup: Exclude<CategoryFilter, 'all'>;
  searchTypeValue: string;
  categoryLabelEn: string;
  categoryLabelGu: string;
  titleEn: string;
  titleGu: string;
  locationEn: string;
  locationGu: string;
  locationKey: string;
  sizeEn: string;
  sizeGu: string;
  bedsBathsEn?: string;
  bedsBathsGu?: string;
  pricePlaceholderEn: string;
  pricePlaceholderGu: string;
  budgetKey: 'under-50l' | '50l-1cr' | '1cr-2.5cr' | '2.5cr-plus';
  transactions: Exclude<TransactionMode, 'all'>[];
  summaryEn: string;
  summaryGu: string;
  highlightsEn: string[];
  highlightsGu: string[];
  image?: string;
  webpSrc?: string;
  avifSrc?: string;
  svgVariant?: 'shop' | 'commercial-land';
  intent: InquiryIntent;
}

export const PROPERTY_CATEGORIES: PropertyCategoryItem[] = [
  {
    id: 'luxury-flats',
    filterGroup: 'residential',
    searchTypeValue: 'luxury-flats',
    titleEn: 'Luxury Flats',
    titleGu: 'લક્ઝરી ફ્લેટ્સ',
    subtitleEn: '3 & 4 BHK modern residences',
    subtitleGu: '૩ અને ૪ BHK આધુનિક ફ્લેટ્સ',
    image: BUSINESS_CONFIG.images.apartmentInterior,
    intent: 'flat',
  },
  {
    id: 'premium-bungalows',
    filterGroup: 'residential',
    searchTypeValue: 'premium-bungalows',
    titleEn: 'Premium Bungalows',
    titleGu: 'પ્રીમિયમ બંગલા',
    subtitleEn: 'Independent villas & twin homes',
    subtitleGu: 'સ્વતંત્ર બંગલા અને વિલા',
    image: BUSINESS_CONFIG.images.bungalowExterior,
    intent: 'bungalow',
  },
  {
    id: 'residential-plots',
    filterGroup: 'land',
    searchTypeValue: 'residential-plots',
    titleEn: 'Residential Plots',
    titleGu: 'રહેણાંક પ્લોટ્સ',
    subtitleEn: 'Gated & open residential plots',
    subtitleGu: 'રહેણાંક વિકાસ પ્લોટ્સ',
    image: BUSINESS_CONFIG.images.aerialLandPlots,
    intent: 'plot',
  },
  {
    id: 'commercial-shops',
    filterGroup: 'commercial',
    searchTypeValue: 'commercial-shops',
    titleEn: 'Commercial Shops',
    titleGu: 'કોમર્શિયલ દુકાનો',
    subtitleEn: 'High-visibility retail storefronts',
    subtitleGu: 'શોરૂમ અને રિટેલ દુકાનો',
    svgVariant: 'shop',
    intent: 'shop',
  },
  {
    id: 'office-spaces',
    filterGroup: 'commercial',
    searchTypeValue: 'office-spaces',
    titleEn: 'Office Spaces',
    titleGu: 'ઓફિસ સ્પેસ',
    subtitleEn: 'Corporate suites & business hubs',
    subtitleGu: 'કોર્પોરેટ અને વ્યવસાયિક ઓફિસો',
    image: BUSINESS_CONFIG.images.commercialOffice,
    intent: 'office',
  },
  {
    id: 'agricultural-land',
    filterGroup: 'land',
    searchTypeValue: 'agricultural-land',
    titleEn: 'Agricultural Land',
    titleGu: 'ખેતીની જમીન',
    subtitleEn: 'Fertile parcels & green holdings',
    subtitleGu: 'ખેતીલાયક જમીન અને ફાર્મ લેન્ડ',
    image: BUSINESS_CONFIG.images.agriculturalLand,
    intent: 'land',
  },
  {
    id: 'commercial-land',
    filterGroup: 'land',
    searchTypeValue: 'commercial-land',
    titleEn: 'Commercial Land',
    titleGu: 'કોમર્શિયલ જમીન',
    subtitleEn: 'Road-facing development parcels',
    subtitleGu: 'કોમર્શિયલ વિકાસ માટેની જમીન',
    svgVariant: 'commercial-land',
    intent: 'land',
  },
  {
    id: 'investment-properties',
    filterGroup: 'residential',
    searchTypeValue: 'investment-properties',
    titleEn: 'Investment Properties',
    titleGu: 'રોકાણ પ્રોપર્ટીઝ',
    subtitleEn: 'Long-term appreciation avenues',
    subtitleGu: 'લાંબા ગાળાના રોકાણના વિકલ્પો',
    image: BUSINESS_CONFIG.images.heroVilla,
    intent: 'general',
  },
];

// Clearly marked illustrative demo listings — replace with verified company inventory when ready
export const DEMO_PROPERTIES: DemoPropertyItem[] = [
  {
    id: 'demo-luxury-3bhk',
    categoryGroup: 'residential',
    searchTypeValue: 'luxury-flats',
    categoryLabelEn: 'Luxury Flats',
    categoryLabelGu: 'લક્ઝરી ફ્લેટ્સ',
    titleEn: 'Luxury 3 BHK Apartment',
    titleGu: 'લક્ઝરી ૩ BHK એપાર્ટમેન્ટ',
    locationEn: 'Sargasan Corridor, Gandhinagar',
    locationGu: 'સરગાસણ વિસ્તાર, ગાંધીનગર',
    locationKey: 'sargasan',
    sizeEn: '1,950 Sq. Ft. (Illustrative)',
    sizeGu: '૧,૯૫૦ ચો.ફૂટ (નમૂનારૂપ)',
    bedsBathsEn: '3 Beds · 3 Baths',
    bedsBathsGu: '૩ બેડરૂમ · ૩ બાથરૂમ',
    pricePlaceholderEn: 'Price on Inquiry (Illustrative)',
    pricePlaceholderGu: 'પૂછપરછ પર કિંમત (નમૂનારૂપ)',
    budgetKey: '50l-1cr',
    transactions: ['buy', 'sell', 'rent'],
    summaryEn:
      'Representative layout of a spacious 3 BHK residence featuring cross-ventilated living areas, wide balconies, and convenient connectivity along Sargasan and SG Highway.',
    summaryGu:
      'સરગાસણ અને એસ.જી. હાઈવે નજીક ખુલ્લા લિવિંગ રૂમ અને આધુનિક સગવડ ધરાવતા ૩ BHK ફ્લેટનો નમૂનારૂપ પ્રકાર.',
    highlightsEn: [
      'Spacious living & dining layout',
      'Dedicated covered parking format',
      'Buy, Sell & Rental assistance available',
    ],
    highlightsGu: [
      'વિશાળ લિવિંગ અને ડાઇનિંગ સ્પેસ',
      'કવર્ડ પાર્કિંગ સુવિધા',
      'ખરીદી, વેચાણ અને ભાડા સહાય',
    ],
    image: BUSINESS_CONFIG.images.apartmentInterior,
    intent: 'flat',
  },
  {
    id: 'demo-independent-bungalow',
    categoryGroup: 'residential',
    searchTypeValue: 'premium-bungalows',
    categoryLabelEn: 'Premium Bungalows',
    categoryLabelGu: 'પ્રીમિયમ બંગલા',
    titleEn: 'Premium Independent Bungalow',
    titleGu: 'પ્રીમિયમ સ્વતંત્ર બંગલો',
    locationEn: 'Kudasan – Sargasan Belt, Gandhinagar',
    locationGu: 'કુડાસણ – સરગાસણ બેલ્ટ, ગાંધીનગર',
    locationKey: 'kudasan',
    sizeEn: '340 Sq. Yards Plot (Illustrative)',
    sizeGu: '૩૪૦ ચો.વાર પ્લોટ (નમૂનારૂપ)',
    bedsBathsEn: '4 Beds · 4 Baths',
    bedsBathsGu: '૪ બેડરૂમ · ૪ બાથરૂમ',
    pricePlaceholderEn: 'Price on Inquiry (Illustrative)',
    pricePlaceholderGu: 'પૂછપરછ પર કિંમત (નમૂનારૂપ)',
    budgetKey: '2.5cr-plus',
    transactions: ['buy', 'sell'],
    summaryEn:
      'Illustrative showcase of an independent family bungalow with private garden setback, multi-car porch, and serene residential neighborhood access.',
    summaryGu:
      'ખાનગી બગીચા, વિશાળ પાર્કિંગ અને શાંત રહેણાંક વિસ્તાર ધરાવતા સ્વતંત્ર બંગલાનો નમૂનારૂપ વિકલ્પ.',
    highlightsEn: [
      'Private lawn & verandah layout',
      'Independent gated plot format',
      'End-to-end buyer & seller coordination',
    ],
    highlightsGu: [
      'ખાનગી લૉન અને વરંડાની જગ્યા',
      'સ્વતંત્ર ગેટેડ બંગલા પ્રકાર',
      'ખરીદી અને વેચાણ માટે સંપૂર્ણ સહકાર',
    ],
    image: BUSINESS_CONFIG.images.bungalowExterior,
    intent: 'bungalow',
  },
  {
    id: 'demo-residential-plot',
    categoryGroup: 'land',
    searchTypeValue: 'residential-plots',
    categoryLabelEn: 'Residential Plots',
    categoryLabelGu: 'રહેણાંક પ્લોટ્સ',
    titleEn: 'Residential Plot in Gandhinagar',
    titleGu: 'ગાંધીનગરમાં રહેણાંક પ્લોટ',
    locationEn: 'Randesan – Raysan Belt, Gandhinagar',
    locationGu: 'રાંદેસણ – રાયસણ વિસ્તાર, ગાંધીનગર',
    locationKey: 'raysan',
    sizeEn: '450 Sq. Yards (Illustrative)',
    sizeGu: '૪૫૦ ચો.વાર (નમૂનારૂપ)',
    pricePlaceholderEn: 'Price on Inquiry (Illustrative)',
    pricePlaceholderGu: 'પૂછપરછ પર કિંમત (નમૂનારૂપ)',
    budgetKey: '1cr-2.5cr',
    transactions: ['buy', 'sell'],
    summaryEn:
      'Representative open residential plot format suited for custom villa construction or long-term family asset holding in developing Gandhinagar sectors.',
    summaryGu:
      'વ્યક્તિગત બંગલો બાંધકામ અથવા લાંબા ગાળાના રોકાણ માટે યોગ્ય ખુલ્લા રહેણાંક પ્લોટનો નમૂનારૂપ પ્રકાર.',
    highlightsEn: [
      'Clean rectangular plot orientation',
      'Wide approach road connectivity',
      'Plot buying & selling guidance',
    ],
    highlightsGu: [
      'સીધો ચોરસ પ્લોટ આકાર',
      'પહોળા રોડની કનેક્ટિવિટી',
      'પ્લોટ ખરીદ-વેચાણ માર્ગદર્શન',
    ],
    image: BUSINESS_CONFIG.images.aerialLandPlots,
    intent: 'plot',
  },
  {
    id: 'demo-commercial-shop',
    categoryGroup: 'commercial',
    searchTypeValue: 'commercial-shops',
    categoryLabelEn: 'Commercial Shops',
    categoryLabelGu: 'કોમર્શિયલ દુકાનો',
    titleEn: 'Commercial Shop & Showroom',
    titleGu: 'કોમર્શિયલ દુકાન અને શોરૂમ',
    locationEn: 'Sargasan Cross Road, Gandhinagar',
    locationGu: 'સરગાસણ ચોકડી વિસ્તાર, ગાંધીનગર',
    locationKey: 'sargasan',
    sizeEn: '680 Sq. Ft. Ground Floor (Illustrative)',
    sizeGu: '૬૮૦ ચો.ફૂટ ગ્રાઉન્ડ ફ્લોર (નમૂનારૂપ)',
    pricePlaceholderEn: 'Price on Inquiry (Illustrative)',
    pricePlaceholderGu: 'પૂછપરછ પર કિંમત (નમૂનારૂપ)',
    budgetKey: '1cr-2.5cr',
    transactions: ['buy', 'sell', 'rent', 'lease'],
    summaryEn:
      'Illustrative ground-floor commercial shop format offering prominent road frontage, visitor parking, and high-footfall retail suitability.',
    summaryGu:
      'મુખ્ય રોડ ફ્રન્ટેજ, ગ્રાહક પાર્કિંગ અને રિટેલ બિઝનેસ માટે યોગ્ય ગ્રાઉન્ડ ફ્લોર દુકાનનો નમૂનારૂપ પ્રકાર.',
    highlightsEn: [
      'High-visibility glass frontage format',
      'Suited for retail, clinic, or showroom',
      'Sale, rent & lease options supported',
    ],
    highlightsGu: [
      'મુખ્ય રોડ પર સ્પષ્ટ દેખાવ',
      'રિટેલ, ક્લિનિક કે શોરૂમ માટે અનુકૂળ',
      'ખરીદી, ભાડે અને લીઝ વિકલ્પો',
    ],
    svgVariant: 'shop',
    intent: 'shop',
  },
  {
    id: 'demo-office-space',
    categoryGroup: 'commercial',
    searchTypeValue: 'office-spaces',
    categoryLabelEn: 'Office Spaces',
    categoryLabelGu: 'ઓફિસ સ્પેસ',
    titleEn: 'Modern Corporate Office Space',
    titleGu: 'આધુનિક કોર્પોરેટ ઓફિસ સ્પેસ',
    locationEn: 'Infocity – GIFT City Corridor, Gandhinagar',
    locationGu: 'ઇન્ફોસિટી – ગિફ્ટ સિટી કોરિડોર, ગાંધીનગર',
    locationKey: 'gift-city',
    sizeEn: '1,450 Sq. Ft. (Illustrative)',
    sizeGu: '૧,૪૫૦ ચો.ફૂટ (નમૂનારૂપ)',
    pricePlaceholderEn: 'Price on Inquiry (Illustrative)',
    pricePlaceholderGu: 'પૂછપરછ પર કિંમત (નમૂનારૂપ)',
    budgetKey: '1cr-2.5cr',
    transactions: ['buy', 'rent', 'lease'],
    summaryEn:
      'Representative commercial office suite format designed for consulting firms, IT teams, and regional corporate offices seeking prime connectivity.',
    summaryGu:
      'કન્સલ્ટિંગ ફર્મ્સ, આઇટી કંપનીઓ અને કોર્પોરેટ ઓફિસો માટે આધુનિક કોમર્શિયલ ઓફિસ સ્પેસનો નમૂનારૂપ પ્રકાર.',
    highlightsEn: [
      'Executive cabin & conference layout',
      'Modern commercial facade',
      'Corporate leasing & purchase support',
    ],
    highlightsGu: [
      'કેબિન અને કોન્ફરન્સ રૂમ વ્યવસ્થા',
      'આધુનિક કોમર્શિયલ બિલ્ડિંગ',
      'લીઝ અને ખરીદી બંનેમાં સહાય',
    ],
    image: BUSINESS_CONFIG.images.commercialOffice,
    intent: 'office',
  },
  {
    id: 'demo-agricultural-land',
    categoryGroup: 'land',
    searchTypeValue: 'agricultural-land',
    categoryLabelEn: 'Agricultural Land',
    categoryLabelGu: 'ખેતીની જમીન',
    titleEn: 'Agricultural Land Parcel',
    titleGu: 'ખેતીની જમીન પાર્સલ',
    locationEn: 'Gandhinagar Outskirts, Gujarat',
    locationGu: 'ગાંધીનગર આસપાસનો વિસ્તાર, ગુજરાત',
    locationKey: 'adalaj',
    sizeEn: '4.5 Vigha (Illustrative)',
    sizeGu: '૪.૫ વીઘા (નમૂનારૂપ)',
    pricePlaceholderEn: 'Price on Inquiry (Illustrative)',
    pricePlaceholderGu: 'પૂછપરછ પર કિંમત (નમૂનારૂપ)',
    budgetKey: '2.5cr-plus',
    transactions: ['buy', 'sell'],
    summaryEn:
      'Illustrative open agricultural parcel representation for buyers and sellers exploring green-belt holdings and rural land transactions around Gandhinagar.',
    summaryGu:
      'ગાંધીનગરની આસપાસ ખેતીની જમીન અથવા લાંબા ગાળાના જમીન રોકાણ માટેના વિશાળ પાર્સલનો નમૂનારૂપ પ્રકાર.',
    highlightsEn: [
      'Open contiguous parcel format',
      'Direct buyer & landowner guidance',
      'Tailored site visit coordination',
    ],
    highlightsGu: [
      'એકસળંગ ખુલ્લી જમીનનો ટુકડો',
      'ખરીદનાર અને માલિક વચ્ચે સીધું માર્ગદર્શન',
      'સાઇટ વિઝિટ માટે વ્યવસ્થા',
    ],
    image: BUSINESS_CONFIG.images.agriculturalLand,
    intent: 'land',
  },
  {
    id: 'demo-commercial-land',
    categoryGroup: 'land',
    searchTypeValue: 'commercial-land',
    categoryLabelEn: 'Commercial Land',
    categoryLabelGu: 'કોમર્શિયલ જમીન',
    titleEn: 'Commercial Land Parcel',
    titleGu: 'કોમર્શિયલ જમીન પાર્સલ',
    locationEn: 'Surya Road – SG Highway Belt, Gandhinagar',
    locationGu: 'સૂર્યા રોડ – એસ.જી. હાઈવે બેલ્ટ, ગાંધીનગર',
    locationKey: 'sargasan',
    sizeEn: '2,200 Sq. Yards (Illustrative)',
    sizeGu: '૨,૨૦૦ ચો.વાર (નમૂનારૂપ)',
    pricePlaceholderEn: 'Price on Inquiry (Illustrative)',
    pricePlaceholderGu: 'પૂછપરછ પર કિંમત (નમૂનારૂપ)',
    budgetKey: '2.5cr-plus',
    transactions: ['buy', 'sell', 'lease'],
    summaryEn:
      'Illustrative large-format commercial development parcel suited for commercial buildings, showrooms, or institutional projects.',
    summaryGu:
      'કોમર્શિયલ કોમ્પ્લેક્સ, શોરૂમ અથવા મોટા વ્યવસાયિક પ્રોજેક્ટ માટે યોગ્ય જમીન પાર્સલનો નમૂનારૂપ પ્રકાર.',
    highlightsEn: [
      'Corner / main-road frontage profile',
      'Large land parcel transaction desk',
      'Buy, sell & long-lease inquiries',
    ],
    highlightsGu: [
      'મુખ્ય રોડ ટચ જમીન પ્રોફાઇલ',
      'મોટા પ્લોટ અને જમીન માટે ખાસ સહાય',
      'ખરીદ, વેચાણ અને લીઝ પૂછપરછ',
    ],
    svgVariant: 'commercial-land',
    intent: 'land',
  },
];
