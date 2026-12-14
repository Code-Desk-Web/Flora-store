import { useState } from 'react';
import { Product } from '../data/storeData';

interface ProductVisualProps {
  product: Product;
}

function StudioProductArtwork({ product }: ProductVisualProps) {
  const safeId = product.id.replace(/[^a-z0-9]/gi, '');

  if (product.artworkVariant === 'compact') {
    return (
      <div className="relative w-full h-full flex items-center justify-center bg-gradient-to-br from-[#FFF9FB] via-[#FCF2F6] to-[#F8E7EE] overflow-hidden select-none">
        <div
          className="absolute inset-x-10 bottom-5 h-7 rounded-full blur-xl opacity-35"
          style={{ backgroundColor: product.shadeColor }}
          aria-hidden="true"
        />
        <svg viewBox="0 0 320 240" className="w-full h-full max-w-[300px]" aria-hidden="true">
          <defs>
            <linearGradient id={`lid-${safeId}`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#F5DCD2" />
              <stop offset="50%" stopColor="#E6BEB1" />
              <stop offset="100%" stopColor="#C9998A" />
            </linearGradient>
            <radialGradient id={`pan-${safeId}`} cx="42%" cy="38%" r="65%">
              <stop offset="0%" stopColor={product.secondaryColor} />
              <stop offset="55%" stopColor={product.shadeColor} />
              <stop offset="100%" stopColor="#850E41" />
            </radialGradient>
            <linearGradient id={`mirror-${safeId}`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.92" />
              <stop offset="45%" stopColor="#FDF2F6" stopOpacity="0.72" />
              <stop offset="100%" stopColor="#F3DCE5" stopOpacity="0.85" />
            </linearGradient>
          </defs>

          {/* Alabaster Pedestal */}
          <ellipse cx="160" cy="202" rx="96" ry="16" fill="#FFFFFF" stroke="#F0DCE4" strokeWidth="1" />
          <ellipse cx="160" cy="197" rx="88" ry="12" fill="#FFF9FB" />

          {/* Open Mirror Lid */}
          <g transform="translate(86 24)">
            <rect x="0" y="0" width="148" height="88" rx="18" fill={`url(#lid-${safeId})`} />
            <rect x="8" y="8" width="132" height="72" rx="12" fill={`url(#mirror-${safeId})`} />
            <path d="M22 14 L56 14 L26 74 L14 74 Z" fill="#FFFFFF" opacity="0.55" />
          </g>

          {/* Compact Base */}
          <g transform="translate(84 106)">
            <rect x="0" y="6" width="152" height="84" rx="20" fill="#D5A698" opacity="0.4" />
            <rect x="0" y="0" width="152" height="82" rx="20" fill={`url(#lid-${safeId})`} />
            <rect x="12" y="9" width="128" height="64" rx="14" fill="#FFF9FB" stroke="#E5C0B5" strokeWidth="1" />
            <ellipse cx="76" cy="41" rx="52" ry="26" fill={`url(#pan-${safeId})`} />
            {/* Embossed Petal Ring */}
            <ellipse
              cx="76"
              cy="41"
              rx="34"
              ry="16"
              fill="none"
              stroke="#FFFFFF"
              strokeOpacity="0.22"
              strokeWidth="1.2"
            />
            <circle cx="76" cy="41" r="6" fill="none" stroke="#FFFFFF" strokeOpacity="0.28" strokeWidth="1" />
          </g>

          {/* Powder Brush Accent Swatch */}
          <path
            d="M242 162 C254 148, 276 149, 278 164 C280 179, 256 186, 240 177 Z"
            fill={product.shadeColor}
            opacity="0.88"
          />
          <path
            d="M246 163 C255 155, 267 156, 269 164"
            stroke="#FFFFFF"
            strokeOpacity="0.45"
            strokeWidth="2.5"
            strokeLinecap="round"
            fill="none"
          />
        </svg>
      </div>
    );
  }

  return (
    <div className="relative w-full h-full flex items-center justify-center bg-gradient-to-br from-[#FFF9FB] via-[#FCF3F7] to-[#F9E9F0] overflow-hidden select-none">
      <div
        className="absolute inset-x-16 bottom-6 h-8 rounded-full blur-xl opacity-30"
        style={{ backgroundColor: product.shadeColor }}
        aria-hidden="true"
      />
      <svg viewBox="0 0 320 240" className="w-full h-full max-w-[300px]" aria-hidden="true">
        <defs>
          <linearGradient id={`cap-${safeId}`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#DFB4A5" />
            <stop offset="32%" stopColor="#F6DFD7" />
            <stop offset="65%" stopColor="#D6A495" />
            <stop offset="100%" stopColor="#BD8878" />
          </linearGradient>
          <linearGradient id={`gloss-${safeId}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={product.secondaryColor} />
            <stop offset="45%" stopColor={product.shadeColor} />
            <stop offset="100%" stopColor={product.shadeColor} />
          </linearGradient>
          <linearGradient id={`glass-${safeId}`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.65" />
            <stop offset="22%" stopColor="#FFFFFF" stopOpacity="0.15" />
            <stop offset="82%" stopColor="#FFFFFF" stopOpacity="0.06" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.48" />
          </linearGradient>
        </defs>

        {/* Stone Pedestal */}
        <ellipse cx="148" cy="204" rx="84" ry="13" fill="#FFFFFF" stroke="#F0DCE4" strokeWidth="1" />
        <ellipse cx="148" cy="200" rx="76" ry="9" fill="#FFF9FB" />

        {/* Gloss Swatch Smear */}
        <g transform="translate(198 76)">
          <path
            d="M16 74 C6 52, 10 20, 28 10 C42 2, 54 14, 52 34 C50 56, 44 82, 28 96 C20 103, 19 86, 16 74 Z"
            fill={`url(#gloss-${safeId})`}
          />
          <path
            d="M25 22 C33 17, 40 24, 38 44 C37 58, 33 70, 27 81"
            stroke="#FFFFFF"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeOpacity="0.52"
            fill="none"
          />
        </g>

        {/* Lip Gloss Bottle */}
        <g transform="translate(118 28)">
          {/* Rose-Gold Cap */}
          <rect x="6" y="0" width="44" height="58" rx="7" fill={`url(#cap-${safeId})`} />
          <rect x="10" y="58" width="36" height="4" fill="#C9998A" />

          {/* Clear Glass Body */}
          <rect x="4" y="62" width="48" height="108" rx="10" fill="#FFFFFF" stroke="#E9D6DF" strokeWidth="1.2" />
          {/* Formula Chamber */}
          <rect x="9" y="68" width="38" height="94" rx="7" fill={`url(#gloss-${safeId})`} />
          {/* Glass Highlight Overlay */}
          <rect x="4" y="62" width="48" height="108" rx="10" fill={`url(#glass-${safeId})`} />
          <line x1="14" y1="74" x2="14" y2="156" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" strokeOpacity="0.58" />

          {/* Minimalist Vertical Brand Label */}
          <text
            x="28"
            y="118"
            textAnchor="middle"
            fill="#FFFFFF"
            fillOpacity="0.9"
            fontSize="7"
            letterSpacing="1.8"
            fontFamily="Plus Jakarta Sans, sans-serif"
            fontWeight="600"
          >
            FLORA
          </text>
        </g>
      </svg>
    </div>
  );
}

export function ProductVisual({ product }: ProductVisualProps) {
  const [imageError, setImageError] = useState(false);

  if (!product.imageUrl || imageError) {
    return <StudioProductArtwork product={product} />;
  }

  return (
    <img
      src={product.imageUrl}
      alt={`${product.name} — ${product.shadeName}`}
      referrerPolicy="no-referrer"
      onError={() => setImageError(true)}
      className="w-full h-full object-cover object-center transition-transform duration-300 ease-out group-hover:scale-[1.03]"
    />
  );
}
