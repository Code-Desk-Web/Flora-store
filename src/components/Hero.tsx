import { useState } from 'react';
import { ArrowDownLeft, ArrowDownRight } from 'lucide-react';
import { HERO_IMAGE_URL } from '../data/storeData';
import { Language, UI_COPY } from '../data/translations';

interface HeroProps {
  lang: Language;
}

export function Hero({ lang }: HeroProps) {
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const copy = UI_COPY[lang].hero;
  const isRtl = lang === 'ar';

  const scrollToProducts = () => {
    const el = document.querySelector('#products');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="home"
      className="relative overflow-x-clip overflow-hidden border-b border-[#F8C8DC]/55 bg-[#FFF9FB]"
    >
      {/* Full-bleed Blurred Cover Background (slides in gently from the right) */}
      <div className="absolute inset-0 z-0 overflow-hidden" aria-hidden="true">
        <div className="flora-hero-img-enter w-full h-full">
          {!heroImgFailed ? (
            <img
              src={HERO_IMAGE_URL}
              alt=""
              referrerPolicy="no-referrer"
              onError={() => setHeroImgFailed(true)}
              className="w-full h-full object-cover object-center blur-[3px] scale-[1.04]"
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-[#FADADD] via-[#FFF9FB] to-[#F8C8DC]" />
          )}
        </div>
        {/* Soft Blush/White Translucent Scrim for Crisp Text Contrast */}
        <div
          className={`absolute inset-0 backdrop-blur-[2px] ${
            isRtl
              ? 'bg-gradient-to-l from-white/90 via-[#FFF9FB]/80 to-white/45'
              : 'bg-gradient-to-r from-white/90 via-[#FFF9FB]/80 to-white/45'
          }`}
        />
      </div>

      {/* Foreground Copy (slides in from the left, then sequential buttons) */}
      <div className="relative z-10 mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 py-14 sm:py-20 lg:py-28">
        <div className="max-w-[590px]">
          <div className="flora-hero-copy-enter">
            <p className="text-xs sm:text-sm font-medium tracking-wider uppercase text-[#AD1457] mb-3">
              {copy.eyebrow}
            </p>

            <h1 className="font-display text-[clamp(2.25rem,4.4vw,3.75rem)] font-semibold leading-[1.1] tracking-tight text-[#2B1921] [text-wrap:balance]">
              {copy.headline}
            </h1>

            <p className="mt-5 text-base sm:text-[17px] leading-relaxed text-[#4E3842] max-w-[52ch]">
              {copy.subtitle}
            </p>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={scrollToProducts}
              className="flora-hero-btn-1 inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-[#C2185B] text-white text-sm font-semibold hover:bg-[#AD1457] transition-colors cursor-pointer whitespace-nowrap shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C2185B] focus-visible:ring-offset-2"
            >
              <span>{copy.ctaPrimary}</span>
              {isRtl ? (
                <ArrowDownLeft className="w-4 h-4" aria-hidden="true" />
              ) : (
                <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
              )}
            </button>

            <a
              href="#reviews"
              onClick={(e) => {
                e.preventDefault();
                document.querySelector('#reviews')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="flora-hero-btn-2 inline-flex items-center px-5 py-3.5 rounded-full border border-[#F8C8DC] bg-white/90 text-sm font-medium text-[#2B1921] hover:border-[#C2185B] hover:text-[#C2185B] transition-colors whitespace-nowrap"
            >
              {copy.ctaSecondary}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
