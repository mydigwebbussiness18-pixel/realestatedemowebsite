import React, { Suspense, lazy, useEffect, useMemo, useState } from 'react';
import { SITE_CUSTOMIZATION, type Language } from './data/businessConfig';
import { TRANSLATIONS } from './data/translations';
import {
  DEMO_PROPERTIES,
  type CategoryFilter,
  type DemoPropertyItem,
  type PropertyCategoryItem,
  type TransactionMode,
} from './data/properties';
import { Navbar } from './components/Navbar';
import { ScrollProgressBar } from './components/ScrollProgressBar';
import { Hero, type HeroSearchCriteria } from './components/Hero';
import { OfficeShowcaseBanner } from './components/OfficeShowcaseBanner';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { Reveal } from './components/Reveal';

// Code-split 3D WebGL background and below-the-fold sections/modals for faster initial FCP / LCP
const LuxuryBackground3D = lazy(() =>
  import('./components/LuxuryBackground3D').then((m) => ({ default: m.LuxuryBackground3D }))
);
const PropertyCategories = lazy(() =>
  import('./components/PropertyCategories').then((m) => ({ default: m.PropertyCategories }))
);
const FeaturedProperties = lazy(() =>
  import('./components/FeaturedProperties').then((m) => ({ default: m.FeaturedProperties }))
);
const LandSpecialists = lazy(() =>
  import('./components/LandSpecialists').then((m) => ({ default: m.LandSpecialists }))
);
const AboutAndTrust = lazy(() =>
  import('./components/AboutAndTrust').then((m) => ({ default: m.AboutAndTrust }))
);
const ContactSection = lazy(() =>
  import('./components/ContactSection').then((m) => ({ default: m.ContactSection }))
);
const Footer = lazy(() =>
  import('./components/Footer').then((m) => ({ default: m.Footer }))
);
const PropertyDetailsModal = lazy(() =>
  import('./components/PropertyModal').then((m) => ({ default: m.PropertyDetailsModal }))
);
const SellPropertyModal = lazy(() =>
  import('./components/PropertyModal').then((m) => ({ default: m.SellPropertyModal }))
);

function SectionPlaceholder({ dark = false }: { dark?: boolean }) {
  return (
    <div
      aria-hidden="true"
      className={`w-full min-h-[260px] ${dark ? 'bg-[#102B46]' : 'bg-[#F6F4EF]'}`}
    />
  );
}

