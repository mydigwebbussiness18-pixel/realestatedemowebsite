import type { Language } from './businessConfig';

export interface TranslationContent {
  nav: {
    home: string;
    about: string;
    properties: string;
    residential: string;
    commercial: string;
    landPlots: string;
    contact: string;
  };
  hero: {
    locationLine: string;
    headline: string;
    gujaratiSupport: string;
    description: string;
    ctaExplore: string;
    ctaSell: string;
    ctaContact: string;
    searchTitle: string;
    propertyTypeLabel: string;
    transactionLabel: string;
    locationLabel: string;
    budgetLabel: string;
    searchBtn: string;
  };
  categories: {
    eyebrow: string;
    heading: string;
    subheading: string;
    exploreLabel: string;
  };
  featured: {
    eyebrow: string;
    heading: string;
    subheading: string;
    demoNotice: string;
    filters: {
      all: string;
      residential: string;
      commercial: string;
      land: string;
    };
    transactionFilters: {
      all: string;
      buy: string;
      sell: string;
      rent: string;
      lease: string;
    };
    viewDetails: string;
    whatsappInquiry: string;
    resetFilters: string;
    noResultsTitle: string;
    noResultsDesc: string;
    requestCustomWhatsapp: string;
  };
  landSection: {
    eyebrow: string;
    heading: string;
    gujaratiHeading: string;
    description: string;
    illustrativeNote: string;
    ctaEnquire: string;
    services: { title: string; desc: string }[];
    form: {
      title: string;
      subtitle: string;
      landTypeLabel: string;
      locationLabel: string;
      locationPlaceholder: string;
      areaLabel: string;
      areaPlaceholder: string;
      budgetLabel: string;
      transactionLabel: string;
      buyOption: string;
      sellOption: string;
      phoneLabel: string;
      phonePlaceholder: string;
      submitBtn: string;
      whatsappHint: string;
      successTitle: string;
      successDesc: string;
      openWhatsappAgain: string;
      newInquiry: string;
    };
  };
  whyChoose: {
    eyebrow: string;
    heading: string;
    subheading: string;
    pillars: { number: string; title: string; desc: string }[];
  };
  about: {
    eyebrow: string;
    heading: string;
    tagline: string;
    paragraphs: string[];
    officePhotoTitle: string;
    officePhotoCaption: string;
    founderLabel: string;
    founderName: string;
    callFounderBtn: string;
    servicesTitle: string;
    residentialLabel: string;
    commercialLabel: string;
    landLabel: string;
    transactionsLabel: string;
    residentialList: string[];
    commercialList: string[];
    landList: string[];
    transactionsList: string[];
  };
  reviews: {
    eyebrow: string;
    heading: string;
    sourceNote: string;
    ratingLabel: string;
    reviewsCountLabel: string;
    categoryLabel: string;
    ctaProfile: string;
    summaryText: string;
  };
  contact: {
    eyebrow: string;
    heading: string;
    subheading: string;
    primaryPhoneLabel: string;
    secondaryPhoneLabel: string;
    addressLabel: string;
    callNow: string;
    whatsappUs: string;
    directionsBtn: string;
    formTitle: string;
    formSubtitle: string;
    nameLabel: string;
    namePlaceholder: string;
    phoneLabel: string;
    phonePlaceholder: string;
    intentLabel: string;
    messageLabel: string;
    messagePlaceholder: string;
    submitBtn: string;
    honestNote: string;
    successTitle: string;
    successDesc: string;
    sendAnother: string;
  };
  footer: {
    tagline: string;
    quickLinks: string;
    categoriesTitle: string;
    contactTitle: string;
    rights: string;
    illustrativeDisclaimer: string;
  };
  modal: {
    illustrativeBadge: string;
    overview: string;
    specifications: string;
    supportedTransactions: string;
    disclaimer: string;
    inquireWhatsapp: string;
    callOffice: string;
    close: string;
  };
}

