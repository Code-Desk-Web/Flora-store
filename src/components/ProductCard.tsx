import { useEffect, useState } from 'react';
import { Check, Minus, Plus, ShoppingBag } from 'lucide-react';
import { Product } from '../data/storeData';
import { formatPrice, Language, PRODUCT_COPY_AR, UI_COPY } from '../data/translations';
import { ProductVisual } from './ProductVisual';

interface ProductCardProps {
  product: Product;
  lang: Language;
  onAddToCart: (product: Product, quantity: number) => void;
}

export function ProductCard({ product, lang, onAddToCart }: ProductCardProps) {
  const [quantity, setQuantity] = useState<number>(1);
  const [justAdded, setJustAdded] = useState<boolean>(false);

  const copy = UI_COPY[lang].products;
  const localized = lang === 'ar' ? PRODUCT_COPY_AR[product.id] : null;
  const displayName = localized?.name ?? product.name;
  const displayCategory = localized?.categoryLabel ?? product.categoryLabel;
  const displayShade = localized?.shadeName ?? product.shadeName;
  const displayFinish = localized?.finish ?? product.finish;
  const displayVolume = localized?.volume ?? product.volume;
  const displayDescription = localized?.description ?? product.description;

  useEffect(() => {
    if (!justAdded) return;
    const timer = window.setTimeout(() => setJustAdded(false), 1500);
    return () => window.clearTimeout(timer);
  }, [justAdded]);

  const maxQuantity = Math.min(99, product.stock ?? 99);
  const soldOut = maxQuantity === 0;

  const handleDecrement = () => {
    setQuantity((prev) => Math.max(1, prev - 1));
  };

  const handleIncrement = () => {
    setQuantity((prev) => Math.min(maxQuantity, prev + 1));
  };

  const handleInputChange = (value: string) => {
    const parsed = parseInt(value, 10);
    if (Number.isNaN(parsed)) {
      setQuantity(1);
    } else {
      setQuantity(Math.min(maxQuantity, Math.max(1, parsed)));
    }
  };

  const handleAdd = () => {
    onAddToCart(product, quantity);
    setJustAdded(true);
    setQuantity(1);
  };

  return (
    <article className="group flex flex-col rounded-xl sm:rounded-2xl bg-[#FFF9FB] border border-[#F8C8DC]/75 overflow-hidden transition-[transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_28px_-12px_rgba(194,24,91,0.18)]">
      {/* Uniform Studio Product Visual */}
      <div className="relative aspect-square sm:aspect-[4/3] w-full overflow-hidden bg-white border-b border-[#F8C8DC]/50">
        <ProductVisual product={product} />
      </div>

      {/* Product Info + Controls */}
      <div className="flex flex-col flex-1 p-3 sm:p-5">
        <div className="flex items-center justify-between gap-1.5 text-[10px] sm:text-xs text-[#6E5660]">
          <span className="font-medium tracking-wide uppercase truncate">
            {displayCategory}
          </span>
          <span className="shrink-0">{displayVolume}</span>
        </div>

        <div className="mt-1 sm:mt-1.5 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-0.5 sm:gap-3">
          <h3 className="font-display text-sm sm:text-lg font-semibold text-[#2B1921] leading-snug line-clamp-1 sm:line-clamp-none">
            {displayName}
          </h3>
          <span className="text-sm sm:text-base font-semibold text-[#AD1457] tabular-nums shrink-0">
            {formatPrice(product.price, lang)}
          </span>
        </div>

        <div className="mt-1.5 sm:mt-2 flex items-center gap-1.5 sm:gap-2 text-[11px] sm:text-xs text-[#5A424C]">
          <span
            className="inline-block w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full border border-black/10 shrink-0"
            style={{ backgroundColor: product.shadeColor }}
            aria-hidden="true"
          />
          <span className="truncate">
            {displayShade}
            <span className="hidden sm:inline"> · {displayFinish}</span>
          </span>
        </div>

        <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#6E5660] line-clamp-2 flex-1">
          {displayDescription}
        </p>

        {/* Quantity Selector & Add to Cart */}
        <div className="mt-3 sm:mt-5 pt-3 sm:pt-4 border-t border-[#F8C8DC]/55 flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-2.5">
          <div
            className="inline-flex items-center justify-between sm:justify-start w-full sm:w-auto rounded-full bg-white border border-[#F8C8DC] h-9 sm:h-11 px-1 shrink-0"
            role="group"
            aria-label={copy.qtyGroupAria(displayName)}
          >
            <button
              type="button"
              onClick={handleDecrement}
              disabled={quantity <= 1}
              aria-label={copy.decreaseQtyAria(displayName)}
              className="inline-flex items-center justify-center w-8 h-8 sm:h-9 rounded-full text-[#2B1921] hover:bg-[#FFF9FB] hover:text-[#C2185B] disabled:opacity-35 disabled:pointer-events-none transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C2185B]"
            >
              <Minus className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
            <input
              type="number"
              min={1}
              max={maxQuantity}
              value={quantity}
              onChange={(e) => handleInputChange(e.target.value)}
              aria-label={copy.qtyInputAria(displayName)}
              className="w-8 text-center text-xs sm:text-sm font-semibold text-[#2B1921] tabular-nums bg-transparent focus:outline-none [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
            />
            <button
              type="button"
              onClick={handleIncrement}
              disabled={quantity >= maxQuantity}
              aria-label={copy.increaseQtyAria(displayName)}
              className="inline-flex items-center justify-center w-8 h-8 sm:h-9 rounded-full text-[#2B1921] hover:bg-[#FFF9FB] hover:text-[#C2185B] disabled:opacity-35 disabled:pointer-events-none transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C2185B]"
            >
              <Plus className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>

          <button
            type="button"
            onClick={handleAdd}
            disabled={soldOut}
            className={`w-full sm:flex-1 inline-flex items-center justify-center gap-1.5 sm:gap-2 h-10 sm:h-11 px-3 sm:px-4 rounded-full text-xs sm:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C2185B] focus-visible:ring-offset-1 disabled:opacity-50 disabled:pointer-events-none ${
              justAdded
                ? 'bg-[#2B1921] text-white'
                : 'bg-[#C2185B] text-white hover:bg-[#AD1457]'
            }`}
          >
            {soldOut ? (
              <span>{copy.soldOut}</span>
            ) : justAdded ? (
              <>
                <Check className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" aria-hidden="true" />
                <span>{copy.added}</span>
              </>
            ) : (
              <>
                <ShoppingBag className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" aria-hidden="true" />
                <span>{copy.addToCart}</span>
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  );
}
