import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import type { Language } from '../data/businessConfig';
import type { TranslationContent } from '../data/translations';
import { PROPERTY_CATEGORIES, type PropertyCategoryItem } from '../data/properties';
import { ArchitecturalVisual } from './ArchitecturalVisual';

interface PropertyCategoriesProps {
  lang: Language;
  t: TranslationContent;
  onSelectCategory: (category: PropertyCategoryItem) => void;
}

export const PropertyCategories: React.FC<PropertyCategoriesProps> = ({
  lang,
  t,
  onSelectCategory,
}) => {
  return (
    <section className="py-14 sm:py-20 lg:py-24 bg-[#F6F4EF]/78">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10 sm:mb-12">
          <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#7C5E2B] mb-2">
            {t.categories.eyebrow}
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#102B46] leading-tight">
            {t.categories.heading}
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#252525]/80 leading-relaxed">
            {t.categories.subheading}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {PROPERTY_CATEGORIES.map((category, index) => {
            const title = lang === 'gu' ? category.titleGu : category.titleEn;
            const subtitle = lang === 'gu' ? category.subtitleGu : category.subtitleEn;

            return (
              <button
                key={category.id}
                type="button"
                onClick={() => onSelectCategory(category)}
                className="group text-left bg-white hover:bg-[#FAF8F4] border border-[#102B46]/10 hover:border-[#C5A46D] hover:shadow-[0_14px_34px_rgba(16,43,70,0.14)] transition-all duration-200 overflow-hidden flex flex-col cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C5A46D]"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-[#102B46]/5">
                  <ArchitecturalVisual
                    src={category.image}
                    webpSrc={category.webpSrc}
                    avifSrc={category.avifSrc}
                    svgVariant={category.svgVariant}
                    alt={title}
                    title={title}
                    className="transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs text-[#252525]/60 mb-1.5">
                      <span className="tabular-nums font-semibold text-[#7C5E2B]">
                        0{index + 1}
                      </span>
                      <ArrowUpRight className="w-4 h-4 text-[#102B46]/50 group-hover:text-[#7C5E2B] transition-colors duration-200" />
                    </div>
                    <h3 className="font-serif text-xl font-semibold text-[#102B46] group-hover:text-[#193d61] transition-colors duration-200">
                      {title}
                    </h3>
                    <p className="mt-1 text-xs sm:text-sm text-[#252525]/75">{subtitle}</p>
                  </div>

                  <p className="mt-4 pt-3 border-t border-[#102B46]/8 text-xs font-semibold text-[#102B46] group-hover:text-[#C5A46D] transition-colors duration-200">
                    {t.categories.exploreLabel}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
