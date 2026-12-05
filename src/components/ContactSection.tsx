import React, { useState } from 'react';
import { Phone, MapPin, MessageCircle, ExternalLink, CheckCircle2 } from 'lucide-react';
import {
  BUSINESS_CONFIG,
  buildWhatsAppUrl,
  getIntentWhatsAppMessage,
  type InquiryIntent,
  type Language,
} from '../data/businessConfig';
import type { TranslationContent } from '../data/translations';

interface ContactSectionProps {
  lang: Language;
  t: TranslationContent;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ lang, t }) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [intent, setIntent] = useState<InquiryIntent>('general');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [preparedUrl, setPreparedUrl] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const digits = phone.replace(/\D/g, '');
    if (!name.trim()) {
      setError(
        lang === 'gu' ? 'કૃપા કરીને તમારું પૂરું નામ લખો.' : 'Please enter your full name.'
      );
      return;
    }
    if (digits.length < 10) {
      setError(
        lang === 'gu'
          ? 'કૃપા કરીને માન્ય ૧૦ અંકનો મોબાઇલ નંબર દાખલ કરો.'
          : 'Please enter a valid 10-digit phone number.'
      );
      return;
    }
    setError('');

    const baseLine = getIntentWhatsAppMessage(intent);
    const fullMsg = [
      baseLine,
      `Name: ${name.trim()}`,
      `Phone: ${phone.trim()}`,
      message.trim() ? `Details: ${message.trim()}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    const url = buildWhatsAppUrl(fullMsg);
    setPreparedUrl(url);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="contact" className="py-14 sm:py-20 lg:py-24 bg-[#F6F4EF]/78 border-t border-[#102B46]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10 sm:mb-12">
          <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#7C5E2B] mb-2">
            {t.contact.eyebrow}
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#102B46]">
            {t.contact.heading}
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#252525]/80 leading-relaxed">
            {t.contact.subheading}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left Column: Direct Office Contacts + Map */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-6 min-w-0">
            <div className="bg-white border border-[#102B46]/12 p-5 sm:p-8 space-y-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#7C5E2B] mb-1">
                  {t.contact.primaryPhoneLabel}
                </p>
                <a
                  href={BUSINESS_CONFIG.primaryPhoneHref}
                  className="inline-flex items-center gap-2.5 text-xl font-semibold text-[#102B46] hover:text-[#C5A46D] transition-colors duration-200 tabular-nums"
                >
                  <Phone className="w-5 h-5 text-[#C5A46D]" />
                  <span>+91 {BUSINESS_CONFIG.primaryPhoneDisplay}</span>
                </a>
              </div>

              <div className="pt-5 border-t border-[#102B46]/10">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#8A6D3B] mb-1">
                  {t.contact.secondaryPhoneLabel}
                </p>
                <a
                  href={BUSINESS_CONFIG.secondaryPhoneHref}
                  className="inline-flex items-center gap-2.5 text-lg font-semibold text-[#102B46] hover:text-[#C5A46D] transition-colors duration-200 tabular-nums"
                >
                  <Phone className="w-4 h-4 text-[#C5A46D]" />
                  <span>{BUSINESS_CONFIG.secondaryPhoneDisplay}</span>
                </a>
              </div>

              <div className="pt-5 border-t border-[#102B46]/10">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#8A6D3B] mb-1.5">
                  {t.contact.addressLabel}
                </p>
                <div className="flex items-start gap-2.5 text-sm text-[#252525]/85 leading-relaxed">
                  <MapPin className="w-4 h-4 text-[#C5A46D] shrink-0 mt-1" />
                  <span>{BUSINESS_CONFIG.address}</span>
                </div>
              </div>

              <div className="pt-5 border-t border-[#102B46]/10 flex flex-wrap gap-3">
                <a
                  href={BUSINESS_CONFIG.primaryPhoneHref}
                  className="group inline-flex items-center justify-center gap-2 px-5 py-3 text-xs font-semibold bg-[#102B46] text-white hover:bg-[#C5A46D] hover:text-[#102B46] hover:shadow-[0_10px_24px_rgba(197,164,109,0.38)] transition-all duration-200 whitespace-nowrap shrink-0"
                >
                  <Phone className="w-3.5 h-3.5 text-[#C5A46D] group-hover:text-[#102B46] transition-colors duration-200" />
                  <span>{t.contact.callNow}</span>
                </a>

                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 text-xs font-semibold bg-[#C5A46D] text-[#102B46] hover:bg-[#102B46] hover:text-white hover:shadow-[0_10px_24px_rgba(16,43,70,0.24)] transition-all duration-200 whitespace-nowrap shrink-0"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>{t.contact.whatsappUs}</span>
                </a>

                <a
                  href={BUSINESS_CONFIG.googleBusinessProfile.profileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-3 text-xs font-semibold border border-[#102B46]/25 text-[#102B46] hover:bg-[#102B46] hover:text-white hover:border-[#102B46] hover:shadow-[0_8px_22px_rgba(16,43,70,0.2)] transition-all duration-200 whitespace-nowrap shrink-0"
                >
                  <span>{t.contact.directionsBtn}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            <div className="bg-white border border-[#102B46]/12 overflow-hidden flex-1 min-h-[220px]">
              <iframe
                title="RAJ REAL ESTATE Sargasan Gandhinagar Location"
                src={BUSINESS_CONFIG.googleBusinessProfile.mapsEmbedQuery}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full min-h-[220px] border-0"
              />
            </div>
          </div>

          {/* Right Column: Validated Inquiry Form */}
          <div className="lg:col-span-7 bg-white border border-[#102B46]/12 p-5 sm:p-8 lg:p-10 flex flex-col justify-between min-w-0">
            <div>
              <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#102B46]">
                {t.contact.formTitle}
              </h3>
              <p className="mt-2 text-sm text-[#252525]/80 leading-relaxed">
                {t.contact.formSubtitle}
              </p>

              {preparedUrl ? (
                <div className="mt-8 p-6 bg-[#F6F4EF] border border-[#C5A46D]/50 space-y-4">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#102B46] shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-base font-semibold text-[#102B46]">
                        {t.contact.successTitle}
                      </h4>
                      <p className="mt-1 text-sm text-[#252525]/80 leading-relaxed">
                        {t.contact.successDesc}
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-3">
                    <a
                      href={preparedUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-3 text-xs font-semibold bg-[#C5A46D] text-[#102B46] hover:bg-[#102B46] hover:text-white hover:shadow-[0_10px_24px_rgba(16,43,70,0.24)] transition-all duration-200"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>{t.contact.whatsappUs}</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => setPreparedUrl(null)}
                      className="px-5 py-3 text-xs font-semibold border border-[#102B46]/25 text-[#102B46] hover:bg-[#102B46] hover:text-white hover:border-[#102B46] hover:shadow-[0_8px_20px_rgba(16,43,70,0.2)] transition-all duration-200 cursor-pointer"
                    >
                      {t.contact.sendAnother}
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-6 space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-semibold text-[#102B46] mb-1.5"
                      >
                        {t.contact.nameLabel} *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder={t.contact.namePlaceholder}
                        className="w-full h-11 px-3.5 bg-[#F6F4EF] border border-[#102B46]/15 text-sm text-[#252525] focus:outline-none focus:border-[#C5A46D]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-phone"
                        className="block text-xs font-semibold text-[#102B46] mb-1.5"
                      >
                        {t.contact.phoneLabel} *
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder={t.contact.phonePlaceholder}
                        className="w-full h-11 px-3.5 bg-[#F6F4EF] border border-[#102B46]/15 text-sm text-[#252525] focus:outline-none focus:border-[#C5A46D]"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-intent"
                      className="block text-xs font-semibold text-[#102B46] mb-1.5"
                    >
                      {t.contact.intentLabel}
                    </label>
                    <select
                      id="contact-intent"
                      value={intent}
                      onChange={(e) => setIntent(e.target.value as InquiryIntent)}
                      className="w-full h-11 px-3.5 bg-[#F6F4EF] border border-[#102B46]/15 text-sm text-[#252525] focus:outline-none focus:border-[#C5A46D]"
                    >
                      <option value="general">General Property Assistance</option>
                      <option value="flat">Flat / Luxury Apartment Inquiry</option>
                      <option value="bungalow">Bungalow / Independent House Inquiry</option>
                      <option value="shop">Commercial Shop / Showroom Inquiry</option>
                      <option value="office">Commercial Office Space Inquiry</option>
                      <option value="land">Land Inquiry (Residential / Commercial / Agricultural)</option>
                      <option value="plot">Plot Buying / Selling Inquiry</option>
                      <option value="sell">Sell Your Property</option>
                      <option value="rent">Rental / Lease Property Inquiry</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-semibold text-[#102B46] mb-1.5"
                    >
                      {t.contact.messageLabel}
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder={t.contact.messagePlaceholder}
                      className="w-full p-3.5 bg-[#F6F4EF] border border-[#102B46]/15 text-sm text-[#252525] focus:outline-none focus:border-[#C5A46D] resize-y"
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
                    <span>{t.contact.submitBtn}</span>
                  </button>
                </form>
              )}
            </div>

            <p className="mt-6 pt-4 border-t border-[#102B46]/10 text-xs text-[#252525]/65 leading-relaxed">
              {t.contact.honestNote}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
