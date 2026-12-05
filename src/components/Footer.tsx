import React from 'react';
import { Phone, MessageCircle, MapPin } from 'lucide-react';
import { BUSINESS_CONFIG, buildWhatsAppUrl, type Language } from '../data/businessConfig';
import type { TranslationContent } from '../data/translations';
import type { CategoryFilter } from '../data/properties';

interface FooterProps {
  lang: Language;
  onToggleLang: (lang: Language) => void;
  t: TranslationContent;
  onSelectCategoryNav: (category: CategoryFilter, sectionId: string) => void;
}

export const Footer: React.FC<FooterProps> = ({
  lang,
  onToggleLang,
  t,
  onSelectCategoryNav,
}) => {
  const year = new Date().getFullYear();

  const handleNav = (
    e: React.MouseEvent<HTMLAnchorElement>,
    sectionId: string,
    category?: CategoryFilter
  ) => {
    e.preventDefault();
    if (category) {
      onSelectCategoryNav(category, sectionId);
    } else {
      const target = document.getElementById(sectionId);
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <footer className="bg-[#102B46]/88 text-white border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/15">
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3.5">
              <img
                src={BUSINESS_CONFIG.images.brandLogo}
                alt={`${BUSINESS_CONFIG.brandName} Logo`}
                referrerPolicy="no-referrer"
                loading="lazy"
                decoding="async"
                className="w-16 h-16 sm:w-[72px] sm:h-[72px] rounded-full object-cover bg-white border border-[#C5A46D]/75 shadow-[0_6px_18px_rgba(0,0,0,0.35)] shrink-0"
              />
              <div>
                <h2 className="font-brand text-xl sm:text-2xl font-bold tracking-wider text-white">
                  {BUSINESS_CONFIG.brandName}
                </h2>
                <p className="mt-1 text-sm font-medium text-[#E5CFA6]">
                  {BUSINESS_CONFIG.gujaratiTagline}
                </p>
              </div>
            </div>
            <p className="text-sm text-white/75 leading-relaxed">{t.footer.tagline}</p>

            <div className="pt-2">
              <div
                role="group"
                aria-label="Footer Language Switcher"
                className="inline-flex border border-white/20 bg-white/5 p-0.5"
              >
                <button
                  type="button"
                  onClick={() => onToggleLang('en')}
                  className={`px-3 py-1.5 text-xs font-medium transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer ${
                    lang === 'en'
                      ? 'bg-[#C5A46D] text-[#102B46] font-semibold hover:bg-[#E5CFA6] hover:shadow-[0_6px_16px_rgba(197,164,109,0.35)]'
                      : 'text-white/80 hover:bg-[#C5A46D]/25 hover:text-white hover:shadow-[0_4px_12px_rgba(197,164,109,0.22)]'
                  }`}
                >
                  English
                </button>
                <button
                  type="button"
                  onClick={() => onToggleLang('gu')}
                  className={`px-3 py-1.5 text-xs font-medium transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer ${
                    lang === 'gu'
                      ? 'bg-[#C5A46D] text-[#102B46] font-semibold hover:bg-[#E5CFA6] hover:shadow-[0_6px_16px_rgba(197,164,109,0.35)]'
                      : 'text-white/80 hover:bg-[#C5A46D]/25 hover:text-white hover:shadow-[0_4px_12px_rgba(197,164,109,0.22)]'
                  }`}
                >
                  ગુજરાતી
                </button>
              </div>
            </div>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#C5A46D] mb-4">
              {t.footer.quickLinks}
            </h3>
            <ul className="space-y-2.5 text-sm text-white/80">
              <li>
                <a href="#home" onClick={(e) => handleNav(e, 'home')} className="hover:text-[#C5A46D] transition-colors">
                  {t.nav.home}
                </a>
              </li>
              <li>
                <a href="#about" onClick={(e) => handleNav(e, 'about')} className="hover:text-[#C5A46D] transition-colors">
                  {t.nav.about}
                </a>
              </li>
              <li>
                <a
                  href="#properties"
                  onClick={(e) => handleNav(e, 'properties', 'all')}
                  className="hover:text-[#C5A46D] transition-colors"
                >
                  {t.nav.properties}
                </a>
              </li>
              <li>
                <a href="#land-plots" onClick={(e) => handleNav(e, 'land-plots')} className="hover:text-[#C5A46D] transition-colors">
                  {t.nav.landPlots}
                </a>
              </li>
              <li>
                <a href="#contact" onClick={(e) => handleNav(e, 'contact')} className="hover:text-[#C5A46D] transition-colors">
                  {t.nav.contact}
                </a>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#C5A46D] mb-4">
              {t.footer.categoriesTitle}
            </h3>
            <ul className="space-y-2.5 text-sm text-white/80">
              <li>
                <a
                  href="#properties"
                  onClick={(e) => handleNav(e, 'properties', 'residential')}
                  className="hover:text-[#C5A46D] transition-colors"
                >
                  {lang === 'gu' ? 'ફ્લેટ્સ અને લક્ઝરી એપાર્ટમેન્ટ્સ' : 'Flats & Luxury Apartments'}
                </a>
              </li>
              <li>
                <a
                  href="#properties"
                  onClick={(e) => handleNav(e, 'properties', 'residential')}
                  className="hover:text-[#C5A46D] transition-colors"
                >
                  {lang === 'gu' ? 'બંગલા અને સ્વતંત્ર ઘર' : 'Bungalows & Independent Houses'}
                </a>
              </li>
              <li>
                <a
                  href="#properties"
                  onClick={(e) => handleNav(e, 'properties', 'commercial')}
                  className="hover:text-[#C5A46D] transition-colors"
                >
                  {lang === 'gu' ? 'કોમર્શિયલ દુકાનો અને ઓફિસ' : 'Commercial Shops & Offices'}
                </a>
              </li>
              <li>
                <a
                  href="#properties"
                  onClick={(e) => handleNav(e, 'properties', 'land')}
                  className="hover:text-[#C5A46D] transition-colors"
                >
                  {lang === 'gu' ? 'રહેણાંક અને કોમર્શિયલ પ્લોટ' : 'Residential & Commercial Plots'}
                </a>
              </li>
              <li>
                <a href="#land-plots" onClick={(e) => handleNav(e, 'land-plots')} className="hover:text-[#C5A46D] transition-colors">
                  {lang === 'gu' ? 'ખેતીની અને રોકાણ જમીન' : 'Agricultural & Investment Land'}
                </a>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-3.5 text-sm text-white/80">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#C5A46D] mb-4">
              {t.footer.contactTitle}
            </h3>
            <div className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-[#C5A46D] shrink-0 mt-1" />
              <span className="leading-relaxed">{BUSINESS_CONFIG.address}</span>
            </div>
            <div className="flex items-center gap-2.5 tabular-nums">
              <Phone className="w-4 h-4 text-[#C5A46D] shrink-0" />
              <a href={BUSINESS_CONFIG.primaryPhoneHref} className="hover:text-[#C5A46D] transition-colors">
                +91 {BUSINESS_CONFIG.primaryPhoneDisplay}
              </a>
            </div>
            <div className="flex items-center gap-2.5 tabular-nums">
              <Phone className="w-4 h-4 text-[#C5A46D] shrink-0" />
              <a href={BUSINESS_CONFIG.secondaryPhoneHref} className="hover:text-[#C5A46D] transition-colors">
                {BUSINESS_CONFIG.secondaryPhoneDisplay}
              </a>
            </div>
            <div className="pt-1">
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold bg-[#C5A46D] text-[#102B46] hover:bg-[#E8D2A6] hover:text-[#0B1E33] hover:shadow-[0_10px_26px_rgba(229,207,166,0.42)] transition-all duration-200 whitespace-nowrap shrink-0"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>WhatsApp +91 {BUSINESS_CONFIG.primaryPhoneDisplay}</span>
              </a>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-white/60">
          <p>
            &copy; {year} {BUSINESS_CONFIG.brandName}. {t.footer.rights}
          </p>
          <p className="max-w-xl leading-relaxed">{t.footer.illustrativeDisclaimer}</p>
        </div>
      </div>
    </footer>
  );
};
