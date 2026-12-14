import { useEffect, useState } from 'react';
import { ShoppingBag } from 'lucide-react';
import { CartDrawer } from './components/CartDrawer';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ProductsSection } from './components/ProductsSection';
import { ReviewsMarquee } from './components/ReviewsMarquee';
import { CartItem, PRODUCTS, Product } from './data/storeData';
import { Language, UI_COPY } from './data/translations';

const CART_STORAGE_KEY = 'flora_store_cart_v1';
const LANG_STORAGE_KEY = 'flora_store_lang_v1';

function loadInitialCart(): CartItem[] {
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .map((item) => {
        const latestProduct = PRODUCTS.find((p) => p.id === item?.product?.id);
        if (!latestProduct) return null;
        const qty = Number.isFinite(item?.quantity) ? Math.min(99, Math.max(1, item.quantity)) : 1;
        return { product: latestProduct, quantity: qty };
      })
      .filter((item): item is CartItem => item !== null);
  } catch {
    return [];
  }
}

function loadInitialLang(): Language {
  try {
    const raw = window.localStorage.getItem(LANG_STORAGE_KEY);
    return raw === 'ar' ? 'ar' : 'en';
  } catch {
    return 'en';
  }
}

export default function App() {
  const [cartItems, setCartItems] = useState<CartItem[]>(loadInitialCart);
  const [lang, setLang] = useState<Language>(loadInitialLang);
  const [isCartOpen, setIsCartOpen] = useState(false);

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
    } catch {
      // Ignore storage quota errors
    }
  }, [cartItems]);

  useEffect(() => {
    const dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
    document.documentElement.dir = dir;
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // Ignore storage quota errors
    }
  }, [lang]);

  const handleToggleLang = () => {
    setLang((prev) => (prev === 'en' ? 'ar' : 'en'));
  };

  const handleAddToCart = (product: Product, quantity: number) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: Math.min(99, item.quantity + quantity) }
            : item
        );
      }
      return [...prev, { product, quantity }];
    });
  };

  const handleUpdateQuantity = (productId: string, nextQuantity: number) => {
    if (nextQuantity <= 0) {
      handleRemoveItem(productId);
      return;
    }
    setCartItems((prev) =>
      prev.map((item) =>
        item.product.id === productId
          ? { ...item, quantity: Math.min(99, nextQuantity) }
          : item
      )
    );
  };

  const handleRemoveItem = (productId: string) => {
    setCartItems((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  const totalCartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#2B1921]">
      <Header
        lang={lang}
        onToggleLang={handleToggleLang}
        cartCount={totalCartCount}
        onOpenCart={() => setIsCartOpen(true)}
      />

      <main className="flex-1">
        <Hero lang={lang} />
        <ProductsSection lang={lang} onAddToCart={handleAddToCart} />
        <ReviewsMarquee lang={lang} />
      </main>

      <Footer lang={lang} />

      {/* Mobile Floating Bottom-Right Cart Button (visible only when cartItems.length > 0) */}
      {cartItems.length > 0 && !isCartOpen && (
        <button
          type="button"
          dir="ltr"
          onClick={() => setIsCartOpen(true)}
          aria-label={UI_COPY[lang].header.openCartAria(totalCartCount)}
          className="md:hidden fixed bottom-[20px] right-[20px] z-[45] inline-flex items-center justify-center w-14 h-14 rounded-full bg-[#C2185B] text-white shadow-[0_10px_25px_-5px_rgba(194,24,91,0.45)] ring-2 ring-[#F8C8DC] hover:bg-[#AD1457] active:scale-95 transition-[transform,background-color] duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C2185B] focus-visible:ring-offset-2"
        >
          <ShoppingBag className="w-6 h-6" aria-hidden="true" />
          <span className="absolute -top-1 -right-1 inline-flex items-center justify-center min-w-[1.375rem] h-[1.375rem] px-1.5 rounded-full bg-[#2B1921] text-white text-xs font-semibold tabular-nums border-2 border-white">
            {totalCartCount}
          </span>
        </button>
      )}

      <CartDrawer
        isOpen={isCartOpen}
        lang={lang}
        items={cartItems}
        onClose={() => setIsCartOpen(false)}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />
    </div>
  );
}
