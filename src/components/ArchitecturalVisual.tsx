import React, { useState } from 'react';
import { Building2 } from 'lucide-react';

interface ArchitecturalVisualProps {
  src?: string;
  webpSrc?: string;
  avifSrc?: string;
  svgVariant?: 'shop' | 'commercial-land';
  alt: string;
  title: string;
  className?: string;
  eager?: boolean;
}

export const ArchitecturalVisual: React.FC<ArchitecturalVisualProps> = ({
  src,
  webpSrc,
  avifSrc,
  svgVariant,
  alt,
  title,
  className = '',
  eager = false,
}) => {
  const [imgError, setImgError] = useState(false);

  if (svgVariant === 'shop') {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`relative w-full h-full overflow-hidden bg-gradient-to-br from-[#102B46] via-[#16395C] to-[#0D2136] flex items-center justify-center ${className}`}
      >
        <svg
          viewBox="0 0 640 480"
          className="w-full h-full object-cover"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="shopGlass" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#C5A46D" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.06" />
            </linearGradient>
            <linearGradient id="shopFloor" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1B4268" />
              <stop offset="100%" stopColor="#0C1E30" />
            </linearGradient>
          </defs>
          <rect width="640" height="480" fill="url(#shopFloor)" />
          {/* Architectural grid */}
          <g stroke="#C5A46D" strokeOpacity="0.12" strokeWidth="1">
            <line x1="80" y1="0" x2="80" y2="480" />
            <line x1="160" y1="0" x2="160" y2="480" />
            <line x1="240" y1="0" x2="240" y2="480" />
            <line x1="320" y1="0" x2="320" y2="480" />
            <line x1="400" y1="0" x2="400" y2="480" />
            <line x1="480" y1="0" x2="480" y2="480" />
            <line x1="560" y1="0" x2="560" y2="480" />
            <line x1="0" y1="120" x2="640" y2="120" />
            <line x1="0" y1="240" x2="640" y2="240" />
            <line x1="0" y1="360" x2="640" y2="360" />
          </g>
          {/* Contemporary commercial storefront pavilion */}
          <rect x="76" y="108" width="488" height="276" fill="#0F263D" stroke="#C5A46D" strokeWidth="1.5" />
          <rect x="76" y="108" width="488" height="48" fill="#183A5C" stroke="#C5A46D" strokeOpacity="0.6" />
          <rect x="96" y="176" width="144" height="196" fill="url(#shopGlass)" stroke="#C5A46D" strokeOpacity="0.7" />
          <rect x="256" y="176" width="128" height="196" fill="url(#shopGlass)" stroke="#C5A46D" strokeOpacity="0.9" />
          <rect x="400" y="176" width="144" height="196" fill="url(#shopGlass)" stroke="#C5A46D" strokeOpacity="0.7" />
          {/* Warm interior glow */}
          <rect x="112" y="196" width="112" height="140" fill="#C5A46D" fillOpacity="0.14" />
          <rect x="274" y="196" width="92" height="160" fill="#C5A46D" fillOpacity="0.2" />
          <rect x="416" y="196" width="112" height="140" fill="#C5A46D" fillOpacity="0.14" />
          {/* Architectural canopy & plaza steps */}
          <line x1="52" y1="384" x2="588" y2="384" stroke="#C5A46D" strokeWidth="2" />
          <line x1="36" y1="402" x2="604" y2="402" stroke="#C5A46D" strokeOpacity="0.45" strokeWidth="1" />
          <text
            x="320"
            y="137"
            textAnchor="middle"
            fill="#F6F4EF"
            fontSize="13"
            letterSpacing="4"
            fontFamily="Georgia, serif"
          >
            COMMERCIAL SHOWROOM FRONTAGE
          </text>
        </svg>
      </div>
    );
  }

  if (svgVariant === 'commercial-land') {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`relative w-full h-full overflow-hidden bg-[#EFECE4] flex items-center justify-center ${className}`}
      >
        <svg viewBox="0 0 640 480" className="w-full h-full object-cover" aria-hidden="true">
          <rect width="640" height="480" fill="#EAE5D9" />
          {/* Topographic contour lines */}
          <g fill="none" stroke="#C5A46D" strokeOpacity="0.35" strokeWidth="1">
            <path d="M0 90 Q 180 40 360 110 T 640 85" />
            <path d="M0 150 Q 210 110 380 175 T 640 155" />
            <path d="M0 330 Q 190 360 400 300 T 640 340" />
            <path d="M0 395 Q 220 420 430 370 T 640 405" />
          </g>
          {/* Arterial road corridor */}
          <polygon points="0,375 640,295 640,340 0,420" fill="#102B46" />
          <line x1="0" y1="398" x2="640" y2="318" stroke="#C5A46D" strokeWidth="1.5" strokeDasharray="10 10" />
          {/* Demarcated commercial corner parcel */}
          <polygon
            points="120,115 510,95 545,282 105,332"
            fill="#102B46"
            fillOpacity="0.08"
            stroke="#102B46"
            strokeWidth="2"
          />
          <polygon
            points="142,135 490,118 520,264 128,308"
            fill="#C5A46D"
            fillOpacity="0.22"
            stroke="#C5A46D"
            strokeWidth="1.5"
          />
          {/* Corner markers */}
          <circle cx="120" cy="115" r="5" fill="#102B46" />
          <circle cx="510" cy="95" r="5" fill="#102B46" />
          <circle cx="545" cy="282" r="5" fill="#102B46" />
          <circle cx="105" cy="332" r="5" fill="#102B46" />
          <text
            x="322"
            y="210"
            textAnchor="middle"
            fill="#102B46"
            fontSize="14"
            fontWeight="600"
            letterSpacing="3"
            fontFamily="Georgia, serif"
          >
            COMMERCIAL PARCEL PLAN
          </text>
          <text
            x="322"
            y="234"
            textAnchor="middle"
            fill="#252525"
            fontSize="11"
            letterSpacing="2"
            fontFamily="sans-serif"
          >
            MAIN CORRIDOR FRONTAGE · ILLUSTRATIVE
          </text>
        </svg>
      </div>
    );
  }

  if (!src || imgError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`w-full h-full bg-gradient-to-br from-[#102B46] to-[#1A3F63] flex flex-col items-center justify-center p-6 text-center ${className}`}
      >
        <Building2 className="w-8 h-8 text-[#C5A46D] mb-2" strokeWidth={1.5} />
        <p className="font-serif text-base text-white">{title}</p>
      </div>
    );
  }

  return (
    <picture className="block w-full h-full">
      {avifSrc && <source srcSet={avifSrc} type="image/avif" />}
      {webpSrc && <source srcSet={webpSrc} type="image/webp" />}
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        loading={eager ? 'eager' : 'lazy'}
        decoding={eager ? 'sync' : 'async'}
        fetchPriority={eager ? 'high' : 'auto'}
        onError={() => setImgError(true)}
        className={`w-full h-full object-cover ${className}`}
      />
    </picture>
  );
};
