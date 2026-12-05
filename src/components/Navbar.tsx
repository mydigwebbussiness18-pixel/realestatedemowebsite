import React, { useEffect, useState } from 'react';
import { Menu, X, Phone, ArrowUpRight } from 'lucide-react';
import { BUSINESS_CONFIG, SITE_CUSTOMIZATION, type Language } from '../data/businessConfig';
import type { TranslationContent } from '../data/translations';
import type { CategoryFilter } from '../data/properties';

interface NavbarProps {
  lang: Language;
  onToggleLang: (lang: Language) => void;
  t: TranslationContent;
  onSelectCategoryNav: (category: CategoryFilter, sectionId: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  lang,
  onToggleLang,
  t,
  onSelectCategoryNav,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('home');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = ['home', 'properties', 'land-plots', 'about', 'contact'];
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: '-35% 0px -50% 0px', threshold: 0.01 }
    );

    for (const id of sectionIds) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    sectionId: string,
    category?: CategoryFilter
  ) => {
    e.preventDefault();
    setMobileOpen(false);
    setActiveSection(sectionId);
    if (category) {
      onSelectCategoryNav(category, sectionId);
    } else {
      const target = document.getElementById(sectionId);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  };

  const navItems: {
    id: string;
    label: string;
    sectionId: string;
    category?: CategoryFilter;
  }[] = [
    { id: 'nav-home', label: t.nav.home, sectionId: 'home' },
    { id: 'nav-about', label: t.nav.about, sectionId: 'about' },
    {
      id: 'nav-properties',
      label: t.nav.properties,
      sectionId: 'properties',
      category: 'all',
    },
    {
      id: 'nav-residential',
      label: t.nav.residential,
      sectionId: 'properties',
      category: 'residential',
    },
    {
      id: 'nav-commercial',
      label: t.nav.commercial,
      sectionId: 'properties',
      category: 'commercial',
    },
    { id: 'nav-land', label: t.nav.landPlots, sectionId: 'land-plots' },
  ];

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-200 ${
        scrolled
          ? 'bg-[#0C2137]/97 border-b border-[#C5A46D]/35 shadow-[0_10px_32px_rgba(9,22,36,0.3)]'
          : 'bg-[#102B46]/92 border-b border-[#C5A46D]/25'
      }`}
    >
      <div
        className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4 lg:gap-8 transition-all duration-200 ${
          scrolled ? 'h-16 md:h-[68px]' : 'h-16 md:h-[76px]'
        }`}
      >
        {/* Zone 1: Architectural Crest & Single-Line Brand Wordmark */}
        <a
          href="#home"
          onClick={(e) => handleLinkClick(e, 'home')}
          className="group inline-flex items-center gap-2.5 sm:gap-3 min-w-0 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C5A46D]"
        >
          {SITE_CUSTOMIZATION.showBrandCrest && (
            <svg
              viewBox="0 0 32 32"
              className="w-6 h-6 sm:w-7 sm:h-7 shrink-0 text-[#C5A46D] transition-transform duration-200 group-hover:scale-105"
              aria-hidden="true"
              fill="none"
            >
              <rect
                x="1.5"
                y="1.5"
                width="29"
                height="29"
                stroke="currentColor"
                strokeWidth="1.25"
              />
              <path
                d="M9 24V11.5L16 7L23 11.5V24"
                stroke="currentColor"
                strokeWidth="1.35"
              />
              <path
                d="M13 24V16.5C13 14.843 14.343 13.5 16 13.5C17.657 13.5 19 14.843 19 16.5V24"
                stroke="#FFFFFF"
                strokeOpacity="0.9"
                strokeWidth="1.25"
              />
            </svg>
          )}
          <span className="font-brand text-[13.5px] min-[380px]:text-[15.5px] sm:text-[18px] md:text-[20px] font-bold tracking-[0.14em] sm:tracking-[0.2em] bg-gradient-to-r from-white via-[#F5E6CA] to-[#C5A46D] bg-clip-text text-transparent drop-shadow-[0_1px_2px_rgba(0,0,0,0.35)] transition-all duration-200 group-hover:from-[#F5E6CA] group-hover:to-[#E8D2A6] whitespace-nowrap shrink-0">
            {BUSINESS_CONFIG.brandName}
          </span>
        </a>

        {/* Zone 2: Precision Editorial Navigation Links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-7 xl:gap-8 text-[13px] font-medium tracking-[0.03em] text-white/85"
        >
          {navItems.map((item) => {
            const isActive =
              (item.sectionId === 'home' && activeSection === 'home') ||
              (item.sectionId === 'about' && activeSection === 'about') ||
              (item.sectionId === 'land-plots' && activeSection === 'land-plots') ||
              (item.id === 'nav-properties' && activeSection === 'properties');

            return (
              <a
                key={item.id}
                href={`#${item.sectionId}`}
                onClick={(e) => handleLinkClick(e, item.sectionId, item.category)}
                className={`relative py-2 whitespace-nowrap shrink-0 transition-colors duration-200 after:content-[''] after:absolute after:left-0 after:bottom-0.5 after:h-[1.5px] after:bg-[#C5A46D] after:transition-all after:duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C5A46D] ${
                  isActive
                    ? 'text-[#E5CFA6] after:w-full'
                    : 'hover:text-[#E5CFA6] after:w-0 hover:after:w-full'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Luxury CTA + Mobile Menu Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#contact"
            onClick={(e) => handleLinkClick(e, 'contact')}
            className="hidden sm:inline-flex items-center justify-center gap-1.5 px-5 py-2.5 text-[11px] font-bold tracking-[0.12em] uppercase text-[#102B46] bg-[#C5A46D] hover:bg-[#E8D2A6] hover:text-[#0B1E33] hover:shadow-[0_8px_22px_rgba(197,164,109,0.45)] transition-all duration-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <span>{t.nav.contact}</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 text-white border border-white/15 hover:bg-[#C5A46D] hover:border-[#C5A46D] hover:text-[#102B46] hover:shadow-[0_6px_18px_rgba(197,164,109,0.38)] transition-all duration-200 focus-visible:outline-2 focus-visible:outline-[#C5A46D]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Smooth Mobile Navigation Drawer */}
      <div
        className={`lg:hidden overflow-hidden transition-all duration-200 ease-out bg-[#0C2137] border-t border-[#C5A46D]/20 ${
          mobileOpen ? 'max-h-[560px] opacity-100' : 'max-h-0 opacity-0 pointer-events-none'
        }`}
      >
        <div className="px-5 py-5 space-y-4">
          <nav aria-label="Mobile Navigation" className="grid grid-cols-1 gap-1">
            {navItems.map((item) => (
              <a
                key={`mobile-${item.id}`}
                href={`#${item.sectionId}`}
                onClick={(e) => handleLinkClick(e, item.sectionId, item.category)}
                className="flex items-center justify-between min-h-[46px] px-2 text-sm font-medium text-white/90 hover:text-[#C5A46D] border-b border-white/10 transition-colors duration-200"
              >
                <span>{item.label}</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#C5A46D]/70" />
              </a>
            ))}
            <a
              href="#contact"
              onClick={(e) => handleLinkClick(e, 'contact')}
              className="flex items-center justify-between min-h-[46px] px-2 text-sm font-semibold text-[#C5A46D] border-b border-white/10"
            >
              <span>{t.nav.contact}</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </nav>

          <div className="flex flex-wrap items-center justify-between pt-2 gap-3">
            <div
              role="group"
              aria-label="Language Switcher"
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

            <a
              href={BUSINESS_CONFIG.founderPhoneHref}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold bg-[#C5A46D] text-[#102B46] hover:bg-[#E8D2A6] hover:text-[#0B1E33] hover:shadow-[0_8px_20px_rgba(197,164,109,0.4)] transition-all duration-200 whitespace-nowrap shrink-0"
            >
              <Phone className="w-3.5 h-3.5" />
              <span className="tabular-nums">{BUSINESS_CONFIG.founderPhoneDisplay}</span>
            </a>
          </div>
        </div>
      </div>
    </header>
  );
};
