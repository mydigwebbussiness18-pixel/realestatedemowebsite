import React, { useMemo, useState } from 'react';
import { type Language } from './data/businessConfig';
import { TRANSLATIONS } from './data/translations';
import {
  DEMO_PROPERTIES,
  type CategoryFilter,
  type DemoPropertyItem,
  type PropertyCategoryItem,
  type TransactionMode,
} from './data/properties';
import { Navbar } from './components/Navbar';
import { Hero, type HeroSearchCriteria } from './components/Hero';
import { PropertyCategories } from './components/PropertyCategories';
import { FeaturedProperties } from './components/FeaturedProperties';
import { LandSpecialists } from './components/LandSpecialists';
import { AboutAndTrust } from './components/AboutAndTrust';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { PropertyDetailsModal, SellPropertyModal } from './components/PropertyModal';

export default function App() {
  const [lang, setLang] = useState<Language>('en');
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>('all');
  const [activeTransaction, setActiveTransaction] = useState<TransactionMode>('all');
  const [searchCriteria, setSearchCriteria] = useState<HeroSearchCriteria | null>(null);
  const [selectedProperty, setSelectedProperty] = useState<DemoPropertyItem | null>(null);
  const [sellModalOpen, setSellModalOpen] = useState(false);

  const t = TRANSLATIONS[lang];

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
    <div className="min-h-screen flex flex-col bg-[#F6F4EF] text-[#252525]">
      <Navbar
        lang={lang}
        onToggleLang={handleToggleLang}
        t={t}
        onSelectCategoryNav={handleSelectCategoryNav}
      />

      <main className="flex-1">
        <Hero
          lang={lang}
          onToggleLang={handleToggleLang}
          t={t}
          onSearch={handleHeroSearch}
          onOpenSellModal={() => setSellModalOpen(true)}
        />

        <PropertyCategories
          lang={lang}
          t={t}
          onSelectCategory={handleSelectCategoryCard}
        />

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

        <LandSpecialists lang={lang} t={t} />

        <AboutAndTrust t={t} />

        <ContactSection lang={lang} t={t} />
      </main>

      <Footer
        lang={lang}
        onToggleLang={handleToggleLang}
        t={t}
        onSelectCategoryNav={handleSelectCategoryNav}
      />

      <FloatingWhatsApp lang={lang} />

      <PropertyDetailsModal
        property={selectedProperty}
        lang={lang}
        t={t}
        onClose={() => setSelectedProperty(null)}
      />

      <SellPropertyModal
        open={sellModalOpen}
        lang={lang}
        onClose={() => setSellModalOpen(false)}
      />
    </div>
  );
}
