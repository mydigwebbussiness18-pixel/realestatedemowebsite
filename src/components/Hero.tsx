import React, { useState } from 'react';
import { ArrowRight, Search } from 'lucide-react';
import { BUSINESS_CONFIG, type Language } from '../data/businessConfig';
import type { TranslationContent } from '../data/translations';
import { ArchitecturalVisual } from './ArchitecturalVisual';

export interface HeroSearchCriteria {
  propertyType: string;
  transaction: string;
  location: string;
  budget: string;
}

interface HeroProps {
  lang: Language;
  onToggleLang: (lang: Language) => void;
  t: TranslationContent;
  onSearch: (criteria: HeroSearchCriteria) => void;
  onOpenSellModal: () => void;
}

export const Hero: React.FC<HeroProps> = ({
  lang,
  onToggleLang,
  t,
  onSearch,
  onOpenSellModal,
}) => {
  const [propertyType, setPropertyType] = useState('all');
  const [transaction, setTransaction] = useState('all');
  const [location, setLocation] = useState('all');
  const [budget, setBudget] = useState('all');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch({ propertyType, transaction, location, budget });
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section id="home" className="relative bg-[#102B46]/76 text-white pt-[70px] md:pt-[86px]">
      {/* Full-width cinematic architectural viewport */}
      <div className="relative min-h-[540px] sm:min-h-[600px] lg:min-h-[660px] flex items-center">
        <div className="absolute inset-0 overflow-hidden">
          <ArchitecturalVisual
            src={BUSINESS_CONFIG.images.heroVilla}
            alt="Luxury contemporary architectural villa in warm golden hour sunlight"
            title={BUSINESS_CONFIG.brandName}
            eager
            className="w-full h-full object-cover opacity-68 animate-float-hero"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#102B46]/88 via-[#102B46]/62 to-[#102B46]/25"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#102B46]/82 via-transparent to-[#102B46]/30"
          />
        </div>

        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 lg:py-22">
          {/* Top Hero Utility Row: Location Metadata + Bilingual Switcher */}
          <div className="flex flex-wrap items-center justify-between gap-3 sm:gap-4 pb-6 sm:pb-8 border-b border-white/15">
            <p className="text-xs sm:text-sm font-medium tracking-wide text-[#E5CFA6]">
              {t.hero.locationLine}
            </p>

            <div
              role="group"
              aria-label="Language Switcher"
              className="inline-flex border border-white/25 bg-[#102B46]/85 p-0.5 shrink-0"
            >
              <button
                type="button"
                onClick={() => onToggleLang('en')}
                className={`px-3.5 py-1.5 text-xs font-medium transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer ${
                  lang === 'en'
                    ? 'bg-[#C5A46D] text-[#102B46] font-semibold hover:bg-[#E5CFA6] hover:shadow-[0_6px_16px_rgba(197,164,109,0.35)]'
                    : 'text-white/85 hover:bg-[#C5A46D]/25 hover:text-white hover:shadow-[0_4px_12px_rgba(197,164,109,0.22)]'
                }`}
              >
                English
              </button>
              <button
                type="button"
                onClick={() => onToggleLang('gu')}
                className={`px-3.5 py-1.5 text-xs font-medium transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer ${
                  lang === 'gu'
                    ? 'bg-[#C5A46D] text-[#102B46] font-semibold hover:bg-[#E5CFA6] hover:shadow-[0_6px_16px_rgba(197,164,109,0.35)]'
                    : 'text-white/85 hover:bg-[#C5A46D]/25 hover:text-white hover:shadow-[0_4px_12px_rgba(197,164,109,0.22)]'
                }`}
              >
                ગુજરાતી
              </button>
            </div>
          </div>

          {/* Dominant Focal Headline & Brand Presence */}
          <div className="mt-7 sm:mt-10 max-w-3xl">
            <p className="text-xs sm:text-sm font-semibold tracking-[0.14em] sm:tracking-[0.2em] uppercase text-white/85 mb-3 leading-relaxed">
              {BUSINESS_CONFIG.brandName} · {BUSINESS_CONFIG.gujaratiTagline}
            </p>

            <h1 className="font-serif text-[clamp(2rem,4.5vw,3.85rem)] font-semibold leading-[1.08] tracking-tight text-white">
              {t.hero.headline}
            </h1>

            <p className="mt-3.5 sm:mt-4 text-base sm:text-xl font-medium text-[#E5CFA6] leading-relaxed">
              {t.hero.gujaratiSupport}
            </p>

            <p className="mt-3 sm:mt-4 text-sm sm:text-base text-white/85 max-w-2xl leading-relaxed">
              {t.hero.description}
            </p>

            {/* Three Premium CTAs with Clear Primary Hierarchy */}
            <div className="mt-7 sm:mt-8 flex flex-wrap items-center gap-3 sm:gap-4">
              <button
                type="button"
                onClick={() => scrollToSection('properties')}
                className="inline-flex items-center justify-center gap-2.5 px-6 sm:px-7 py-3.5 rounded-full text-sm font-semibold bg-[#C5A46D] text-[#102B46] hover:bg-[#E8D2A6] hover:text-[#0B1E33] hover:shadow-[0_10px_28px_rgba(229,207,166,0.45)] transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <span>{t.hero.ctaExplore}</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={onOpenSellModal}
                className="inline-flex items-center justify-center px-5 sm:px-6 py-3.5 text-sm font-medium border border-white/40 text-white bg-white/5 hover:bg-[#C5A46D] hover:text-[#102B46] hover:border-[#C5A46D] hover:shadow-[0_10px_26px_rgba(197,164,109,0.38)] transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A46D]"
              >
                {t.hero.ctaSell}
              </button>

              <button
                type="button"
                onClick={() => scrollToSection('contact')}
                className="inline-flex items-center justify-center px-4 sm:px-5 py-3.5 text-sm font-medium text-white/90 hover:bg-white/15 hover:text-[#E5CFA6] hover:shadow-[0_8px_22px_rgba(0,0,0,0.28)] underline underline-offset-4 decoration-white/30 hover:decoration-[#E5CFA6] transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer"
              >
                {t.hero.ctaContact}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Full-Width Property Search Console anchored cleanly below Hero split */}
      <div className="relative z-20 bg-[#F6F4EF]/78 border-b border-[#102B46]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6 sm:-mt-8 pb-8 sm:pb-10">
          <form
            onSubmit={handleSubmit}
            aria-label={t.hero.searchTitle}
            className="bg-white border border-[#102B46]/12 shadow-[0_14px_40px_rgba(16,43,70,0.08)] p-4 sm:p-6"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5 sm:gap-4 items-end">
              <div>
                <label
                  htmlFor="hero-property-type"
                  className="block text-xs font-semibold text-[#102B46] mb-1.5"
                >
                  {t.hero.propertyTypeLabel}
                </label>
                <select
                  id="hero-property-type"
                  value={propertyType}
                  onChange={(e) => setPropertyType(e.target.value)}
                  className="w-full h-11 px-3 bg-[#F6F4EF] border border-[#102B46]/15 text-sm text-[#252525] focus:outline-none focus:border-[#C5A46D]"
                >
                  <option value="all">
                    {lang === 'gu' ? 'બધા પ્રકાર' : 'All Property Types'}
                  </option>
                  <option value="luxury-flats">
                    {lang === 'gu' ? 'લક્ઝરી ફ્લેટ્સ' : 'Flats / Luxury Apartments'}
                  </option>
                  <option value="premium-bungalows">
                    {lang === 'gu' ? 'બંગલા / સ્વતંત્ર ઘર' : 'Bungalows / Independent Houses'}
                  </option>
                  <option value="residential-plots">
                    {lang === 'gu' ? 'રહેણાંક પ્લોટ્સ' : 'Residential Plots'}
                  </option>
                  <option value="commercial-shops">
                    {lang === 'gu' ? 'કોમર્શિયલ દુકાનો / શોરૂમ' : 'Commercial Shops / Showrooms'}
                  </option>
                  <option value="office-spaces">
                    {lang === 'gu' ? 'ઓફિસ સ્પેસ' : 'Commercial Office Spaces'}
                  </option>
                  <option value="agricultural-land">
                    {lang === 'gu' ? 'ખેતીની જમીન' : 'Agricultural Land'}
                  </option>
                  <option value="commercial-land">
                    {lang === 'gu' ? 'કોમર્શિયલ જમીન' : 'Commercial Land'}
                  </option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="hero-transaction"
                  className="block text-xs font-semibold text-[#102B46] mb-1.5"
                >
                  {t.hero.transactionLabel}
                </label>
                <select
                  id="hero-transaction"
                  value={transaction}
                  onChange={(e) => setTransaction(e.target.value)}
                  className="w-full h-11 px-3 bg-[#F6F4EF] border border-[#102B46]/15 text-sm text-[#252525] focus:outline-none focus:border-[#C5A46D]"
                >
                  <option value="all">{lang === 'gu' ? 'ખરીદી / વેચાણ / ભાડે' : 'Buy / Sell / Rent'}</option>
                  <option value="buy">{lang === 'gu' ? 'ખરીદી (Buy)' : 'Buy'}</option>
                  <option value="sell">{lang === 'gu' ? 'વેચાણ (Sell)' : 'Sell'}</option>
                  <option value="rent">{lang === 'gu' ? 'ભાડે (Rent)' : 'Rent'}</option>
                  <option value="lease">{lang === 'gu' ? 'લીઝ (Lease)' : 'Lease'}</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="hero-location"
                  className="block text-xs font-semibold text-[#102B46] mb-1.5"
                >
                  {t.hero.locationLabel}
                </label>
                <select
                  id="hero-location"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="w-full h-11 px-3 bg-[#F6F4EF] border border-[#102B46]/15 text-sm text-[#252525] focus:outline-none focus:border-[#C5A46D]"
                >
                  <option value="all">{lang === 'gu' ? 'સમગ્ર ગાંધીનગર' : 'All Gandhinagar'}</option>
                  <option value="sargasan">{lang === 'gu' ? 'સરગાસણ' : 'Sargasan'}</option>
                  <option value="kudasan">{lang === 'gu' ? 'કુડાસણ' : 'Kudasan'}</option>
                  <option value="raysan">{lang === 'gu' ? 'રાયસણ / રાંદેસણ' : 'Raysan / Randesan'}</option>
                  <option value="gift-city">{lang === 'gu' ? 'ઇન્ફોસિટી / ગિફ્ટ સિટી રોડ' : 'Infocity / GIFT City Road'}</option>
                  <option value="adalaj">{lang === 'gu' ? 'અડાલજ / આસપાસનો વિસ્તાર' : 'Adalaj & Outskirts'}</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="hero-budget"
                  className="block text-xs font-semibold text-[#102B46] mb-1.5"
                >
                  {t.hero.budgetLabel}
                </label>
                <select
                  id="hero-budget"
                  value={budget}
                  onChange={(e) => setBudget(e.target.value)}
                  className="w-full h-11 px-3 bg-[#F6F4EF] border border-[#102B46]/15 text-sm text-[#252525] focus:outline-none focus:border-[#C5A46D]"
                >
                  <option value="all">{lang === 'gu' ? 'કોઈપણ બજેટ' : 'Any Budget Range'}</option>
                  <option value="under-50l">{lang === 'gu' ? '₹50 લાખ સુધી' : 'Under ₹50 Lakhs'}</option>
                  <option value="50l-1cr">{lang === 'gu' ? '₹50 લાખ – ₹1 કરોડ' : '₹50 Lakhs – ₹1 Cr'}</option>
                  <option value="1cr-2.5cr">{lang === 'gu' ? '₹1 કરોડ – ₹2.5 કરોડ' : '₹1 Cr – ₹2.5 Cr'}</option>
                  <option value="2.5cr-plus">{lang === 'gu' ? '₹2.5 કરોડ થી વધુ' : '₹2.5 Cr & Above'}</option>
                </select>
              </div>

              <div>
                <button
                  type="submit"
                  className="group w-full h-11 px-5 inline-flex items-center justify-center gap-2 bg-[#102B46] hover:bg-[#C5A46D] text-white hover:text-[#102B46] hover:shadow-[0_10px_24px_rgba(197,164,109,0.38)] text-sm font-semibold transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A46D]"
                >
                  <Search className="w-4 h-4 text-[#C5A46D] group-hover:text-[#102B46] transition-colors duration-200" />
                  <span>{t.hero.searchBtn}</span>
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};
