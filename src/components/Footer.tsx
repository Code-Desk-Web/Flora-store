import { Language, UI_COPY } from '../data/translations';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { FloraMark } from './FloraMark';

interface FooterProps {
  lang: Language;
}

export function Footer({ lang }: FooterProps) {
  const copy = UI_COPY[lang];
  const footerReveal = useScrollReveal<HTMLElement>({ threshold: 0.05 });

  const footerLinks = [
    { label: copy.nav.home, href: '#home' },
    { label: copy.nav.products, href: '#products' },
    { label: copy.nav.reviews, href: '#reviews' },
    { label: copy.nav.contact, href: '#contact' },
  ];

  const handleSmoothScroll = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <footer
      id="contact"
      ref={footerReveal.ref}
      className="bg-white border-t border-[#F8C8DC]/75 overflow-x-clip"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 pt-12 pb-24 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8">
          {/* Column 1: Brand Summary */}
          <div
            className={`flora-reveal ${footerReveal.isVisible ? 'is-visible' : ''} md:col-span-5`}
          >
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                handleSmoothScroll('#home');
              }}
              className="inline-flex items-center gap-2.5"
            >
              <FloraMark className="w-8 h-8" />
              <span className="font-display text-2xl font-semibold text-[#2B1921]">
                {copy.brandName}
              </span>
            </a>
            <p className="mt-3.5 text-sm leading-relaxed text-[#6E5660] max-w-[40ch]">
              {copy.footer.summary}
            </p>
            <p className="mt-4 text-sm text-[#2B1921]">
              <span className="text-[#6E5660]">{copy.footer.customerCare}</span>
              <a
                href="mailto:hello@florastore.beauty"
                className="font-medium text-[#AD1457] hover:underline"
              >
                hello@florastore.beauty
              </a>
            </p>
          </div>

          {/* Column 2: Quick Navigation (Header Summary) */}
          <div
            className={`flora-reveal ${footerReveal.isVisible ? 'is-visible' : ''} md:col-span-3`}
            style={{ transitionDelay: '100ms' }}
          >
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#AD1457]">
              {copy.footer.navigationTitle}
            </h3>
            <ul className="mt-4 space-y-2.5">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleSmoothScroll(link.href);
                    }}
                    className="text-sm text-[#5A424C] hover:text-[#C2185B] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Social Media Links */}
          <div
            className={`flora-reveal ${footerReveal.isVisible ? 'is-visible' : ''} md:col-span-4`}
            style={{ transitionDelay: '200ms' }}
          >
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#AD1457]">
              {copy.footer.connectTitle}
            </h3>
            <p className="mt-4 text-sm text-[#6E5660]">
              {copy.footer.connectSubtitle}
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-3">
              {/* Instagram */}
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${copy.brandName} - ${copy.footer.instagram}`}
                className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-full bg-[#FFF9FB] border border-[#F8C8DC] text-xs font-medium text-[#2B1921] hover:border-[#C2185B] hover:text-[#C2185B] transition-colors"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-4 h-4" aria-hidden="true">
                  <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" />
                  <circle cx="12" cy="12" r="4.2" />
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                </svg>
                <span>{copy.footer.instagram}</span>
              </a>

              {/* TikTok */}
              <a
                href="https://tiktok.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${copy.brandName} - ${copy.footer.tiktok}`}
                className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-full bg-[#FFF9FB] border border-[#F8C8DC] text-xs font-medium text-[#2B1921] hover:border-[#C2185B] hover:text-[#C2185B] transition-colors"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4" aria-hidden="true">
                  <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
                </svg>
                <span>{copy.footer.tiktok}</span>
              </a>

              {/* Facebook */}
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${copy.brandName} - ${copy.footer.facebook}`}
                className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-full bg-[#FFF9FB] border border-[#F8C8DC] text-xs font-medium text-[#2B1921] hover:border-[#C2185B] hover:text-[#C2185B] transition-colors"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4" aria-hidden="true">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
                <span>{copy.footer.facebook}</span>
              </a>

              {/* WhatsApp */}
              <a
                href="https://wa.me"
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${copy.brandName} - ${copy.footer.whatsapp}`}
                className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-full bg-[#FFF9FB] border border-[#F8C8DC] text-xs font-medium text-[#2B1921] hover:border-[#C2185B] hover:text-[#C2185B] transition-colors"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4" aria-hidden="true">
                  <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
                </svg>
                <span>{copy.footer.whatsapp}</span>
              </a>
            </div>
          </div>
        </div>

        <div
          className={`flora-reveal ${footerReveal.isVisible ? 'is-visible' : ''} mt-10 pt-6 border-t border-[#F8C8DC]/55 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#6E5660]`}
          style={{ transitionDelay: '260ms' }}
        >
          <p>{copy.footer.copyright(new Date().getFullYear())}</p>
          <p>{copy.footer.tagline}</p>
        </div>
      </div>
    </footer>
  );
}
