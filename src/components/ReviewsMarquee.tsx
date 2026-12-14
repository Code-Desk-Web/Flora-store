import { Star } from 'lucide-react';
import { CUSTOMER_REVIEWS, CustomerReview } from '../data/storeData';
import { Language, UI_COPY } from '../data/translations';
import { useScrollReveal } from '../hooks/useScrollReveal';

interface ReviewsMarqueeProps {
  lang: Language;
}

const ARABIC_CHAR_REGEX = /[\u0600-\u06FF]/;

function ReviewCard({ review, lang }: { review: CustomerReview; lang: Language }) {
  const copy = UI_COPY[lang].reviews;
  const isArabicReview = ARABIC_CHAR_REGEX.test(review.quote);

  return (
    <article
      dir="auto"
      className={`w-[290px] sm:w-[340px] shrink-0 rounded-2xl bg-white border border-[#F8C8DC]/80 p-5 sm:p-6 shadow-[0_6px_20px_-10px_rgba(194,24,91,0.12)] flex flex-col justify-between ${
        isArabicReview ? 'font-["Cairo",var(--font-sans)]' : 'font-[var(--font-sans)]'
      }`}
    >
      <div>
        <div
          dir={isArabicReview ? 'rtl' : 'ltr'}
          className="flex items-center justify-between gap-2"
        >
          <div className="flex items-center gap-0.5" aria-label={copy.starsAria(review.rating)}>
            {Array.from({ length: 5 }).map((_, idx) => (
              <Star
                key={idx}
                className={`w-4 h-4 ${
                  idx < review.rating
                    ? 'fill-[#C2185B] text-[#C2185B]'
                    : 'text-[#F8C8DC]'
                }`}
                aria-hidden="true"
              />
            ))}
          </div>
          <span dir="auto" className="text-xs font-medium text-[#AD1457] truncate">
            {review.productBought}
          </span>
        </div>

        <p
          dir="auto"
          className="mt-3.5 text-sm leading-relaxed text-[#2B1921]"
        >
          {isArabicReview ? `«${review.quote}»` : `“${review.quote}”`}
        </p>
      </div>

      <div
        dir={isArabicReview ? 'rtl' : 'ltr'}
        className="mt-4 pt-3.5 border-t border-[#F8C8DC]/50 flex items-center justify-between text-xs text-[#6E5660]"
      >
        <span dir="auto" className="font-semibold text-[#2B1921]">
          {review.customerName}
        </span>
        <span dir="auto">{review.location}</span>
      </div>
    </article>
  );
}

export function ReviewsMarquee({ lang }: ReviewsMarqueeProps) {
  const copy = UI_COPY[lang].reviews;
  const sectionReveal = useScrollReveal<HTMLElement>();

  return (
    <section
      id="reviews"
      ref={sectionReveal.ref}
      className="py-14 sm:py-20 bg-[#FFF9FB] border-y border-[#F8C8DC]/55 overflow-x-clip overflow-hidden"
    >
      <div
        className={`flora-reveal ${sectionReveal.isVisible ? 'is-visible' : ''} mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 mb-8 sm:mb-10`}
      >
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="text-xs font-medium tracking-wider uppercase text-[#AD1457]">
              {copy.eyebrow}
            </p>
            <h2 className="mt-1.5 font-display text-3xl sm:text-4xl font-semibold text-[#2B1921] tracking-tight">
              {copy.heading}
            </h2>
          </div>
          <p className="text-sm text-[#6E5660] max-w-[44ch]">
            {copy.subtitle}
          </p>
        </div>
      </div>

      {/* Continuous Horizontal Marquee Strip (pauses on hover/focus; dir=ltr track ensures seamless loop in RTL too) */}
      <div
        dir="ltr"
        className={`flora-reveal ${sectionReveal.isVisible ? 'is-visible' : ''} flora-marquee-wrapper relative w-full overflow-hidden`}
        style={{ transitionDelay: '130ms' }}
      >
        {/* Soft Side Scrims */}
        <div
          className="pointer-events-none absolute inset-y-0 left-0 w-10 sm:w-24 bg-gradient-to-r from-[#FFF9FB] to-transparent z-10"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-y-0 right-0 w-10 sm:w-24 bg-gradient-to-l from-[#FFF9FB] to-transparent z-10"
          aria-hidden="true"
        />

        <div className="flora-marquee-track gap-5 py-2 px-2">
          {CUSTOMER_REVIEWS.map((review) => (
            <ReviewCard key={review.id} review={review} lang={lang} />
          ))}
          {/* Seamless duplicate strip for infinite marquee */}
          <div className="flex gap-5" aria-hidden="true">
            {CUSTOMER_REVIEWS.map((review) => (
              <ReviewCard key={`dup-${review.id}`} review={review} lang={lang} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
