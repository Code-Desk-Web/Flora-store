export type ProductCategory = string;

export interface Category {
  id: string;
  name: string;
  name_ar: string;
}

export const CATEGORIES: Category[] = [
  { id: 'lip-gloss', name: 'Lip Gloss', name_ar: 'ليب جلوس' },
  { id: 'blush', name: 'Blush', name_ar: 'بلاشر' },
];

export interface Product {
  id: string;
  name: string;
  category: ProductCategory;
  categoryLabel: string;
  shadeName: string;
  shadeColor: string;
  secondaryColor: string;
  finish: string;
  volume: string;
  price: number;
  description: string;
  imageUrl?: string;
  artworkVariant: 'tube' | 'compact';
  stock?: number;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface CustomerReview {
  id: string;
  customerName: string;
  location: string;
  rating: number;
  productBought: string;
  quote: string;
}

export type ShippingAreaId = 'port-said' | 'port-fouad';

export interface ShippingArea {
  id: ShippingAreaId;
  fee: number;
  label: {
    en: string;
    ar: string;
  };
}

export const SHIPPING_AREAS: ShippingArea[] = [
  {
    id: 'port-said',
    fee: 30,
    label: { en: 'Port Said', ar: 'بورسعيد' },
  },
  {
    id: 'port-fouad',
    fee: 45,
    label: { en: 'Port Fouad', ar: 'بورفؤاد' },
  },
];

export const HERO_IMAGE_URL = '/images/hero-cover.jpg';

export const PRODUCTS: Product[] = [
  // Lip Gloss (6 distinct products)
  {
    id: 'rose-petal-gloss',
    name: 'Rose Petal Gloss',
    category: 'lip-gloss',
    categoryLabel: 'Lip Gloss',
    shadeName: 'Sheer Baby Rose',
    shadeColor: '#F4A6C1',
    secondaryColor: '#FADADD',
    finish: 'Glass Shine',
    volume: '5.5 ml',
    price: 150,
    description: 'Cushiony rosehip-infused lip gloss with a delicate baby-pink veil and mirror-like shine.',
    imageUrl: '/images/lip-gloss-1.jpg',
    artworkVariant: 'tube',
  },
  {
    id: 'berry-dew-gloss',
    name: 'Berry Dew Gloss',
    category: 'lip-gloss',
    categoryLabel: 'Lip Gloss',
    shadeName: 'Plum Berry Tint',
    shadeColor: '#9E2A5B',
    secondaryColor: '#C2185B',
    finish: 'Translucent Dew',
    volume: '5.5 ml',
    price: 240,
    description: 'Juicy crushed-berry pigment suspended in a non-sticky botanical oil glaze.',
    imageUrl: '/images/lip-gloss-2.jpg',
    artworkVariant: 'tube',
  },
  {
    id: 'peach-nectar-gloss',
    name: 'Peach Nectar Gloss',
    category: 'lip-gloss',
    categoryLabel: 'Lip Gloss',
    shadeName: 'Warm Sunlit Peach',
    shadeColor: '#F59E84',
    secondaryColor: '#FCD5C3',
    finish: 'Luminous Shimmer',
    volume: '5.5 ml',
    price: 210,
    description: 'Sunlit nectar tint kissed with ultra-fine champagne pearl for effortless warmth.',
    imageUrl: '/images/lip-gloss-3.jpg',
    artworkVariant: 'tube',
  },
  {
    id: 'velvet-mauve-gloss',
    name: 'Velvet Mauve Gloss',
    category: 'lip-gloss',
    categoryLabel: 'Lip Gloss',
    shadeName: 'Dusty Rose Mauve',
    shadeColor: '#B86B84',
    secondaryColor: '#DDA8B9',
    finish: 'Creamy Satin',
    volume: '5.5 ml',
    price: 280,
    description: 'Rich mauve-rose lacquer that hugs lips in weightless, smoothing peptide moisture.',
    imageUrl: '/images/lip-gloss-4.jpg',
    artworkVariant: 'tube',
  },
  {
    id: 'crystal-honey-gloss',
    name: 'Crystal Honey Gloss',
    category: 'lip-gloss',
    categoryLabel: 'Lip Gloss',
    shadeName: 'Clear Golden Rose',
    shadeColor: '#EBC2AE',
    secondaryColor: '#FBF0EA',
    finish: 'Pure Glass Glaze',
    volume: '5.5 ml',
    price: 185,
    description: 'Crystal-clear botanical nectar infused with jojoba and vitamin E for plush hydration.',
    imageUrl: '/images/lip-gloss-5.jpg',
    artworkVariant: 'tube',
  },
  {
    id: 'cherry-glaze-gloss',
    name: 'Cherry Glaze Gloss',
    category: 'lip-gloss',
    categoryLabel: 'Lip Gloss',
    shadeName: 'Deep Crimson Pink',
    shadeColor: '#C2185B',
    secondaryColor: '#E96692',
    finish: 'High-Impact Shine',
    volume: '5.5 ml',
    price: 320,
    description: 'Vibrant cherry-pink serum gloss that leaves a soft stained glow long after wear.',
    imageUrl: '/images/lip-gloss-6.jpg',
    artworkVariant: 'tube',
  },

  // Blush (3 distinct products)
  {
    id: 'peony-flush-blush',
    name: 'Peony Flush Blush',
    category: 'blush',
    categoryLabel: 'Blush',
    shadeName: 'Soft Baby Peony',
    shadeColor: '#F4A9C4',
    secondaryColor: '#FCE4EE',
    finish: 'Silky Soft-Matte',
    volume: '6.0 g',
    price: 340,
    description: 'Finely milled petal-pink powder that melts seamlessly into skin for a fresh morning flush.',
    imageUrl: '/images/blush-1.jpg',
    artworkVariant: 'compact',
  },
  {
    id: 'coral-bloom-blush',
    name: 'Coral Bloom Blush',
    category: 'blush',
    categoryLabel: 'Blush',
    shadeName: 'Radiant Rose Coral',
    shadeColor: '#E8837C',
    secondaryColor: '#FAD1CD',
    finish: 'Satin Radiance',
    volume: '6.0 g',
    price: 395,
    description: 'Warm sunlit coral-rose compact infused with camellia oil for a natural lit-from-within glow.',
    imageUrl: '/images/blush-2.jpg',
    artworkVariant: 'compact',
  },
  {
    id: 'berry-kiss-blush',
    name: 'Berry Kiss Blush',
    category: 'blush',
    categoryLabel: 'Blush',
    shadeName: 'Deep Velvet Berry',
    shadeColor: '#AD1457',
    secondaryColor: '#EA9AB8',
    finish: 'Velvet Veil',
    volume: '6.0 g',
    price: 450,
    description: 'Buildable deep rose-berry pressed blush designed for rich pigment payoff and effortless blending.',
    imageUrl: '/images/blush-3.jpg',
    artworkVariant: 'compact',
  },
];

export const CUSTOMER_REVIEWS: CustomerReview[] = [
  {
    id: 'rev-1',
    customerName: 'نور الهدى',
    location: 'القاهرة',
    rating: 5,
    productBought: 'جلوس بتلات الورد',
    quote: 'ملمسه ناعم جداً ومش بيلزق خالص، ودرجة البينك الهادي بتفضل لامعة طول اليوم من غير ما تنشف الشفايف.',
  },
  {
    id: 'rev-2',
    customerName: 'Hannah Brooks',
    location: 'London',
    rating: 5,
    productBought: 'Berry Dew Gloss',
    quote: 'Berry Dew gives the prettiest sheer plum tint. I keep one in my handbag and one on my vanity.',
  },
  {
    id: 'rev-3',
    customerName: 'سلمى حسن',
    location: 'الإسكندرية',
    rating: 5,
    productBought: 'بلاشر توريد الفاوانيا',
    quote: 'البلاشر ناعم كالحرير، لمسة بسيطة منه بتدي توريدة طبيعية وصحية جداً على الخدود طول اليوم.',
  },
  {
    id: 'rev-4',
    customerName: 'Claire Moreau',
    location: 'Paris',
    rating: 5,
    productBought: 'Velvet Mauve Gloss',
    quote: 'Finally a dusty rose gloss with real cushion. My lips feel noticeably softer long after it wears down.',
  },
  {
    id: 'rev-5',
    customerName: 'ياسمين طارق',
    location: 'الجيزة',
    rating: 5,
    productBought: 'بلاشر تفتح المرجان',
    quote: 'لونه دافي ومشرق وسهل يتدمج بالفرشاة أو بالأصابع، وبيليق جداً مع جلوس رحيق الخوخ.',
  },
  {
    id: 'rev-6',
    customerName: 'Maya Chen',
    location: 'Toronto',
    rating: 5,
    productBought: 'Cherry Glaze Gloss',
    quote: 'Rich cherry-pink shine that brightens my whole face in seconds. The bottle feels so chic too.',
  },
  {
    id: 'rev-7',
    customerName: 'مريم عادل',
    location: 'المنصورة',
    rating: 5,
    productBought: 'بلاشر قبلة التوت',
    quote: 'ثباته ممتاز ولونه التوتي العميق بيبرز جمال البشرة من غير أي تكتل أو مظهر بودري.',
  },
  {
    id: 'rev-8',
    customerName: 'Sofia Rossi',
    location: 'Milan',
    rating: 5,
    productBought: 'Crystal Honey Gloss',
    quote: 'Glass-like sheen without heavy fragrance. Looks effortless worn solo or layered over rose lip liner.',
  },
];
