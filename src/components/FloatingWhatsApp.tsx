import React from 'react';
import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl, type Language } from '../data/businessConfig';

interface FloatingWhatsAppProps {
  lang: Language;
}

export const FloatingWhatsApp: React.FC<FloatingWhatsAppProps> = ({ lang }) => {
  return (
    <a
      href={buildWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp with RAJ REAL ESTATE"
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-30 inline-flex items-center gap-2.5 h-12 px-4 sm:px-5 bg-[#102B46] text-white border border-[#C5A46D] shadow-[0_10px_30px_rgba(16,43,70,0.3)] hover:bg-[#193d61] transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A46D]"
    >
      <MessageCircle className="w-5 h-5 text-[#C5A46D] shrink-0" />
      <span className="hidden sm:inline text-xs font-semibold tracking-wide whitespace-nowrap shrink-0">
        {lang === 'gu' ? 'WhatsApp સંપર્ક' : 'WhatsApp Inquiry'}
      </span>
    </a>
  );
};