export default function App() {
  const [lang, setLang] = useState<Language>('en');
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>('all');
  const [activeTransaction, setActiveTransaction] = useState<TransactionMode>('all');
  const [searchCriteria, setSearchCriteria] = useState<HeroSearchCriteria | null>(null);
  const [selectedProperty, setSelectedProperty] = useState<DemoPropertyItem | null>(null);
  const [sellModalOpen, setSellModalOpen] = useState(false);

  const t = TRANSLATIONS[lang];

  // Sync centralized SITE_CUSTOMIZATION tokens into root CSS custom properties
  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty('--brand-navy', SITE_CUSTOMIZATION.colors.navy);
    root.style.setProperty('--brand-gold', SITE_CUSTOMIZATION.colors.gold);
    root.style.setProperty(
      '--brand-gold-accessible',
      SITE_CUSTOMIZATION.colors.goldAccessible
    );
    root.style.setProperty('--brand-ivory', SITE_CUSTOMIZATION.colors.ivory);
    root.style.setProperty('--brand-charcoal', SITE_CUSTOMIZATION.colors.charcoal);
  }, []);

  const handleToggleLang = (nextLang: Language) => {
    setLang(nextLang);
    document.documentElement.lang = nextLang;
  };

  const scrollToProperties = () => {
    const el = document.getElementById('properties');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleHeroSearch = (criteria: HeroSearchCriteria) => {
    setSearchCriteria(criteria);
    if (criteria.propertyType === 'all') {
      setActiveCategory('all');
    } else if (
      criteria.propertyType === 'luxury-flats' ||
      criteria.propertyType === 'premium-bungalows'
    ) {
      setActiveCategory('residential');
    } else if (
      criteria.propertyType === 'commercial-shops' ||
      criteria.propertyType === 'office-spaces'
    ) {
      setActiveCategory('commercial');
    } else {
      setActiveCategory('land');
    }

    if (criteria.transaction !== 'all') {
      setActiveTransaction(criteria.transaction as TransactionMode);
    } else {
      setActiveTransaction('all');
    }
    scrollToProperties();
  };

  const handleSelectCategoryCard = (cat: PropertyCategoryItem) => {
    setActiveCategory(cat.filterGroup);
    setActiveTransaction('all');
    setSearchCriteria(
      cat.id === 'investment-properties'
        ? null
        : {
            propertyType: cat.searchTypeValue,
            transaction: 'all',
            location: 'all',
            budget: 'all',
          }
    );
    scrollToProperties();
  };

  const handleSelectCategoryNav = (category: CategoryFilter, sectionId: string) => {
    if (sectionId === 'properties') {
      setActiveCategory(category);
      setSearchCriteria(null);
    }
    const target = document.getElementById(sectionId);
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleResetFilters = () => {
    setActiveCategory('all');
    setActiveTransaction('all');
    setSearchCriteria(null);
  };

  const filteredProperties = useMemo(() => {
    return DEMO_PROPERTIES.filter((item) => {
      if (activeCategory !== 'all' && item.categoryGroup !== activeCategory) {
        return false;
      }
      if (
        activeTransaction !== 'all' &&
        activeTransaction !== 'sell' &&
        !item.transactions.includes(activeTransaction)
      ) {
        return false;
      }
      if (activeTransaction === 'sell' && !item.transactions.includes('sell')) {
        return false;
      }
      if (searchCriteria) {
        if (
          searchCriteria.propertyType !== 'all' &&
          item.searchTypeValue !== searchCriteria.propertyType
        ) {
          return false;
        }
        if (
          searchCriteria.location !== 'all' &&
          item.locationKey !== searchCriteria.location
        ) {
          return false;
        }
        if (
          searchCriteria.budget !== 'all' &&
          item.budgetKey !== searchCriteria.budget
        ) {
          return false;
        }
      }
      return true;
    });
  }, [activeCategory, activeTransaction, searchCriteria]);

  const activeTypeLabel = useMemo(() => {
    if (!searchCriteria || searchCriteria.propertyType === 'all') return null;
    return searchCriteria.propertyType;
  }, [searchCriteria]);

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F4EF] text-[#252525] overflow-x-clip">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:bg-[#C5A46D] focus:text-[#102B46] focus:text-xs focus:font-semibold"
      >
        {lang === 'gu' ? 'મુખ્ય સામગ્રી પર જાઓ' : 'Skip to main content'}
      </a>

      <Suspense fallback={null}>
        <LuxuryBackground3D />
      </Suspense>

      <ScrollProgressBar />

      <Navbar
        lang={lang}
        onToggleLang={handleToggleLang}
        t={t}
        onSelectCategoryNav={handleSelectCategoryNav}
      />

      <main id="main-content" className="relative z-10 flex-1">
        <Hero
          lang={lang}
          onToggleLang={handleToggleLang}
          t={t}
          onSearch={handleHeroSearch}
          onOpenSellModal={() => setSellModalOpen(true)}
        />

        {SITE_CUSTOMIZATION.sections.officeShowcase && (
          <OfficeShowcaseBanner lang={lang} t={t} />
        )}

        {SITE_CUSTOMIZATION.sections.propertyCategories && (
          <Suspense fallback={<SectionPlaceholder />}>
            <Reveal>
              <PropertyCategories
                lang={lang}
                t={t}
                onSelectCategory={handleSelectCategoryCard}
              />
            </Reveal>
          </Suspense>
        )}

        {SITE_CUSTOMIZATION.sections.featuredProperties && (
          <Suspense fallback={<SectionPlaceholder />}>
            <Reveal>
              <FeaturedProperties
                lang={lang}
                t={t}
                properties={filteredProperties}
                activeCategory={activeCategory}
                activeTransaction={activeTransaction}
                activeTypeLabel={activeTypeLabel}
                onChangeCategory={(cat) => {
                  setActiveCategory(cat);
                  setSearchCriteria(null);
                }}
                onChangeTransaction={(tx) => {
                  setActiveTransaction(tx);
                }}
                onResetAllFilters={handleResetFilters}
                onOpenDetails={(prop) => setSelectedProperty(prop)}
              />
            </Reveal>
          </Suspense>
        )}

        {SITE_CUSTOMIZATION.sections.landSpecialists && (
          <Suspense fallback={<SectionPlaceholder dark />}>
            <Reveal>
              <LandSpecialists lang={lang} t={t} />
            </Reveal>
          </Suspense>
        )}

        <Suspense fallback={<SectionPlaceholder />}>
          <Reveal>
            <AboutAndTrust t={t} />
          </Reveal>
        </Suspense>

        {SITE_CUSTOMIZATION.sections.contact && (
          <Suspense fallback={<SectionPlaceholder />}>
            <Reveal>
              <ContactSection lang={lang} t={t} />
            </Reveal>
          </Suspense>
        )}
      </main>

      <div className="relative z-10">
        <Suspense fallback={<SectionPlaceholder dark />}>
          <Footer
            lang={lang}
            onToggleLang={handleToggleLang}
            t={t}
            onSelectCategoryNav={handleSelectCategoryNav}
          />
        </Suspense>
      </div>

      {SITE_CUSTOMIZATION.sections.floatingWhatsApp && (
        <FloatingWhatsApp lang={lang} />
      )}

      {selectedProperty && (
        <Suspense fallback={null}>
          <PropertyDetailsModal
            property={selectedProperty}
            lang={lang}
            t={t}
            onClose={() => setSelectedProperty(null)}
          />
        </Suspense>
      )}

      {sellModalOpen && (
        <Suspense fallback={null}>
          <SellPropertyModal
            open={sellModalOpen}
            lang={lang}
            onClose={() => setSellModalOpen(false)}
          />
        </Suspense>
      )}
    </div>
  );
}
