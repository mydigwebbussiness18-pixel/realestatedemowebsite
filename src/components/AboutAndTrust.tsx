import React from 'react';
import { Star, ExternalLink } from 'lucide-react';
import { BUSINESS_CONFIG, SITE_CUSTOMIZATION } from '../data/businessConfig';
import type { TranslationContent } from '../data/translations';

interface AboutAndTrustProps {
  t: TranslationContent;
}

export const AboutAndTrust: React.FC<AboutAndTrustProps> = ({ t }) => {
  return (
    <>
      {/* Why Choose RAJ REAL ESTATE */}
      {SITE_CUSTOMIZATION.sections.whyChoose && (
      <section className="py-14 sm:py-20 lg:py-24 bg-[#F6F4EF]/78">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10 sm:mb-12">
            <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#7C5E2B] mb-2">
              {t.whyChoose.eyebrow}
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#102B46] leading-tight">
              {t.whyChoose.heading}
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#252525]/80 leading-relaxed">
              {t.whyChoose.subheading}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-[#102B46]/12 border border-[#102B46]/12">
            {t.whyChoose.pillars.map((pillar) => (
              <div key={pillar.number} className="bg-white p-7 sm:p-8 flex flex-col justify-between">
                <div>
                  <span className="font-serif text-2xl font-semibold text-[#7C5E2B] tabular-nums">
                    {pillar.number}.
                  </span>
                  <h3 className="mt-3 font-serif text-xl sm:text-2xl font-semibold text-[#102B46]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-[#252525]/80 leading-relaxed">
                    {pillar.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      )}

      {/* About Us & Complete Services */}
      {(SITE_CUSTOMIZATION.sections.aboutUs || SITE_CUSTOMIZATION.sections.googleReviews) && (
      <section id="about" className="py-14 sm:py-20 lg:py-24 bg-white/82 border-t border-[#102B46]/8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {SITE_CUSTOMIZATION.sections.aboutUs && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-6 min-w-0">
              <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#7C5E2B] mb-2">
                {t.about.eyebrow}
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#102B46]">
                {t.about.heading}
              </h2>
              <p className="mt-2 text-lg sm:text-xl font-medium text-[#7C5E2B]">
                {t.about.tagline}
              </p>

              <div className="mt-6 space-y-4 text-sm sm:text-base text-[#252525]/85 leading-relaxed">
                {t.about.paragraphs.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6 bg-[#F6F4EF] border border-[#102B46]/12 p-6 sm:p-8">
              <h3 className="font-serif text-2xl font-semibold text-[#102B46] pb-4 border-b border-[#102B46]/12">
                {t.about.servicesTitle}
              </h3>

              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-[#8A6D3B] mb-2.5">
                    {t.about.residentialLabel}
                  </h4>
                  <ul className="space-y-1.5 text-sm text-[#252525]/85">
                    {t.about.residentialList.map((item) => (
                      <li key={item} className="flex items-center gap-2">
                        <span aria-hidden="true" className="text-[#C5A46D]">·</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-[#8A6D3B] mb-2.5">
                    {t.about.commercialLabel}
                  </h4>
                  <ul className="space-y-1.5 text-sm text-[#252525]/85">
                    {t.about.commercialList.map((item) => (
                      <li key={item} className="flex items-center gap-2">
                        <span aria-hidden="true" className="text-[#C5A46D]">·</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-[#8A6D3B] mb-2.5">
                    {t.about.landLabel}
                  </h4>
                  <ul className="space-y-1.5 text-sm text-[#252525]/85">
                    {t.about.landList.map((item) => (
                      <li key={item} className="flex items-center gap-2">
                        <span aria-hidden="true" className="text-[#C5A46D]">·</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-[#8A6D3B] mb-2.5">
                    {t.about.transactionsLabel}
                  </h4>
                  <ul className="space-y-1.5 text-sm text-[#252525]/85">
                    {t.about.transactionsList.map((item) => (
                      <li key={item} className="flex items-center gap-2">
                        <span aria-hidden="true" className="text-[#C5A46D]">·</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
          )}

          {/* Google Business Profile Proof Block (Strictly supplied 4.9/5 & 18 Reviews, no invented quotes) */}
          {SITE_CUSTOMIZATION.sections.googleReviews && (
          <div className="mt-12 sm:mt-14 bg-[#102B46] text-white p-6 sm:p-10 lg:p-12 border border-[#102B46]">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-5">
                <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#C5A46D] mb-2">
                  {t.reviews.eyebrow}
                </p>
                <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-white">
                  {t.reviews.heading}
                </h3>
                <p className="mt-2 text-xs text-white/70">{t.reviews.sourceNote}</p>
                <p className="mt-4 text-sm text-white/85 leading-relaxed">
                  {t.reviews.summaryText}
                </p>
              </div>

              <div className="lg:col-span-4 grid grid-cols-2 gap-6 py-4 lg:py-0 border-y lg:border-y-0 lg:border-x border-white/15 lg:px-8">
                <div>
                  <p className="text-xs text-white/70 mb-1">{t.reviews.ratingLabel}</p>
                  <div className="flex items-baseline gap-1.5">
                    <span className="font-serif text-4xl font-semibold text-[#C5A46D] tabular-nums">
                      {BUSINESS_CONFIG.googleBusinessProfile.rating}
                    </span>
                    <span className="text-sm text-white/70 tabular-nums">/ 5</span>
                  </div>
                  <div className="mt-2 flex items-center gap-1" aria-label="4.9 out of 5 stars">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        className="w-3.5 h-3.5 text-[#C5A46D] fill-[#C5A46D]"
                      />
                    ))}
                  </div>
                </div>

                <div>
                  <p className="text-xs text-white/70 mb-1">{t.reviews.reviewsCountLabel}</p>
                  <p className="font-serif text-4xl font-semibold text-white tabular-nums">
                    {BUSINESS_CONFIG.googleBusinessProfile.reviewCount}
                  </p>
                  <p className="mt-2 text-xs text-white/70">
                    {BUSINESS_CONFIG.googleBusinessProfile.category}
                  </p>
                </div>
              </div>

              <div className="lg:col-span-3 flex lg:justify-end">
                <a
                  href={BUSINESS_CONFIG.googleBusinessProfile.profileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 text-xs sm:text-sm font-semibold bg-[#C5A46D] text-[#102B46] hover:bg-[#E8D2A6] hover:text-[#0B1E33] hover:shadow-[0_10px_28px_rgba(229,207,166,0.45)] transition-all duration-200 whitespace-nowrap shrink-0"
                >
                  <span>{t.reviews.ctaProfile}</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
          )}
        </div>
      </section>
      )}
    </>
  );
};
