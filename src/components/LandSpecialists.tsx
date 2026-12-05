import React, { useState } from 'react';
import { ArrowDownRight, MessageCircle, CheckCircle2 } from 'lucide-react';
import { BUSINESS_CONFIG, buildWhatsAppUrl, type Language } from '../data/businessConfig';
import type { TranslationContent } from '../data/translations';
import { ArchitecturalVisual } from './ArchitecturalVisual';

interface LandSpecialistsProps {
  lang: Language;
  t: TranslationContent;
}

export const LandSpecialists: React.FC<LandSpecialistsProps> = ({ lang, t }) => {
  const [landType, setLandType] = useState('Residential Plot');
  const [location, setLocation] = useState('');
  const [area, setArea] = useState('');
  const [budget, setBudget] = useState('₹50 Lakhs – ₹1.5 Cr');
  const [transaction, setTransaction] = useState<'Buy' | 'Sell'>('Buy');
  const [phone, setPhone] = useState('');
  const [error, setError] = useState('');
  const [preparedWhatsappUrl, setPreparedWhatsappUrl] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const digits = phone.replace(/\D/g, '');
    if (digits.length < 10) {
      setError(
        lang === 'gu'
          ? 'કૃપા કરીને માન્ય ૧૦ અંકનો સંપર્ક નંબર દાખલ કરો.'
          : 'Please enter a valid 10-digit contact number.'
      );
      return;
    }
    setError('');
    const message = [
      `Hello RAJ REAL ESTATE, I would like to inquire about Land / Plot services.`,
      `Action: ${transaction} Land / Plot`,
      `Land Type: ${landType}`,
      `Preferred Location: ${location.trim() || 'Gandhinagar Region'}`,
      `Approximate Area: ${area.trim() || 'To be discussed'}`,
      `Budget / Value: ${budget}`,
      `Contact Number: ${phone.trim()}`,
    ].join('\n');

    const url = buildWhatsAppUrl(message);
    setPreparedWhatsappUrl(url);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const scrollToForm = () => {
    const el = document.getElementById('land-inquiry-form');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  return (
    <section id="land-plots" className="py-14 sm:py-20 lg:py-24 bg-[#102B46]/82 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Asymmetric Split: Editorial Thesis + Dual Aerial Visuals */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-between min-w-0">
            <div>
              <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#C5A46D] mb-2">
                {t.landSection.eyebrow}
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-[42px] font-semibold leading-tight text-white">
                {t.landSection.heading}
              </h2>
              <p className="mt-3 text-lg sm:text-xl font-medium text-[#E5CFA6]">
                {t.landSection.gujaratiHeading}
              </p>
              <p className="mt-5 text-sm sm:text-base text-white/85 leading-relaxed">
                {t.landSection.description}
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-white/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <p className="text-xs text-white/70 max-w-md leading-relaxed">
                {t.landSection.illustrativeNote}
              </p>
              <button
                type="button"
                onClick={scrollToForm}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-xs sm:text-sm font-semibold bg-[#C5A46D] text-[#102B46] hover:bg-[#E8D2A6] hover:text-[#0B1E33] hover:shadow-[0_10px_28px_rgba(229,207,166,0.45)] transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>{t.landSection.ctaEnquire}</span>
                <ArrowDownRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="aspect-[4/3] sm:aspect-auto sm:h-full min-h-[240px] overflow-hidden border border-white/15 bg-white/5">
              <ArchitecturalVisual
                src={BUSINESS_CONFIG.images.aerialLandPlots}
                alt="Aerial view of demarcated residential development plots (Illustrative)"
                title="Residential Plots"
                className="animate-float-land-a"
              />
            </div>
            <div className="aspect-[4/3] sm:aspect-auto sm:h-full min-h-[240px] overflow-hidden border border-white/15 bg-white/5">
              <ArchitecturalVisual
                src={BUSINESS_CONFIG.images.agriculturalLand}
                alt="Aerial landscape view of open agricultural and investment land parcel (Illustrative)"
                title="Agricultural & Investment Land"
                className="animate-float-land-b"
              />
            </div>
          </div>
        </div>

        {/* Lower Split: 6 Land Services + Dedicated Land Inquiry Form */}
        <div className="mt-14 pt-12 border-t border-white/15 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {t.landSection.services.map((srv, idx) => (
              <div
                key={srv.title}
                className="p-5 bg-white/[0.04] border border-white/10 hover:border-[#C5A46D]/60 transition-colors duration-200"
              >
                <p className="text-xs font-semibold text-[#C5A46D] tabular-nums mb-2">
                  0{idx + 1}
                </p>
                <h3 className="font-serif text-xl font-semibold text-white">{srv.title}</h3>
                <p className="mt-2 text-xs sm:text-sm text-white/75 leading-relaxed">
                  {srv.desc}
                </p>
              </div>
            ))}
          </div>

          <div
            id="land-inquiry-form"
            className="lg:col-span-5 bg-white text-[#252525] p-6 sm:p-8 border border-[#C5A46D]/40"
          >
            <h3 className="font-serif text-2xl font-semibold text-[#102B46]">
              {t.landSection.form.title}
            </h3>
            <p className="mt-1.5 text-xs sm:text-sm text-[#252525]/75 leading-relaxed">
              {t.landSection.form.subtitle}
            </p>

            {preparedWhatsappUrl ? (
              <div className="mt-6 p-5 bg-[#F6F4EF] border border-[#C5A46D]/50 space-y-4">
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-5 h-5 text-[#102B46] shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-sm font-semibold text-[#102B46]">
                      {t.landSection.form.successTitle}
                    </h4>
                    <p className="mt-1 text-xs text-[#252525]/80 leading-relaxed">
                      {t.landSection.form.successDesc}
                    </p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2.5">
                  <a
                    href={preparedWhatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold bg-[#C5A46D] text-[#102B46] hover:bg-[#102B46] hover:text-white hover:shadow-[0_8px_22px_rgba(16,43,70,0.24)] transition-all duration-200"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>{t.landSection.form.openWhatsappAgain}</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setPreparedWhatsappUrl(null)}
                    className="px-4 py-2.5 text-xs font-semibold border border-[#102B46]/25 text-[#102B46] hover:bg-[#102B46] hover:text-white hover:border-[#102B46] hover:shadow-[0_6px_16px_rgba(16,43,70,0.2)] transition-all duration-200 cursor-pointer"
                  >
                    {t.landSection.form.newInquiry}
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="land-type"
                      className="block text-xs font-semibold text-[#102B46] mb-1"
                    >
                      {t.landSection.form.landTypeLabel}
                    </label>
                    <select
                      id="land-type"
                      value={landType}
                      onChange={(e) => setLandType(e.target.value)}
                      className="w-full h-11 px-3 bg-[#F6F4EF] border border-[#102B46]/15 text-sm text-[#252525] focus:outline-none focus:border-[#C5A46D]"
                    >
                      <option value="Residential Land">Residential Land</option>
                      <option value="Residential Plot">Open Residential Plot</option>
                      <option value="Commercial Land">Commercial Land</option>
                      <option value="Agricultural Land">Agricultural Land</option>
                      <option value="Investment Land">Investment Land</option>
                      <option value="Large Land Parcel">Large Land Parcel</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="land-transaction"
                      className="block text-xs font-semibold text-[#102B46] mb-1"
                    >
                      {t.landSection.form.transactionLabel}
                    </label>
                    <select
                      id="land-transaction"
                      value={transaction}
                      onChange={(e) => setTransaction(e.target.value as 'Buy' | 'Sell')}
                      className="w-full h-11 px-3 bg-[#F6F4EF] border border-[#102B46]/15 text-sm text-[#252525] focus:outline-none focus:border-[#C5A46D]"
                    >
                      <option value="Buy">{t.landSection.form.buyOption}</option>
                      <option value="Sell">{t.landSection.form.sellOption}</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="land-location"
                    className="block text-xs font-semibold text-[#102B46] mb-1"
                  >
                    {t.landSection.form.locationLabel}
                  </label>
                  <input
                    id="land-location"
                    type="text"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder={t.landSection.form.locationPlaceholder}
                    className="w-full h-11 px-3 bg-[#F6F4EF] border border-[#102B46]/15 text-sm text-[#252525] focus:outline-none focus:border-[#C5A46D]"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="land-area"
                      className="block text-xs font-semibold text-[#102B46] mb-1"
                    >
                      {t.landSection.form.areaLabel}
                    </label>
                    <input
                      id="land-area"
                      type="text"
                      value={area}
                      onChange={(e) => setArea(e.target.value)}
                      placeholder={t.landSection.form.areaPlaceholder}
                      className="w-full h-11 px-3 bg-[#F6F4EF] border border-[#102B46]/15 text-sm text-[#252525] focus:outline-none focus:border-[#C5A46D]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="land-budget"
                      className="block text-xs font-semibold text-[#102B46] mb-1"
                    >
                      {t.landSection.form.budgetLabel}
                    </label>
                    <select
                      id="land-budget"
                      value={budget}
                      onChange={(e) => setBudget(e.target.value)}
                      className="w-full h-11 px-3 bg-[#F6F4EF] border border-[#102B46]/15 text-sm text-[#252525] focus:outline-none focus:border-[#C5A46D]"
                    >
                      <option value="Under ₹50 Lakhs">Under ₹50 Lakhs</option>
                      <option value="₹50 Lakhs – ₹1.5 Cr">₹50 Lakhs – ₹1.5 Cr</option>
                      <option value="₹1.5 Cr – ₹5 Cr">₹1.5 Cr – ₹5 Cr</option>
                      <option value="₹5 Cr & Above">₹5 Cr &amp; Above</option>
                      <option value="To be discussed">To be discussed</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="land-phone"
                    className="block text-xs font-semibold text-[#102B46] mb-1"
                  >
                    {t.landSection.form.phoneLabel} *
                  </label>
                  <input
                    id="land-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder={t.landSection.form.phonePlaceholder}
                    className="w-full h-11 px-3 bg-[#F6F4EF] border border-[#102B46]/15 text-sm text-[#252525] focus:outline-none focus:border-[#C5A46D]"
                  />
                </div>

                {error && (
                  <p role="alert" className="text-xs font-medium text-red-700">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  className="group w-full h-12 inline-flex items-center justify-center gap-2 bg-[#102B46] hover:bg-[#C5A46D] text-white hover:text-[#102B46] hover:shadow-[0_10px_24px_rgba(197,164,109,0.38)] text-sm font-semibold transition-all duration-200 cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4 text-[#C5A46D] group-hover:text-[#102B46] transition-colors duration-200" />
                  <span>{t.landSection.form.submitBtn}</span>
                </button>

                <p className="text-[11px] text-[#252525]/65 leading-relaxed">
                  {t.landSection.form.whatsappHint}
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