export const TRANSLATIONS: Record<Language, TranslationContent> = {
  en: {
    nav: {
      home: 'Home',
      about: 'About Us',
      properties: 'Properties',
      residential: 'Residential',
      commercial: 'Commercial',
      landPlots: 'Land & Plots',
      contact: 'Contact',
    },
    hero: {
      locationLine: 'Sargasan, Gandhinagar · Residential, Commercial & Land Specialists',
      headline: 'Find Your Dream Property in Gandhinagar',
      gujaratiSupport: 'તમારા સપનાનું ઘર, પ્લોટ અને કોમર્શિયલ પ્રોપર્ટી શોધો.',
      description:
        'Your trusted real estate partner for buying, selling and renting residential, commercial and land properties.',
      ctaExplore: 'Explore Properties',
      ctaSell: 'Sell Your Property',
      ctaContact: 'Contact Us',
      searchTitle: 'Property Search',
      propertyTypeLabel: 'Property Type',
      transactionLabel: 'Transaction',
      locationLabel: 'Location',
      budgetLabel: 'Budget Range',
      searchBtn: 'Search Properties',
    },
    categories: {
      eyebrow: 'Property Portfolio',
      heading: 'Specialized Real Estate Categories',
      subheading:
        'Comprehensive guidance across residential homes, commercial spaces, and high-potential land and plot opportunities in Gandhinagar.',
      exploreLabel: 'Browse Category',
    },
    featured: {
      eyebrow: 'Illustrative Showcase',
      heading: 'Featured Property Showcase',
      subheading:
        'Explore representative property formats across residential, commercial, and land categories. Contact our desk for verified, currently available options.',
      demoNotice:
        'Illustrative Demo Listings — Presented as representative property formats. Contact RAJ REAL ESTATE directly for current availability and verified pricing.',
      filters: {
        all: 'All Categories',
        residential: 'Residential',
        commercial: 'Commercial',
        land: 'Land & Plots',
      },
      transactionFilters: {
        all: 'All Modes',
        buy: 'Buy',
        sell: 'Sell',
        rent: 'Rent',
        lease: 'Lease',
      },
      viewDetails: 'View Details',
      whatsappInquiry: 'WhatsApp Inquiry',
      resetFilters: 'Reset Filters',
      noResultsTitle: 'No illustrative listings match this exact combination',
      noResultsDesc:
        'We assist with custom requirements across Gandhinagar. Share your exact criteria directly on WhatsApp for tailored options.',
      requestCustomWhatsapp: 'Send Criteria on WhatsApp',
    },
    landSection: {
      eyebrow: 'Dedicated Advisory',
      heading: 'LAND & PLOT SPECIALISTS',
      gujaratiHeading: 'જમીન અને પ્લોટની ખરીદ-વેચાણ માટે વિશ્વાસનું નામ',
      description:
        'Land and plot transactions require local clarity and dependable guidance. We assist families, builders, and investors with buying and selling residential plots, commercial land, agricultural parcels, and long-term investment land across Gandhinagar.',
      illustrativeNote:
        'Aerial visuals are illustrative representations of land and plot formats. Specific parcel availability and terms are shared directly upon consultation.',
      ctaEnquire: 'Enquire About Land',
      services: [
        {
          title: 'Residential Land & Open Plots',
          desc: 'Guidance for families and custom home builders seeking residential plots and open land parcels.',
        },
        {
          title: 'Commercial Land',
          desc: 'Strategic commercial parcels suited for showrooms, retail complexes, and institutional development.',
        },
        {
          title: 'Agricultural Land',
          desc: 'Assistance in buying and selling agricultural land and green-belt holdings around Gandhinagar.',
        },
        {
          title: 'Investment Land & Large Parcels',
          desc: 'Support for long-term land investment, joint requirements, and large parcel evaluations.',
        },
        {
          title: 'Plot Buying Assistance',
          desc: 'Curated site visits, location comparisons, and end-to-end buyer coordination.',
        },
        {
          title: 'Plot Selling Assistance',
          desc: 'Connecting genuine buyers with plot and landowners through transparent local outreach.',
        },
      ],
      form: {
        title: 'Direct Land & Plot Inquiry',
        subtitle:
          'Enter your land requirement or sale details to connect instantly via WhatsApp with RAJ REAL ESTATE.',
        landTypeLabel: 'Land Type',
        locationLabel: 'Preferred Location',
        locationPlaceholder: 'e.g., Sargasan, Kudasan, Randesan, Adalaj',
        areaLabel: 'Approximate Area',
        areaPlaceholder: 'e.g., 500 Sq. Yards / 3 Vigha',
        budgetLabel: 'Budget / Expected Value',
        transactionLabel: 'Buy or Sell',
        buyOption: 'Buy Land / Plot',
        sellOption: 'Sell Land / Plot',
        phoneLabel: 'Contact Number',
        phonePlaceholder: '10-digit mobile number',
        submitBtn: 'Enquire About Land on WhatsApp',
        whatsappHint: 'No account needed — opens a pre-filled WhatsApp message to +91 93284 01717.',
        successTitle: 'WhatsApp Land Inquiry Prepared',
        successDesc:
          'Your land requirement has been formatted for direct dispatch to RAJ REAL ESTATE (+91 93284 01717). If WhatsApp did not open automatically, use the button below.',
        openWhatsappAgain: 'Open WhatsApp Chat',
        newInquiry: 'Submit Another Land Inquiry',
      },
    },
    whyChoose: {
      eyebrow: 'Our Commitment',
      heading: 'Why Choose RAJ REAL ESTATE?',
      subheading:
        'Grounded in Sargasan, Gandhinagar, our practice is built on straightforward communication, local understanding, and attentive support for every client.',
      pillars: [
        {
          number: '01',
          title: 'Local Real Estate Knowledge',
          desc: 'Practical familiarity with Sargasan, Kudasan, Raysan, and expanding Gandhinagar corridors to help you evaluate neighborhoods realistically.',
        },
        {
          number: '02',
          title: 'Residential & Commercial Property Assistance',
          desc: 'Dedicated support across apartments, independent bungalows, retail shops, corporate offices, and commercial showrooms.',
        },
        {
          number: '03',
          title: 'Land & Plot Transactions',
          desc: 'Equal priority and specialist focus on residential plots, commercial land, agricultural land, and large investment parcels.',
        },
        {
          number: '04',
          title: 'Buying and Selling Assistance',
          desc: 'Structured coordination from initial requirement discovery and site visits through negotiation support for both buyers and sellers.',
        },
        {
          number: '05',
          title: 'Rental Property Assistance',
          desc: 'Responsive matching for residential tenants, corporate leases, retail storefronts, and commercial office rentals.',
        },
        {
          number: '06',
          title: 'Personalized Customer Support',
          desc: 'Direct, approachable communication with our team in English and Gujarati tailored to your timeline and budget.',
        },
      ],
    },
    about: {
      eyebrow: 'About the Company',
      heading: 'RAJ REAL ESTATE',
      tagline: 'ગાંધીનગરનું જૂનું અને જાણીતું વિશ્વસનીય નામ',
      paragraphs: [
        'Based in Sargasan, Gandhinagar, RAJ REAL ESTATE serves homeowners, business owners, investors, and landowners with dependable guidance across residential, commercial, and land transactions.',
        'We believe every property decision deserves patience, transparent communication, and thorough local understanding—whether you are purchasing a family residence, leasing a commercial showroom, or buying and selling land.',
        'ગાંધીનગર અને સરગાસણ વિસ્તારમાં રહેણાંક મકાનો, ફ્લેટ્સ, બંગલા, કોમર્શિયલ દુકાનો, ઓફિસો તથા જમીન અને પ્લોટના ખરીદ-વેચાણ અને ભાડાની સેવાઓ માટે અમે વિશ્વાસપૂર્વક માર્ગદર્શન આપીએ છીએ.',
      ],
      officePhotoTitle: 'RAJ REAL ESTATE Office · Sargasan',
      officePhotoCaption: '5, Sarthak Era, Surya Road, Near Pramukh Horizon, Sargasan, Gandhinagar.',
      founderLabel: 'Founder',
      founderName: 'Jagdishsinh Vaghela',
      callFounderBtn: 'Call +91 97251 52599',
      servicesTitle: 'Complete Spectrum of Property Services',
      residentialLabel: 'Residential',
      commercialLabel: 'Commercial',
      landLabel: 'Land & Plots',
      transactionsLabel: 'Transactions',
      residentialList: [
        'Flats',
        'Luxury Apartments',
        'Bungalows',
        'Independent Houses',
        'Residential Plots',
        'Land',
      ],
      commercialList: [
        'Shops',
        'Commercial Offices',
        'Showrooms',
        'Commercial Buildings',
        'Commercial Plots',
      ],
      landList: [
        'Residential Land',
        'Commercial Land',
        'Agricultural Land',
        'Open Plots',
        'Investment Land',
        'Large Land Parcels',
      ],
      transactionsList: [
        'Buy Property',
        'Sell Property',
        'Rent Property',
        'Lease Property',
        'Buy Land',
        'Sell Land',
      ],
    },
    reviews: {
      eyebrow: 'Client Reputation',
      heading: 'Google Business Profile Rating',
      sourceNote: 'Information supplied from Google Business Profile',
      ratingLabel: 'Average Rating',
      reviewsCountLabel: 'Verified Reviews Count',
      categoryLabel: 'Listed Business Category',
      ctaProfile: 'View Google Business Profile',
      summaryText:
        'Clients value clear local guidance, courteous site visits, and dependable follow-through across residential, commercial, and land inquiries.',
    },
    contact: {
      eyebrow: 'Connect With Us',
      heading: 'Visit or Contact RAJ REAL ESTATE',
      subheading:
        'Reach our Sargasan office by phone, WhatsApp, or in person to discuss buying, selling, renting, or land requirements.',
      primaryPhoneLabel: 'Primary Contact',
      secondaryPhoneLabel: 'Additional Contact',
      addressLabel: 'Office Address',
      callNow: 'Call Now',
      whatsappUs: 'WhatsApp Message',
      directionsBtn: 'Get Directions',
      formTitle: 'Send a Property Inquiry',
      formSubtitle:
        'Share your requirement below. Submitting opens a formatted WhatsApp inquiry directly with our office so nothing gets lost.',
      nameLabel: 'Full Name',
      namePlaceholder: 'Your name',
      phoneLabel: 'Phone / WhatsApp Number',
      phonePlaceholder: '10-digit mobile number',
      intentLabel: 'Inquiry Type',
      messageLabel: 'Property Details / Requirement',
      messagePlaceholder: 'Mention preferred area, budget, property type, or property you wish to sell...',
      submitBtn: 'Continue to WhatsApp Inquiry',
      honestNote:
        'Direct Dispatch: This website prepares and launches your inquiry via WhatsApp (+91 93284 01717) rather than storing form data on an external server.',
      successTitle: 'Inquiry Ready on WhatsApp',
      successDesc:
        'Your message has been prepared for RAJ REAL ESTATE. Use the button below if WhatsApp did not open in a new window, or call us directly.',
      sendAnother: 'Prepare Another Inquiry',
    },
    footer: {
      tagline: 'Your Trusted Real Estate Partner in Gandhinagar',
      quickLinks: 'Quick Links',
      categoriesTitle: 'Property Categories',
      contactTitle: 'Contact Information',
      rights: 'All rights reserved.',
      illustrativeDisclaimer:
        'Sample property cards and aerial visuals on this website are illustrative demo representations. Contact RAJ REAL ESTATE for currently available listings.',
    },
    modal: {
      illustrativeBadge: 'Illustrative Demo Listing',
      overview: 'Property Overview',
      specifications: 'Indicative Specifications',
      supportedTransactions: 'Supported Services',
      disclaimer:
        'This card is an illustrative demonstration listing created to showcase property categories. It does not represent a confirmed active inventory address, legal approval, or fixed market price.',
      inquireWhatsapp: 'Inquire via WhatsApp',
      callOffice: 'Call 93284 01717',
      close: 'Close',
    },
  },
  gu: {
    nav: {
      home: 'હોમ',
      about: 'અમારા વિશે',
      properties: 'પ્રોપર્ટીઝ',
      residential: 'રહેણાંક',
      commercial: 'કોમર્શિયલ',
      landPlots: 'જમીન અને પ્લોટ',
      contact: 'સંપર્ક',
    },
    hero: {
      locationLine: 'સરગાસણ, ગાંધીનગર · રહેણાંક, કોમર્શિયલ અને જમીન-પ્લોટના નિષ્ણાત',
      headline: 'Find Your Dream Property in Gandhinagar',
      gujaratiSupport: 'તમારા સપનાનું ઘર, પ્લોટ અને કોમર્શિયલ પ્રોપર્ટી શોધો.',
      description:
        'રહેણાંક, કોમર્શિયલ તેમજ જમીન અને પ્લોટની ખરીદી, વેચાણ અને ભાડાની સેવાઓ માટે ગાંધીનગરમાં તમારું વિશ્વસનીય રિયલ એસ્ટેટ સરનામું.',
      ctaExplore: 'પ્રોપર્ટીઝ જુઓ',
      ctaSell: 'પ્રોપર્ટી વેચો',
      ctaContact: 'અમારો સંપર્ક કરો',
      searchTitle: 'પ્રોપર્ટી શોધો',
      propertyTypeLabel: 'પ્રોપર્ટીનો પ્રકાર',
      transactionLabel: 'વ્યવહાર',
      locationLabel: 'વિસ્તાર',
      budgetLabel: 'બજેટ',
      searchBtn: 'શોધો',
    },
    categories: {
      eyebrow: 'પ્રોપર્ટી કેટેગરી',
      heading: 'વિવિધ રિયલ એસ્ટેટ વિભાગો',
      subheading:
        'ગાંધીનગર અને આસપાસના વિસ્તારોમાં રહેણાંક મકાનો, કોમર્શિયલ જગ્યાઓ અને જમીન-પ્લોટના વ્યવહારો માટે સંપૂર્ણ માર્ગદર્શન.',
      exploreLabel: 'વિભાગ જુઓ',
    },
    featured: {
      eyebrow: 'ડેમો પ્રદર્શન',
      heading: 'મુખ્ય પ્રોપર્ટી વિકલ્પો',
      subheading:
        'રહેણાંક, કોમર્શિયલ અને જમીન વિભાગોના નમૂનારૂપ પ્રોપર્ટી પ્રકારો જુઓ. હાલ ઉપલબ્ધ વિગતો માટે અમારો સંપર્ક કરો.',
      demoNotice:
        'નમૂનારૂપ ડેમો લિસ્ટિંગ — આ માત્ર ઉદાહરણરૂપ પ્રોપર્ટી પ્રકારો છે. વાસ્તવિક ઉપલબ્ધતા અને ભાવ માટે RAJ REAL ESTATE નો સંપર્ક કરો.',
      filters: {
        all: 'બધી કેટેગરી',
        residential: 'રહેણાંક',
        commercial: 'કોમર્શિયલ',
        land: 'જમીન અને પ્લોટ',
      },
      transactionFilters: {
        all: 'બધા વ્યવહાર',
        buy: 'ખરીદી',
        sell: 'વેચાણ',
        rent: 'ભાડે',
        lease: 'લીઝ',
      },
      viewDetails: 'વિગતો જુઓ',
      whatsappInquiry: 'WhatsApp પૂછપરછ',
      resetFilters: 'ફિલ્ટર રીસેટ કરો',
      noResultsTitle: 'આ પસંદગી મુજબ કોઈ ડેમો લિસ્ટિંગ મળ્યું નથી',
      noResultsDesc:
        'અમે ગાંધીનગરમાં તમારી જરૂરિયાત મુજબની પ્રોપર્ટી શોધવામાં મદદ કરીએ છીએ. તમારી પસંદગી સીધી WhatsApp પર મોકલો.',
      requestCustomWhatsapp: 'WhatsApp પર જરૂરિયાત મોકલો',
    },
    landSection: {
      eyebrow: 'ખાસ સેવા',
      heading: 'LAND & PLOT SPECIALISTS',
      gujaratiHeading: 'જમીન અને પ્લોટની ખરીદ-વેચાણ માટે વિશ્વાસનું નામ',
      description:
        'જમીન અને પ્લોટના વ્યવહારમાં યોગ્ય સ્થાનિક સમજ અને વિશ્વાસ ખૂબ જરૂરી છે. અમે રહેણાંક પ્લોટ, કોમર્શિયલ જમીન, ખેતીની જમીન અને રોકાણ માટેના મોટા પ્લોટની ખરીદી તથા વેચાણમાં સંપૂર્ણ સહાય કરીએ છીએ.',
      illustrativeNote:
        'અહીં દર્શાવેલા હવાઈ ફોટા માત્ર નમૂનારૂપ છે. ચોક્કસ જમીન કે પ્લોટની ઉપલબ્ધતા માટે રૂબરૂ અથવા ફોન દ્વારા સંપર્ક કરો.',
      ctaEnquire: 'જમીન માટે પૂછપરછ કરો',
      services: [
        {
          title: 'રહેણાંક જમીન અને ખુલ્લા પ્લોટ',
          desc: 'પોતાનું ઘર બનાવવા કે રહેણાંક પ્રોજેક્ટ માટે યોગ્ય પ્લોટ પસંદગીમાં માર્ગદર્શન.',
        },
        {
          title: 'કોમર્શિયલ જમીન',
          desc: 'શોરૂમ, દુકાનો અને વ્યવસાયિક બાંધકામ માટે ઉપયોગી કોમર્શિયલ જમીન વિકલ્પો.',
        },
        {
          title: 'ખેતીની જમીન',
          desc: 'ગાંધીનગર આસપાસના વિસ્તારોમાં ખેતીની જમીન ખરીદવા અને વેચવામાં સહાય.',
        },
        {
          title: 'રોકાણ જમીન અને મોટા પાર્સલ',
          desc: 'લાંબા ગાળાના રોકાણ માટે મોટા જમીન પાર્સલ અને ઓપન લેન્ડની વ્યવસ્થા.',
        },
        {
          title: 'પ્લોટ ખરીદી સહાય',
          desc: 'વિસ્તારની સરખામણી, સાઇટ વિઝિટ અને ખરીદનાર માટે યોગ્ય સંકલન.',
        },
        {
          title: 'પ્લોટ વેચાણ સહાય',
          desc: 'જમીન અને પ્લોટ માલિકોને યોગ્ય અને ગંભીર ખરીદદારો સુધી પહોંચાડવામાં મદદ.',
        },
      ],
      form: {
        title: 'જમીન અને પ્લોટ પૂછપરછ ફોર્મ',
        subtitle:
          'તમારી જમીન ખરીદવાની કે વેચવાની વિગતો ભરો અને સીધા WhatsApp પર RAJ REAL ESTATE સાથે જોડાઓ.',
        landTypeLabel: 'જમીનનો પ્રકાર',
        locationLabel: 'પસંદગીનો વિસ્તાર',
        locationPlaceholder: 'દા.ત. સરગાસણ, કુડાસણ, રાંદેસણ, અડાલજ',
        areaLabel: 'અંદાજિત માપ / વિસ્તાર',
        areaPlaceholder: 'દા.ત. ૫૦૦ ચો.વાર / ૩ વીઘા',
        budgetLabel: 'બજેટ / અપેક્ષિત કિંમત',
        transactionLabel: 'ખરીદી કે વેચાણ',
        buyOption: 'જમીન / પ્લોટ ખરીદવા છે',
        sellOption: 'જમીન / પ્લોટ વેચવા છે',
        phoneLabel: 'સંપર્ક નંબર',
        phonePlaceholder: '૧૦ અંકનો મોબાઇલ નંબર',
        submitBtn: 'WhatsApp પર જમીન પૂછપરછ મોકલો',
        whatsappHint: 'સીધો WhatsApp સંદેશ +91 93284 01717 પર તૈયાર થઈને ખૂલશે.',
        successTitle: 'જમીન પૂછપરછ WhatsApp માટે તૈયાર છે',
        successDesc:
          'તમારી વિગતો RAJ REAL ESTATE (+91 93284 01717) માટે તૈયાર કરવામાં આવી છે. જો WhatsApp ન ખૂલ્યું હોય તો નીચેના બટન પર ક્લિક કરો.',
        openWhatsappAgain: 'WhatsApp ચેટ ખોલો',
        newInquiry: 'નવી જમીન પૂછપરછ મોકલો',
      },
    },
    whyChoose: {
      eyebrow: 'અમારી વિશેષતા',
      heading: 'RAJ REAL ESTATE કેમ પસંદ કરવું?',
      subheading:
        'સરગાસણ, ગાંધીનગરમાં સ્થિત અમારી ઓફિસ સ્પષ્ટ વાતચીત, સ્થાનિક બજારની સમજ અને ગ્રાહકલક્ષી સેવા માટે જાણીતી છે.',
      pillars: [
        {
          number: '01',
          title: 'સ્થાનિક રિયલ એસ્ટેટની ઊંડી સમજ',
          desc: 'સરગાસણ, કુડાસણ, રાયસણ અને ગાંધીનગરના વિકસતા વિસ્તારોની વ્યવહારુ માહિતી.',
        },
        {
          number: '02',
          title: 'રહેણાંક અને કોમર્શિયલ પ્રોપર્ટી સહાય',
          desc: 'ફ્લેટ્સ, બંગલા, દુકાનો, ઓફિસો અને શોરૂમ માટે સંપૂર્ણ માર્ગદર્શન.',
        },
        {
          number: '03',
          title: 'જમીન અને પ્લોટ વ્યવહારોમાં પ્રાધાન્ય',
          desc: 'રહેણાંક, કોમર્શિયલ, ખેતીની જમીન અને ખુલ્લા પ્લોટ માટે ખાસ ધ્યાન.',
        },
        {
          number: '04',
          title: 'ખરીદી અને વેચાણમાં સંપૂર્ણ સહકાર',
          desc: 'સાઇટ વિઝિટથી લઈને યોગ્ય ખરીદનાર-વેચનાર સંકલન સુધી વિશ્વાસપાત્ર મદદ.',
        },
        {
          number: '05',
          title: 'ભાડા અને લીઝની સેવાઓ',
          desc: 'રહેણાંક ઘર, કોર્પોરેટ ઓફિસ અને દુકાનો ભાડે આપવા કે લેવા માટે ઝડપી સહાય.',
        },
        {
          number: '06',
          title: 'વ્યક્તિગત અને પારદર્શક સેવા',
          desc: 'ગુજરાતી અને અંગ્રેજી બંને ભાષામાં તમારી જરૂરિયાત મુજબ સીધો સંપર્ક.',
        },
      ],
    },
    about: {
      eyebrow: 'કંપની પરિચય',
      heading: 'RAJ REAL ESTATE',
      tagline: 'ગાંધીનગરનું જૂનું અને જાણીતું વિશ્વસનીય નામ',
      paragraphs: [
        'સરગાસણ, ગાંધીનગર ખાતે આવેલ RAJ REAL ESTATE રહેણાંક મકાનો, કોમર્શિયલ જગ્યાઓ તેમજ જમીન અને પ્લોટના ખરીદ-વેચાણ અને ભાડાની સેવાઓ માટે ગ્રાહકોને વિશ્વાસપૂર્વક માર્ગદર્શન આપે છે.',
        'અમે માનીએ છીએ કે દરેક પ્રોપર્ટી નિર્ણયમાં સ્પષ્ટતા, ધીરજ અને સ્થાનિક બજારની સાચી સમજ જરૂરી છે—પછી તે પરિવાર માટેનું ઘર હોય, વ્યવસાય માટેનો શોરૂમ હોય કે જમીનમાં રોકાણ હોય.',
        'ગાંધીનગરના રહેણાંક, કોમર્શિયલ અને પ્લોટ-જમીન ક્ષેત્રે સાચી સલાહ અને વ્યવહારુ સહકાર માટે અમારો સંપર્ક કરી શકો છો.',
      ],
      officePhotoTitle: 'RAJ REAL ESTATE ઓફિસ · સરગાસણ',
      officePhotoCaption: '૫, સાર્થક એરા, સૂર્યા રોડ, પ્રમુખ હોરાઇઝન પાસે, સરગાસણ, ગાંધીનગર.',
      founderLabel: 'સ્થાપક',
      founderName: 'જગદીશસિંહ વાઘેલા',
      callFounderBtn: 'કૉલ કરો +91 97251 52599',
      servicesTitle: 'અમારી સંપૂર્ણ પ્રોપર્ટી સેવાઓ',
      residentialLabel: 'રહેણાંક',
      commercialLabel: 'કોમર્શિયલ',
      landLabel: 'જમીન અને પ્લોટ',
      transactionsLabel: 'વ્યવહારો',
      residentialList: [
        'ફ્લેટ્સ',
        'લક્ઝરી એપાર્ટમેન્ટ્સ',
        'બંગલા',
        'સ્વતંત્ર મકાનો',
        'રહેણાંક પ્લોટ્સ',
        'જમીન',
      ],
      commercialList: [
        'દુકાનો',
        'કોમર્શિયલ ઓફિસો',
        'શોરૂમ્સ',
        'કોમર્શિયલ બિલ્ડિંગ્સ',
        'કોમર્શિયલ પ્લોટ્સ',
      ],
      landList: [
        'રહેણાંક જમીન',
        'કોમર્શિયલ જમીન',
        'ખેતીની જમીન',
        'ખુલ્લા પ્લોટ્સ',
        'રોકાણ જમીન',
        'મોટા જમીન પાર્સલ',
      ],
      transactionsList: [
        'પ્રોપર્ટી ખરીદો',
        'પ્રોપર્ટી વેચો',
        'પ્રોપર્ટી ભાડે લો/આપો',
        'લીઝ પ્રોપર્ટી',
        'જમીન ખરીદો',
        'જમીન વેચો',
      ],
    },
    reviews: {
      eyebrow: 'ગ્રાહક વિશ્વાસ',
      heading: 'Google Business Profile રેટિંગ',
      sourceNote: 'Google Business Profile પરથી પ્રાપ્ત વિગત',
      ratingLabel: 'સરેરાશ રેટિંગ',
      reviewsCountLabel: 'કુલ રિવ્યુ',
      categoryLabel: 'બિઝનેસ કેટેગરી',
      ctaProfile: 'Google Business Profile જુઓ',
      summaryText:
        'ગ્રાહકો દ્વારા અમારી સ્થાનિક સમજ, વિનમ્ર સાઇટ વિઝિટ અને રહેણાંક, કોમર્શિયલ તથા જમીનના વ્યવહારોમાં વિશ્વસનીય સહકારની સતત પ્રશંસા કરવામાં આવે છે.',
    },
    contact: {
      eyebrow: 'સંપર્ક કરો',
      heading: 'RAJ REAL ESTATE ઓફિસ સંપર્ક',
      subheading:
        'પ્રોપર્ટી ખરીદવા, વેચવા, ભાડે આપવા કે જમીન-પ્લોટની માહિતી માટે ફોન, WhatsApp અથવા રૂબરૂ સરગાસણ ઓફિસ પર સંપર્ક કરો.',
      primaryPhoneLabel: 'મુખ્ય સંપર્ક નંબર',
      secondaryPhoneLabel: 'વધારાનો સંપર્ક નંબર',
      addressLabel: 'ઓફિસ સરનામું',
      callNow: 'કૉલ કરો',
      whatsappUs: 'WhatsApp સંદેશ',
      directionsBtn: 'મેપ પર દિશા જુઓ',
      formTitle: 'પ્રોપર્ટી પૂછપરછ મોકલો',
      formSubtitle:
        'નીચે તમારી વિગતો ભરો. સબમિટ કરવાથી અમારી ઓફિસના WhatsApp નંબર પર સીધો સંદેશ તૈયાર થશે.',
      nameLabel: 'પૂરું નામ',
      namePlaceholder: 'તમારું નામ',
      phoneLabel: 'ફોન / WhatsApp નંબર',
      phonePlaceholder: '૧૦ અંકનો મોબાઇલ નંબર',
      intentLabel: 'પૂછપરછનો પ્રકાર',
      messageLabel: 'પ્રોપર્ટીની વિગત / જરૂરિયાત',
      messagePlaceholder: 'પસંદગીનો વિસ્તાર, બજેટ, પ્રોપર્ટી પ્રકાર અથવા વેચાણની વિગત લખો...',
      submitBtn: 'WhatsApp પર પૂછપરછ મોકલો',
      honestNote:
        'સીધો સંપર્ક: આ ફોર્મ તમારી વિગતોને કોઈ બાહ્ય સર્વર પર સંગ્રહિત કરવાને બદલે સીધી WhatsApp (+91 93284 01717) દ્વારા અમારી ઓફિસ સુધી પહોંચાડે છે.',
      successTitle: 'WhatsApp પૂછપરછ તૈયાર છે',
      successDesc:
        'તમારો સંદેશ RAJ REAL ESTATE માટે તૈયાર છે. જો WhatsApp ન ખૂલ્યું હોય તો નીચેના બટનથી ખોલો અથવા સીધો ફોન કરો.',
      sendAnother: 'બીજી પૂછપરછ મોકલો',
    },
    footer: {
      tagline: 'ગાંધીનગરમાં તમારો વિશ્વસનીય રિયલ એસ્ટેટ સાથી',
      quickLinks: 'મુખ્ય લિંક્સ',
      categoriesTitle: 'પ્રોપર્ટી વિભાગો',
      contactTitle: 'સંપર્ક વિગતો',
      rights: 'સર્વાધિકાર સુરક્ષિત.',
      illustrativeDisclaimer:
        'વેબસાઇટ પર દર્શાવેલા પ્રોપર્ટી કાર્ડ્સ અને ફોટા માત્ર નમૂનારૂપ ડેમો છે. હાલ ઉપલબ્ધ પ્રોપર્ટી માટે RAJ REAL ESTATE નો સંપર્ક કરો.',
    },
    modal: {
      illustrativeBadge: 'નમૂનારૂપ ડેમો લિસ્ટિંગ',
      overview: 'પ્રોપર્ટી પરિચય',
      specifications: 'અંદાજિત વિગતો',
      supportedTransactions: 'ઉપલબ્ધ સેવાઓ',
      disclaimer:
        'આ કાર્ડ માત્ર પ્રોપર્ટી કેટેગરી દર્શાવવા માટેનું નમૂનારૂપ ડેમો લિસ્ટિંગ છે. તે કોઈ ચોક્કસ ઉપલબ્ધ સરનામું, કાયદેસર મંજૂરી કે નિશ્ચિત કિંમત દર્શાવતું નથી.',
      inquireWhatsapp: 'WhatsApp પર પૂછપરછ કરો',
      callOffice: 'કૉલ કરો 93284 01717',
      close: 'બંધ કરો',
    },
  },
};
