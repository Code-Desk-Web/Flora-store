import { useState } from 'react';
import { CATEGORIES, PRODUCTS, Product, ProductCategory } from '../data/storeData';
import { Language, UI_COPY } from '../data/translations';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { ProductCard } from './ProductCard';

interface ProductsSectionProps {
  lang: Language;
  onAddToCart: (product: Product, quantity: number) => void;
}

type FilterOption = 'all' | ProductCategory;

interface CategoryGridProps {
  title: string;
  countLabel: string;
  products: Product[];
  lang: Language;
  staggerMs: number;
  withTopDivider?: boolean;
  onAddToCart: (product: Product, quantity: number) => void;
}

function CategoryGrid({
  title,
  countLabel,
  products,
  lang,
  staggerMs,
  withTopDivider = false,
  onAddToCart,
}: CategoryGridProps) {
  const { ref, isVisible } = useScrollReveal<HTMLDivElement>({ threshold: 0.04 });

  return (
    <div
      ref={ref}
      className={
        withTopDivider
          ? 'mt-14 sm:mt-16 pt-12 border-t border-[#F8C8DC]/55'
          : 'mt-8 sm:mt-10'
      }
    >
      <div
        className={`flora-reveal ${isVisible ? 'is-visible' : ''} flex items-baseline justify-between gap-4 mb-6`}
      >
        <h3 className="font-display text-2xl font-semibold text-[#2B1921]">
          {title}
        </h3>
        <span className="text-xs sm:text-sm text-[#6E5660] tabular-nums">
          {countLabel}
        </span>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6 lg:gap-7">
        {products.map((product, index) => (
          <div
            key={product.id}
            className={`flora-card-reveal flex ${isVisible ? 'is-visible' : ''}`}
            style={{ transitionDelay: `${index * staggerMs}ms` }}
          >
            <ProductCard
              product={product}
              lang={lang}
              onAddToCart={onAddToCart}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export function ProductsSection({ lang, onAddToCart }: ProductsSectionProps) {
  const [activeFilter, setActiveFilter] = useState<FilterOption>('all');
  const copy = UI_COPY[lang].products;
  const headerReveal = useScrollReveal<HTMLDivElement>();

  // الأقسام اللي فيها منتجات بس
  const groups = CATEGORIES.map((category) => {
    const products = PRODUCTS.filter((p) => p.category === category.id);
    const title =
      category.id === 'lip-gloss' ? copy.lipGlossHeading
      : category.id === 'blush' ? copy.blushHeading
      : lang === 'ar' ? category.name_ar : category.name;
    const countLabel =
      category.id === 'lip-gloss' ? copy.lipGlossCount(products.length)
      : category.id === 'blush' ? copy.blushCount(products.length)
      : String(products.length);
    const tab = `${lang === 'ar' ? category.name_ar : category.name} (${products.length})`;
    return { id: category.id, products, title, countLabel, tab };
  }).filter((group) => group.products.length > 0);

  const tabs = [{ id: 'all', tab: copy.allTab(PRODUCTS.length) }, ...groups];
  const visibleGroups = groups.filter((g) => activeFilter === 'all' || activeFilter === g.id);

  return (
    <section id="products" className="py-14 sm:py-20 bg-white overflow-x-clip">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        {/* Section Header & Interactive Category Filter */}
        <div
          ref={headerReveal.ref}
          className={`flora-reveal ${headerReveal.isVisible ? 'is-visible' : ''} flex flex-col md:flex-row md:items-end justify-between gap-6 pb-4`}
        >
          <div>
            <p className="text-xs font-medium tracking-wider uppercase text-[#AD1457]">
              {copy.eyebrow}
            </p>
            <h2 className="mt-1.5 font-display text-3xl sm:text-4xl font-semibold text-[#2B1921] tracking-tight">
              {copy.heading}
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#6E5660] max-w-[54ch]">
              {copy.subtitle}
            </p>
          </div>

          <div
            role="tablist"
            aria-label={copy.filterAria}
            className="inline-flex flex-wrap items-center gap-1 p-1 rounded-3xl bg-[#FFF9FB] border border-[#F8C8DC]/80 self-start md:self-auto"
          >
            {tabs.map((item) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={activeFilter === item.id}
                onClick={() => setActiveFilter(item.id)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C2185B] ${
                  activeFilter === item.id
                    ? 'bg-[#C2185B] text-white shadow-xs'
                    : 'text-[#5A424C] hover:text-[#C2185B]'
                }`}
              >
                {item.tab}
              </button>
            ))}
          </div>
        </div>

        {visibleGroups.map((group, index) => (
          <CategoryGrid
            key={`${group.id}-${activeFilter}`}
            title={group.title}
            countLabel={group.countLabel}
            products={group.products}
            lang={lang}
            staggerMs={90}
            withTopDivider={index > 0}
            onAddToCart={onAddToCart}
          />
        ))}
      </div>
    </section>
  );
}
