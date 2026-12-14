import { useEffect, useRef, useState } from 'react';
import { ShoppingBag } from 'lucide-react';
import { Language, UI_COPY } from '../data/translations';
import { FloraMark } from './FloraMark';

interface HeaderProps {
  lang: Language;
  onToggleLang: () => void;
  cartCount: number;
  onOpenCart: () => void;
}

function LanguageDotSwitch({
  lang,
  ariaLabel,
  onToggle,
}: {
  lang: Language;
  ariaLabel: string;
  onToggle: () => void;
}) {
  const isArabic = lang === 'ar';

  return (
    <button
      type="button"
      role="switch"
      dir="ltr"
      aria-checked={isArabic}
      aria-label={ariaLabel}
      onClick={onToggle}
      className="relative inline-flex items-center justify-between w-[64px] h-[30px] p-[2px] rounded-full bg-[#FFF9FB] border border-[#F8C8DC] hover:border-[#C2185B] transition-colors cursor-pointer shrink-0 select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C2185B]"
    >
      <span
        aria-hidden="true"
        className={`absolute top-[2px] left-[2px] w-[24px] h-[24px] rounded-full bg-[#C2185B] shadow-xs transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isArabic ? 'translate-x-[34px]' : 'translate-x-0'
        }`}
      />
      <span
        className={`relative z-10 w-[24px] text-center text-[10px] font-bold tracking-tight transition-colors duration-200 ${
          !isArabic ? 'text-white' : 'text-[#6E5660]'
        }`}
      >
        EN
      </span>
      <span
        className={`relative z-10 w-[24px] text-center text-[10px] font-bold tracking-tight transition-colors duration-200 ${
          isArabic ? 'text-white' : 'text-[#6E5660]'
        }`}
      >
        AR
      </span>
    </button>
  );
}

