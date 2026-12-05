import React, { useEffect, useState } from 'react';
import { X, MapPin, Maximize2, BedDouble, MessageCircle, Phone, CheckCircle2 } from 'lucide-react';
import {
  BUSINESS_CONFIG,
  buildWhatsAppUrl,
  getIntentWhatsAppMessage,
  type Language,
} from '../data/businessConfig';
import type { TranslationContent } from '../data/translations';
import type { DemoPropertyItem } from '../data/properties';
import { ArchitecturalVisual } from './ArchitecturalVisual';

interface PropertyDetailsModalProps {
  property: DemoPropertyItem | null;
  lang: Language;
  t: TranslationContent;
  onClose: () => void;
}

export const PropertyDetailsModal: React.FC<PropertyDetailsModalProps> = ({
  property,
  lang,
  t,
  onClose,
}) => {
  useEffect(() => {
    if (!property) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [property, onClose]);

  if (!property) return null;

  const title = lang === 'gu' ? property.titleGu : property.titleEn;
  const categoryLabel =
    lang === 'gu' ? property.categoryLabelGu : property.categoryLabelEn;
  const location = lang === 'gu' ? property.locationGu : property.locationEn;
  const size = lang === 'gu' ? property.sizeGu : property.sizeEn;
  const bedsBaths = lang === 'gu' ? property.bedsBathsGu : property.bedsBathsEn;
  const priceLabel =
    lang === 'gu' ? property.pricePlaceholderGu : property.pricePlaceholderEn;
  const summary = lang === 'gu' ? property.summaryGu : property.summaryEn;
  const highlights = lang === 'gu' ? property.highlightsGu : property.highlightsEn;

  const waHref = buildWhatsAppUrl(
    getIntentWhatsAppMessage(property.intent, property.titleEn)
  );

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="property-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#102B46]/85"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-white border border-[#102B46]/20 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label={t.modal.close}
          className="absolute top-3 right-3 z-10 w-10 h-10 bg-white/95 text-[#102B46] hover:bg-[#C5A46D] hover:text-[#102B46] hover:shadow-[0_8px_20px_rgba(16,43,70,0.24)] flex items-center justify-center transition-all duration-200 cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="aspect-[16/9] w-full bg-[#102B46]/10 overflow-hidden">
          <ArchitecturalVisual
            src={property.image}
            webpSrc={property.webpSrc}
            avifSrc={property.avifSrc}
            svgVariant={property.svgVariant}
            alt={title}
            title={title}
            eager
          />
        </div>

        <div className="p-6 sm:p-8">
          <p className="text-xs font-semibold tracking-wider uppercase text-[#8A6D3B] mb-2">
            {t.modal.illustrativeBadge} <span aria-hidden="true">·</span> {categoryLabel}
          </p>

          <h3
            id="property-modal-title"
            className="font-serif text-2xl sm:text-3xl font-semibold text-[#102B46]"
          >
            {title}
          </h3>

          <div className="mt-3 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-[#252525]/85 tabular-nums">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-[#C5A46D]" />
              <span>{location}</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Maximize2 className="w-4 h-4 text-[#102B46]/70" />
              <span>{size}</span>
            </span>
            {bedsBaths && (
              <span className="inline-flex items-center gap-1.5">
                <BedDouble className="w-4 h-4 text-[#102B46]/70" />
                <span>{bedsBaths}</span>
              </span>
            )}
          </div>

          <p className="mt-4 text-base font-semibold text-[#102B46]">{priceLabel}</p>

          <div className="mt-6 pt-6 border-t border-[#102B46]/10">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-[#102B46]/70 mb-2">
              {t.modal.overview}
            </h4>
            <p className="text-sm sm:text-base text-[#252525]/85 leading-relaxed">{summary}</p>
          </div>

          <div className="mt-6">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-[#102B46]/70 mb-3">
              {t.modal.specifications}
            </h4>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2 text-sm text-[#252525]/85"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#C5A46D] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-6 p-4 bg-[#F6F4EF] border border-[#C5A46D]/40 text-xs text-[#252525]/80 leading-relaxed">
            {t.modal.disclaimer}
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold bg-[#C5A46D] text-[#102B46] hover:bg-[#102B46] hover:text-white hover:shadow-[0_10px_24px_rgba(16,43,70,0.26)] transition-all duration-200 whitespace-nowrap shrink-0"
            >
              <MessageCircle className="w-4 h-4" />
              <span>{t.modal.inquireWhatsapp}</span>
            </a>

            <a
              href={BUSINESS_CONFIG.primaryPhoneHref}
              className="group inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold bg-[#102B46] text-white hover:bg-[#C5A46D] hover:text-[#102B46] hover:shadow-[0_10px_24px_rgba(197,164,109,0.38)] transition-all duration-200 whitespace-nowrap shrink-0"
            >
              <Phone className="w-4 h-4 text-[#C5A46D] group-hover:text-[#102B46] transition-colors duration-200" />
              <span>{t.modal.callOffice}</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

interface SellPropertyModalProps {
  open: boolean;
  lang: Language;
  onClose: () => void;
}

export const SellPropertyModal: React.FC<SellPropertyModalProps> = ({
  open,
  lang,
  onClose,
}) => {
  const [ownerName, setOwnerName] = useState('');
  const [phone, setPhone] = useState('');
  const [propertyCategory, setPropertyCategory] = useState('Flat / Apartment');
  const [locality, setLocality] = useState('');
  const [expectedPrice, setExpectedPrice] = useState('');
  const [error, setError] = useState('');
  const [preparedUrl, setPreparedUrl] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const digits = phone.replace(/\D/g, '');
    if (!ownerName.trim()) {
      setError(
        lang === 'gu' ? 'કૃપા કરીને તમારું નામ લખો.' : 'Please enter your name.'
      );
      return;
    }
    if (digits.length < 10) {
      setError(
        lang === 'gu'
          ? 'કૃપા કરીને માન્ય ૧૦ અંકનો મોબાઇલ નંબર દાખલ કરો.'
          : 'Please enter a valid 10-digit contact number.'
      );
      return;
    }
    setError('');
    const msg = `Hello RAJ REAL ESTATE, I want to sell my property in Gandhinagar.\nName: ${ownerName.trim()}\nContact: ${phone.trim()}\nProperty Type: ${propertyCategory}\nLocation: ${locality.trim() || 'Gandhinagar'}\nExpected Value: ${expectedPrice.trim() || 'To be discussed'}`;
    const url = buildWhatsAppUrl(msg);
    setPreparedUrl(url);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="sell-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#102B46]/85"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-lg bg-white border border-[#102B46]/20 shadow-2xl p-6 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute top-4 right-4 w-9 h-9 text-[#102B46] hover:bg-[#C5A46D] hover:text-[#102B46] hover:shadow-[0_6px_16px_rgba(16,43,70,0.2)] flex items-center justify-center transition-all duration-200 cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <p className="text-xs font-semibold tracking-wider uppercase text-[#C5A46D] mb-1">
          {BUSINESS_CONFIG.brandName}
        </p>
        <h3 id="sell-modal-title" className="font-serif text-2xl sm:text-3xl font-semibold text-[#102B46]">
          {lang === 'gu' ? 'તમારી પ્રોપર્ટી વેચવા માટે વિગતો આપો' : 'Sell Your Property With Us'}
        </h3>
        <p className="mt-2 text-sm text-[#252525]/80">
          {lang === 'gu'
            ? 'ફ્લેટ, બંગલો, દુકાન, ઓફિસ અથવા જમીન-પ્લોટ વેચવા માટે સીધી WhatsApp પૂછપરછ મોકલો.'
            : 'Share details of your residential, commercial, or land property to connect directly with our desk on WhatsApp.'}
        </p>

        {preparedUrl ? (
          <div className="mt-6 p-5 bg-[#F6F4EF] border border-[#C5A46D]/50 space-y-4">
            <p className="text-sm font-semibold text-[#102B46]">
              {lang === 'gu'
                ? 'તમારો વેચાણ સંદેશ WhatsApp માટે તૈયાર છે.'
                : 'Your property sale inquiry is ready on WhatsApp.'}
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href={preparedUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold bg-[#C5A46D] text-[#102B46] hover:bg-[#102B46] hover:text-white hover:shadow-[0_8px_22px_rgba(16,43,70,0.24)] transition-all duration-200"
              >
                <MessageCircle className="w-4 h-4" />
                <span>{lang === 'gu' ? 'WhatsApp ખોલો' : 'Open WhatsApp Chat'}</span>
              </a>
              <button
                type="button"
                onClick={() => setPreparedUrl(null)}
                className="px-4 py-2.5 text-xs font-semibold border border-[#102B46]/25 text-[#102B46] hover:bg-[#102B46] hover:text-white hover:border-[#102B46] hover:shadow-[0_6px_16px_rgba(16,43,70,0.2)] transition-all duration-200 cursor-pointer"
              >
                {lang === 'gu' ? 'ફરી લખો' : 'Edit Details'}
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <label htmlFor="sell-name" className="block text-xs font-semibold text-[#102B46] mb-1">
                {lang === 'gu' ? 'તમારું નામ *' : 'Full Name *'}
              </label>
              <input
                id="sell-name"
                type="text"
                value={ownerName}
                onChange={(e) => setOwnerName(e.target.value)}
                placeholder={lang === 'gu' ? 'તમારું નામ' : 'Your full name'}
                className="w-full h-11 px-3 bg-[#F6F4EF] border border-[#102B46]/15 text-sm text-[#252525] focus:outline-none focus:border-[#C5A46D]"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="sell-phone" className="block text-xs font-semibold text-[#102B46] mb-1">
                  {lang === 'gu' ? 'મોબાઇલ નંબર *' : 'Contact Number *'}
                </label>
                <input
                  id="sell-phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="93284 01717"
                  className="w-full h-11 px-3 bg-[#F6F4EF] border border-[#102B46]/15 text-sm text-[#252525] focus:outline-none focus:border-[#C5A46D]"
                />
              </div>

              <div>
                <label htmlFor="sell-type" className="block text-xs font-semibold text-[#102B46] mb-1">
                  {lang === 'gu' ? 'પ્રોપર્ટી પ્રકાર' : 'Property Type'}
                </label>
                <select
                  id="sell-type"
                  value={propertyCategory}
                  onChange={(e) => setPropertyCategory(e.target.value)}
                  className="w-full h-11 px-3 bg-[#F6F4EF] border border-[#102B46]/15 text-sm text-[#252525] focus:outline-none focus:border-[#C5A46D]"
                >
                  <option value="Flat / Apartment">Flat / Luxury Apartment</option>
                  <option value="Bungalow / House">Bungalow / Independent House</option>
                  <option value="Residential Plot">Residential Plot</option>
                  <option value="Commercial Shop / Showroom">Commercial Shop / Showroom</option>
                  <option value="Commercial Office">Commercial Office</option>
                  <option value="Agricultural / Investment Land">Agricultural / Investment Land</option>
                  <option value="Commercial Land">Commercial Land</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="sell-locality" className="block text-xs font-semibold text-[#102B46] mb-1">
                  {lang === 'gu' ? 'વિસ્તાર / લોકેશન' : 'Location / Sector'}
                </label>
                <input
                  id="sell-locality"
                  type="text"
                  value={locality}
                  onChange={(e) => setLocality(e.target.value)}
                  placeholder={lang === 'gu' ? 'દા.ત. સરગાસણ, ગાંધીનગર' : 'e.g., Sargasan, Gandhinagar'}
                  className="w-full h-11 px-3 bg-[#F6F4EF] border border-[#102B46]/15 text-sm text-[#252525] focus:outline-none focus:border-[#C5A46D]"
                />
              </div>

              <div>
                <label htmlFor="sell-price" className="block text-xs font-semibold text-[#102B46] mb-1">
                  {lang === 'gu' ? 'અપેક્ષિત કિંમત' : 'Expected Price (Optional)'}
                </label>
                <input
                  id="sell-price"
                  type="text"
                  value={expectedPrice}
                  onChange={(e) => setExpectedPrice(e.target.value)}
                  placeholder={lang === 'gu' ? 'અંદાજિત કિંમત' : 'Indicative value'}
                  className="w-full h-11 px-3 bg-[#F6F4EF] border border-[#102B46]/15 text-sm text-[#252525] focus:outline-none focus:border-[#C5A46D]"
                />
              </div>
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
              <span>
                {lang === 'gu'
                  ? 'WhatsApp પર વેચાણ વિગતો મોકલો'
                  : 'Send Property Details on WhatsApp'}
              </span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
