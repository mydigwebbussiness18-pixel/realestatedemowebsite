import React from 'react';
import { Phone, MapPin, MessageCircle, ExternalLink } from 'lucide-react';
import { BUSINESS_CONFIG, buildWhatsAppUrl, type Language } from '../data/businessConfig';
import type { TranslationContent } from '../data/translations';

interface OfficeShowcaseBannerProps {
  lang: Language;
  t: TranslationContent;
}

export const OfficeShowcaseBanner: React.FC<OfficeShowcaseBannerProps> = ({ lang, t }) => {
  return (
    <section
      aria-label={t.about.officePhotoTitle}
      className="bg-[#F6F4EF]/78 pb-12 sm:pb-14 border-b border-[#102B46]/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white border border-[#102B46]/12 shadow-[0_10px_30px_rgba(16,43,70,0.05)] overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
          {/* Left: Real Office Storefront Photograph */}
          <div className="lg:col-span-5 bg-[#F6F4EF] border-b lg:border-b-0 lg:border-r border-[#102B46]/12 overflow-hidden">
            <img
              src={BUSINESS_CONFIG.images.officePhoto}
              alt={t.about.officePhotoTitle}
              referrerPolicy="no-referrer"
              loading="lazy"
              decoding="async"
              className="w-full aspect-[4/3] sm:aspect-[16/10] lg:aspect-auto lg:h-full lg:min-h-[340px] object-cover object-top animate-float-office"
            />
          </div>

          {/* Right: Founder & Sargasan Office Information */}
          <div className="lg:col-span-7 p-5 sm:p-8 lg:p-10 flex flex-col justify-between gap-6 min-w-0">
            <div>
              <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#7C5E2B] mb-2">
                {t.about.officePhotoTitle}
              </p>

              <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-semibold text-[#102B46] leading-tight">
                {BUSINESS_CONFIG.brandName}
              </h2>

              <p className="mt-1.5 text-base sm:text-lg font-medium text-[#7C5E2B]">
                {BUSINESS_CONFIG.gujaratiTagline}
              </p>

              <p className="mt-4 text-sm sm:text-base text-[#252525]/85 leading-relaxed max-w-2xl">
                {lang === 'gu'
                  ? 'રહેણાંક મકાનો, ફ્લેટ્સ, કોમર્શિયલ દુકાનો, ઓફિસો અને જમીન-પ્લોટના ખરીદ-વેચાણ અને ભાડાની સેવાઓ માટે સરગાસણ સ્થિત અમારી ઓફિસની મુલાકાત લો.'
                  : 'Visit our Sargasan office or connect directly with our leadership for trusted residential, commercial, and land & plot advisory across Gandhinagar.'}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-5 border-t border-[#102B46]/10">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#8A6D3B] mb-1">
                  {t.about.founderLabel}
                </p>
                <p className="font-brand text-xl sm:text-[26px] font-bold tracking-[0.06em] bg-gradient-to-r from-[#102B46] via-[#1C4770] to-[#7C5E2B] bg-clip-text text-transparent leading-snug">
                  {t.about.founderName}
                </p>
              </div>

              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#8A6D3B] mb-1">
                  {t.contact.addressLabel}
                </p>
                <p className="flex items-start gap-2 text-xs sm:text-sm text-[#252525]/80 leading-relaxed">
                  <MapPin className="w-4 h-4 text-[#C5A46D] shrink-0 mt-0.5" />
                  <span>{t.about.officePhotoCaption}</span>
                </p>
              </div>
            </div>

            <div className="pt-5 border-t border-[#102B46]/10 flex flex-wrap items-center gap-3">
              <a
                href={BUSINESS_CONFIG.founderPhoneHref}
                className="group inline-flex items-center justify-center gap-2 px-5 py-3 text-xs sm:text-sm font-semibold bg-[#102B46] text-white hover:bg-[#C5A46D] hover:text-[#102B46] hover:shadow-[0_10px_24px_rgba(197,164,109,0.38)] transition-all duration-200 whitespace-nowrap shrink-0 tabular-nums focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A46D]"
              >
                <Phone className="w-4 h-4 text-[#C5A46D] group-hover:text-[#102B46] transition-colors duration-200" />
                <span>{t.about.callFounderBtn}</span>
              </a>

              <a
                href={buildWhatsAppUrl(
                  'Hello Jagdishsinh Vaghela (RAJ REAL ESTATE), I am interested in your property services. Please share more details.',
                  BUSINESS_CONFIG.founderWhatsappE164
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 text-xs sm:text-sm font-semibold bg-[#C5A46D] text-[#102B46] hover:bg-[#102B46] hover:text-white hover:shadow-[0_10px_24px_rgba(16,43,70,0.26)] transition-all duration-200 whitespace-nowrap shrink-0 tabular-nums"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp {BUSINESS_CONFIG.founderPhoneDisplay}</span>
              </a>

              <a
                href={BUSINESS_CONFIG.googleBusinessProfile.profileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 px-4 py-3 text-xs sm:text-sm font-semibold border border-[#102B46]/25 text-[#102B46] hover:bg-[#102B46] hover:text-white hover:border-[#102B46] hover:shadow-[0_8px_22px_rgba(16,43,70,0.22)] transition-all duration-200 whitespace-nowrap shrink-0"
              >
                <span>{t.contact.directionsBtn}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