export function Header({ lang, onToggleLang, cartCount, onOpenCart }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const mobileNavRef = useRef<HTMLDivElement>(null);
  const copy = UI_COPY[lang];

  const navItems = [
    { label: copy.nav.home, href: '#home' },
    { label: copy.nav.products, href: '#products' },
    { label: copy.nav.reviews, href: '#reviews' },
    { label: copy.nav.contact, href: '#contact' },
  ];

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    const handleClickOutside = (event: MouseEvent) => {
      if (
        mobileMenuOpen &&
        mobileNavRef.current &&
        !mobileNavRef.current.contains(event.target as Node)
      ) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [mobileMenuOpen]);

  const handleNavClick = (href: string) => {
    setMobileMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header
      ref={mobileNavRef}
      className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-[#F8C8DC]/60"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        {/* Desktop Header */}
        <div className="hidden md:flex items-center justify-between gap-8 h-16">
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('#home');
            }}
            className="flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C2185B] rounded-lg py-1"
          >
            <FloraMark className="w-8 h-8 shrink-0" />
            <span className="font-display text-xl font-semibold tracking-tight text-[#2B1921]">
              {copy.brandName}
            </span>
          </a>

          <nav aria-label="Main navigation" className="flex items-center gap-7">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.href);
                }}
                className="relative py-1 text-sm font-medium text-[#5A424C] hover:text-[#C2185B] transition-colors whitespace-nowrap shrink-0 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-full after:h-[1.5px] after:bg-[#C2185B] after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-200 after:origin-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C2185B] rounded"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            {/* Sliding Dot Language Toggle (EN <-> AR) */}
            <LanguageDotSwitch
              lang={lang}
              ariaLabel={copy.header.toggleLangAria}
              onToggle={onToggleLang}
            />

            <button
              type="button"
              onClick={onOpenCart}
              aria-label={copy.header.openCartAria(cartCount)}
              className="inline-flex items-center gap-2.5 h-10 px-4 rounded-full bg-[#FFF9FB] border border-[#F8C8DC] text-[#2B1921] hover:border-[#C2185B] hover:bg-[#FADADD]/40 transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C2185B]"
            >
              <ShoppingBag className="w-4 h-4 text-[#C2185B]" aria-hidden="true" />
              <span className="text-sm font-medium">{copy.header.cart}</span>
              <span className="inline-flex items-center justify-center min-w-[1.375rem] h-[1.375rem] px-1.5 rounded-full bg-[#C2185B] text-white text-xs font-semibold tabular-nums">
                {cartCount}
              </span>
            </button>
          </div>
        </div>

        {/* Mobile Header: Left Brand Logo + Name | Right Language Switch, Cart & Animated 3-Line Menu */}
        <div
          dir="ltr"
          className="flex md:hidden items-center justify-between h-14 gap-2"
        >
          {/* Left: Brand Logo + Brand Name */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('#home');
            }}
            className="flex items-center gap-2 min-w-0 shrink-0 rounded-lg py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C2185B]"
          >
            <FloraMark className="w-7 h-7 shrink-0" />
            <span className="font-display text-lg font-semibold tracking-tight text-[#2B1921] whitespace-nowrap">
              {copy.brandName}
            </span>
          </a>

          {/* Right: Cart + Animated 3-Line Hamburger (Language toggle moved inside menu) */}
          <div className="flex items-center gap-1 shrink-0">
            <button
              type="button"
              onClick={onOpenCart}
              aria-label={copy.header.openCartAria(cartCount)}
              className="relative inline-flex items-center justify-center w-10 h-10 rounded-full text-[#2B1921] hover:bg-[#FFF9FB] transition-colors cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C2185B]"
            >
              <ShoppingBag className="w-5 h-5 text-[#C2185B]" aria-hidden="true" />
              <span className="absolute top-1 right-0.5 inline-flex items-center justify-center min-w-[1.1rem] h-[1.1rem] px-1 rounded-full bg-[#C2185B] text-white text-[10px] font-semibold tabular-nums leading-none">
                {cartCount}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label={
                mobileMenuOpen ? copy.header.closeMenuAria : copy.header.openMenuAria
              }
              className="inline-flex flex-col items-center justify-center w-11 h-11 -mr-1.5 rounded-full hover:bg-[#FFF9FB] transition-colors cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C2185B]"
            >
              <span className="relative w-5 h-4 flex flex-col justify-between items-center" aria-hidden="true">
                <span
                  className={`block w-5 h-[2px] rounded-full transition-all duration-200 ease-out origin-center ${
                    mobileMenuOpen
                      ? 'translate-y-[7px] rotate-45 bg-[#C2185B]'
                      : 'bg-[#2B1921]'
                  }`}
                />
                <span
                  className={`block w-5 h-[2px] rounded-full transition-all duration-200 ease-out ${
                    mobileMenuOpen ? 'opacity-0 scale-x-0 bg-[#C2185B]' : 'opacity-100 bg-[#2B1921]'
                  }`}
                />
                <span
                  className={`block w-5 h-[2px] rounded-full transition-all duration-200 ease-out origin-center ${
                    mobileMenuOpen
                      ? '-translate-y-[7px] -rotate-45 bg-[#C2185B]'
                      : 'bg-[#2B1921]'
                  }`}
                />
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Animated Mobile Dropdown Navigation */}
      <div
        dir={lang === 'ar' ? 'rtl' : 'ltr'}
        className={`md:hidden overflow-hidden transition-all duration-200 ease-out ${
          mobileMenuOpen
            ? 'max-h-96 opacity-100 border-t border-[#F8C8DC]/60'
            : 'max-h-0 opacity-0 pointer-events-none'
        }`}
      >
        <nav aria-label="Mobile navigation" className="bg-white px-4 py-3 shadow-sm">
          <ul className="flex flex-col gap-1">
            {navItems.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.href);
                  }}
                  className="flex items-center justify-between w-full min-h-[44px] px-3 rounded-lg text-sm font-medium text-[#2B1921] hover:bg-[#FFF9FB] hover:text-[#C2185B] transition-colors"
                >
                  <span>{item.label}</span>
                  <span className="text-xs text-[#C2185B]" aria-hidden="true">
                    {lang === 'ar' ? '←' : '→'}
                  </span>
                </a>
              </li>
            ))}
          </ul>

          {/* Language Switch Inside Mobile Hamburger Menu */}
          <div className="mt-2 pt-2.5 border-t border-[#F8C8DC]/60 flex items-center justify-between min-h-[44px] px-3">
            <span className="text-sm font-medium text-[#2B1921]">
              {copy.header.languageLabel}
            </span>
            <LanguageDotSwitch
              lang={lang}
              ariaLabel={copy.header.toggleLangAria}
              onToggle={onToggleLang}
            />
          </div>
        </nav>
      </div>
    </header>
  );
}
