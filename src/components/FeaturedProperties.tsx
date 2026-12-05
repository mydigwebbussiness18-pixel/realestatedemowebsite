import React from 'react';
import { MapPin, Maximize2, BedDouble, MessageCircle, Eye, RotateCcw } from 'lucide-react';
import {
  buildWhatsAppUrl,
  getIntentWhatsAppMessage,
  type Language,
} from '../data/businessConfig';
import type { TranslationContent } from '../data/translations';
import {
  type CategoryFilter,
  type DemoPropertyItem,
  type TransactionMode,
} from '../data/properties';
import { ArchitecturalVisual } from './ArchitecturalVisual';

interface FeaturedPropertiesProps {
  lang: Language;
  t: TranslationContent;
  properties: DemoPropertyItem[];
  activeCategory: CategoryFilter;
  activeTransaction: TransactionMode;
  activeTypeLabel: string | null;
  onChangeCategory: (cat: CategoryFilter) => void;
  onChangeTransaction: (tx: TransactionMode) => void;
  onResetAllFilters: () => void;
  onOpenDetails: (property: DemoPropertyItem) => void;
}

export const FeaturedProperties: React.FC<FeaturedPropertiesProps> = ({
  lang,
  t,
  properties,
  activeCategory,
  activeTransaction,
  activeTypeLabel,
  onChangeCategory,
  onChangeTransaction,
  onResetAllFilters,
  onOpenDetails,
}) => {
  const categoryTabs: { id: CategoryFilter; label: string }[] = [
    { id: 'all', label: t.featured.filters.all },
    { id: 'residential', label: t.featured.filters.residential },
    { id: 'commercial', label: t.featured.filters.commercial },
    { id: 'land', label: t.featured.filters.land },
  ];

  const txTabs: { id: TransactionMode; label: string }[] = [
    { id: 'all', label: t.featured.transactionFilters.all },
    { id: 'buy', label: t.featured.transactionFilters.buy },
    { id: 'sell', label: t.featured.transactionFilters.sell },
    { id: 'rent', label: t.featured.transactionFilters.rent },
    { id: 'lease', label: t.featured.transactionFilters.lease },
  ];

  return (
    <section id="properties" className="py-14 sm:py-20 lg:py-24 bg-white/82 border-y border-[#102B46]/8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#7C5E2B] mb-2">
              {t.featured.eyebrow}
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#102B46] leading-tight">
              {t.featured.heading}
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#252525]/80 leading-relaxed">
              {t.featured.subheading}
            </p>
          </div>

          {(activeTypeLabel || activeCategory !== 'all' || activeTransaction !== 'all') && (
            <button
              type="button"
              onClick={onResetAllFilters}
              className="self-start lg:self-end inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-[#102B46] border border-[#102B46]/20 hover:bg-[#102B46] hover:text-white hover:border-[#102B46] hover:shadow-[0_6px_16px_rgba(16,43,70,0.2)] transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>{t.featured.resetFilters}</span>
            </button>
          )}
        </div>

        {/* Honest Illustrative Notice */}
        <div className="mb-8 px-4 py-3 bg-[#F6F4EF] border border-[#C5A46D]/40 text-xs sm:text-sm text-[#252525]/85">
          {t.featured.demoNotice}
        </div>

        {/* Interactive Filter Controls */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-8 border-b border-[#102B46]/10 mb-10">
          <div className="flex flex-wrap items-center gap-1.5 bg-[#F6F4EF] p-1 border border-[#102B46]/10">
            {categoryTabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => onChangeCategory(tab.id)}
                className={`px-3.5 py-2 text-xs font-semibold transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer ${
                  activeCategory === tab.id
                    ? 'bg-[#102B46] text-white hover:bg-[#C5A46D] hover:text-[#102B46] hover:shadow-[0_6px_16px_rgba(197,164,109,0.34)]'
                    : 'text-[#252525]/75 hover:bg-[#102B46]/10 hover:text-[#102B46] hover:shadow-[0_4px_12px_rgba(16,43,70,0.12)]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-1.5 bg-[#F6F4EF] p-1 border border-[#102B46]/10">
            {txTabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => onChangeTransaction(tab.id)}
                className={`px-3 py-2 text-xs font-medium transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer ${
                  activeTransaction === tab.id
                    ? 'bg-[#C5A46D] text-[#102B46] font-semibold hover:bg-[#102B46] hover:text-white hover:shadow-[0_6px_16px_rgba(16,43,70,0.22)]'
                    : 'text-[#252525]/75 hover:bg-[#C5A46D]/25 hover:text-[#102B46] hover:shadow-[0_4px_12px_rgba(197,164,109,0.22)]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Results Grid or Empty State */}
        {properties.length === 0 ? (
          <div className="bg-[#F6F4EF] border border-[#102B46]/12 p-8 sm:p-12 text-center max-w-2xl mx-auto">
            <h3 className="font-serif text-2xl font-semibold text-[#102B46]">
              {t.featured.noResultsTitle}
            </h3>
            <p className="mt-2 text-sm text-[#252525]/80 leading-relaxed">
              {t.featured.noResultsDesc}
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <a
                href={buildWhatsAppUrl(
                  getIntentWhatsAppMessage('general', activeTypeLabel || undefined)
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="group/btn inline-flex items-center gap-2 px-5 py-3 text-xs font-semibold bg-[#102B46] text-white hover:bg-[#C5A46D] hover:text-[#102B46] hover:shadow-[0_10px_24px_rgba(197,164,109,0.38)] transition-all duration-200 whitespace-nowrap shrink-0"
              >
                <MessageCircle className="w-4 h-4 text-[#C5A46D] group-hover/btn:text-[#102B46] transition-colors duration-200" />
                <span>{t.featured.requestCustomWhatsapp}</span>
              </a>
              <button
                type="button"
                onClick={onResetAllFilters}
                className="inline-flex items-center gap-2 px-5 py-3 text-xs font-semibold border border-[#102B46]/25 text-[#102B46] hover:bg-[#102B46] hover:text-white hover:border-[#102B46] hover:shadow-[0_8px_20px_rgba(16,43,70,0.2)] transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer"
              >
                {t.featured.resetFilters}
              </button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {properties.map((item) => {
              const title = lang === 'gu' ? item.titleGu : item.titleEn;
              const categoryLabel =
                lang === 'gu' ? item.categoryLabelGu : item.categoryLabelEn;
              const location = lang === 'gu' ? item.locationGu : item.locationEn;
              const size = lang === 'gu' ? item.sizeGu : item.sizeEn;
              const bedsBaths = lang === 'gu' ? item.bedsBathsGu : item.bedsBathsEn;
              const priceLabel =
                lang === 'gu' ? item.pricePlaceholderGu : item.pricePlaceholderEn;
              const demoLabel =
                lang === 'gu' ? 'નમૂનારૂપ ડેમો લિસ્ટિંગ' : 'DEMO PROPERTY · ILLUSTRATIVE';
              const waHref = buildWhatsAppUrl(
                getIntentWhatsAppMessage(item.intent, item.titleEn)
              );

              return (
                <article
                  key={item.id}
                  className="group bg-[#F6F4EF] border border-[#102B46]/12 hover:border-[#C5A46D] transition-colors duration-200 flex flex-col overflow-hidden"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden bg-[#102B46]/10">
                    <ArchitecturalVisual
                      src={item.image}
                      webpSrc={item.webpSrc}
                      avifSrc={item.avifSrc}
                      svgVariant={item.svgVariant}
                      alt={`${title} - ${demoLabel}`}
                      title={title}
                      className="transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                  </div>

                  <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between min-w-0">
                    <div>
                      {/* Quiet 1-line unboxed kicker — no pill sandwich */}
                      <p className="text-[11px] font-semibold tracking-wider uppercase text-[#7C5E2B] mb-2">
                        {demoLabel} <span aria-hidden="true">·</span> {categoryLabel}
                      </p>

                      <h3 className="font-serif text-2xl font-semibold text-[#102B46] leading-snug">
                        {title}
                      </h3>

                      <div className="mt-3 space-y-2 text-xs sm:text-sm text-[#252525]/80">
                        <div className="flex items-start gap-2">
                          <MapPin className="w-4 h-4 text-[#C5A46D] shrink-0 mt-0.5" />
                          <span>{location}</span>
                        </div>

                        <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 tabular-nums">
                          <span className="inline-flex items-center gap-1.5">
                            <Maximize2 className="w-3.5 h-3.5 text-[#102B46]/60" />
                            <span>{size}</span>
                          </span>
                          {bedsBaths && (
                            <span className="inline-flex items-center gap-1.5">
                              <BedDouble className="w-3.5 h-3.5 text-[#102B46]/60" />
                              <span>{bedsBaths}</span>
                            </span>
                          )}
                        </div>
                      </div>

                      <div className="mt-4 pt-4 border-t border-[#102B46]/10">
                        <p className="text-sm font-semibold text-[#102B46]">{priceLabel}</p>
                      </div>
                    </div>

                    <div className="mt-5 grid grid-cols-1 min-[380px]:grid-cols-2 gap-2.5">
                      <button
                        type="button"
                        onClick={() => onOpenDetails(item)}
                        className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 text-xs font-semibold border border-[#102B46] text-[#102B46] hover:bg-[#102B46] hover:text-white hover:shadow-[0_8px_20px_rgba(16,43,70,0.22)] transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>{t.featured.viewDetails}</span>
                      </button>

                      <a
                        href={waHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 text-xs font-semibold bg-[#C5A46D] text-[#102B46] hover:bg-[#102B46] hover:text-white hover:shadow-[0_8px_20px_rgba(16,43,70,0.22)] transition-all duration-200 whitespace-nowrap shrink-0"
                      >
                        <MessageCircle className="w-3.5 h-3.5" />
                        <span>{t.featured.whatsappInquiry}</span>
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};
