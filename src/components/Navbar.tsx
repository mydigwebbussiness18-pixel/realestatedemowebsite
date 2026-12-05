import React, { useEffect, useState } from 'react';
import { Menu, X, Phone } from 'lucide-react';
import { BUSINESS_CONFIG, type Language } from '../data/businessConfig';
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

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    sectionId: string,
    category?: CategoryFilter
  ) => {
    e.preventDefault();
    setMobileOpen(false);
    if (category) {
      onSelectCategoryNav(category, sectionId);
    } else {
      const target = document.getElementById(sectionId);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  };

  const navItems: { label: string; sectionId: string; category?: CategoryFilter }[] = [
    { label: t.nav.home, sectionId: 'home' },
    { label: t.nav.about, sectionId: 'about' },
    { label: t.nav.properties, sectionId: 'properties', category: 'all' },
    { label: t.nav.residential, sectionId: 'properties', category: 'residential' },
    { label: t.nav.commercial, sectionId: 'properties', category: 'commercial' },
    { label: t.nav.landPlots, sectionId: 'land-plots' },
  ];

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-colors duration-200 ${
        scrolled
          ? 'bg-[#102B46]/95 backdrop-blur-md border-b border-white/10 shadow-sm'
          : 'bg-[#102B46]/80 backdrop-blur-sm border-b border-white/10'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 md:h-[72px] flex items-center justify-between gap-6 lg:gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#home"
          onClick={(e) => handleLinkClick(e, 'home')}
          className="font-serif text-lg sm:text-xl font-semibold tracking-wide text-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C5A46D]"
        >
          {BUSINESS_CONFIG.brandName}
        </a>

        {/* Zone 2: Concise single-line navigation links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-6 text-[13px] font-medium text-white/85"
        >
          {navItems.map((item) => (
            <a
              key={`${item.sectionId}-${item.label}`}
              href={`#${item.sectionId}`}
              onClick={(e) => handleLinkClick(e, item.sectionId, item.category)}
              className="relative py-1 whitespace-nowrap shrink-0 hover:text-[#C5A46D] transition-colors duration-200 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1px] after:w-0 after:bg-[#C5A46D] hover:after:w-full after:transition-all after:duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C5A46D]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Menu Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#contact"
            onClick={(e) => handleLinkClick(e, 'contact')}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-xs font-semibold tracking-wide text-[#102B46] bg-[#C5A46D] hover:bg-[#d3b683] transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            {t.nav.contact}
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 text-white hover:text-[#C5A46D] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-[#C5A46D]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Smooth Mobile Navigation Drawer */}
      <div
        className={`lg:hidden overflow-hidden transition-all duration-200 ease-out bg-[#102B46] border-t border-white/10 ${
          mobileOpen ? 'max-h-[540px] opacity-100' : 'max-h-0 opacity-0 pointer-events-none'
        }`}
      >
        <div className="px-5 py-5 space-y-4">
          <nav aria-label="Mobile Navigation" className="grid grid-cols-1 gap-1">
            {navItems.map((item) => (
              <a
                key={`mobile-${item.sectionId}-${item.label}`}
                href={`#${item.sectionId}`}
                onClick={(e) => handleLinkClick(e, item.sectionId, item.category)}
                className="flex items-center min-h-[44px] px-2 text-sm font-medium text-white/90 hover:text-[#C5A46D] border-b border-white/10 transition-colors duration-200"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={(e) => handleLinkClick(e, 'contact')}
              className="flex items-center min-h-[44px] px-2 text-sm font-medium text-[#C5A46D] border-b border-white/10"
            >
              {t.nav.contact}
            </a>
          </nav>

          <div className="flex items-center justify-between pt-2 gap-3">
            <div
              role="group"
              aria-label="Language Switcher"
              className="inline-flex border border-white/20 bg-white/5 p-0.5"
            >
              <button
                type="button"
                onClick={() => onToggleLang('en')}
                className={`px-3 py-1.5 text-xs font-medium transition-colors duration-200 whitespace-nowrap shrink-0 ${
                  lang === 'en' ? 'bg-[#C5A46D] text-[#102B46]' : 'text-white/80 hover:text-white'
                }`}
              >
                English
              </button>
              <button
                type="button"
                onClick={() => onToggleLang('gu')}
                className={`px-3 py-1.5 text-xs font-medium transition-colors duration-200 whitespace-nowrap shrink-0 ${
                  lang === 'gu' ? 'bg-[#C5A46D] text-[#102B46]' : 'text-white/80 hover:text-white'
                }`}
              >
                ગુજરાતી
              </button>
            </div>

            <a
              href={BUSINESS_CONFIG.primaryPhoneHref}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold bg-[#C5A46D] text-[#102B46] whitespace-nowrap shrink-0"
            >
              <Phone className="w-3.5 h-3.5" />
              <span className="tabular-nums">{BUSINESS_CONFIG.primaryPhoneDisplay}</span>
            </a>
          </div>
        </div>
      </div>
    </header>
  );
};
