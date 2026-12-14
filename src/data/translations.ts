export type Language = 'en' | 'ar';

export function formatPrice(amount: number, lang: Language): string {
  const rounded = Math.round(amount);
  return lang === 'ar' ? `${rounded} ج.م` : `${rounded} EGP`;
}

export interface LocalizedProductCopy {
  name: string;
  categoryLabel: string;
  shadeName: string;
  finish: string;
  volume: string;
  description: string;
}

export interface LocalizedReviewCopy {
  customerName: string;
  location: string;
  productBought: string;
  quote: string;
}

export const UI_COPY: Record<
  Language,
  {
    brandName: string;
    nav: {
      home: string;
      products: string;
      reviews: string;
      contact: string;
    };
    header: {
      cart: string;
      openCartAria: (count: number) => string;
      toggleLangLabel: string;
      toggleLangAria: string;
      languageLabel: string;
      openMenuAria: string;
      closeMenuAria: string;
    };
    hero: {
      eyebrow: string;
      headline: string;
      subtitle: string;
      ctaPrimary: string;
      ctaSecondary: string;
      imageAlt: string;
    };
    products: {
      eyebrow: string;
      heading: string;
      subtitle: string;
      filterAria: string;
      allTab: (count: number) => string;
      lipGlossTab: (count: number) => string;
      blushTab: (count: number) => string;
      lipGlossHeading: string;
      lipGlossCount: (count: number) => string;
      blushHeading: string;
      blushCount: (count: number) => string;
      addToCart: string;
      soldOut: string;
      added: string;
      qtyGroupAria: (name: string) => string;
      decreaseQtyAria: (name: string) => string;
      increaseQtyAria: (name: string) => string;
      qtyInputAria: (name: string) => string;
    };
    reviews: {
      eyebrow: string;
      heading: string;
      subtitle: string;
      starsAria: (rating: number) => string;
    };
    cart: {
      title: string;
      checkoutTitle: string;
      itemsLabel: (count: number) => string;
      closeAria: string;
      backToBag: string;
      orderConfirmed: string;
      orderConfirmedDesc: (ref: string) => string;
      continueShopping: string;
      emptyTitle: string;
      emptyDesc: string;
      browseProducts: string;
      remove: string;
      removeAria: (name: string) => string;
      decreaseAria: (name: string) => string;
      increaseAria: (name: string) => string;
      subtotal: string;
      deliveryFeeLabel: string;
      deliveryFeePending: string;
      totalLabel: string;
      proceedToCheckout: string;
      customerSectionTitle: string;
      fullNameLabel: string;
      fullNamePlaceholder: string;
      phoneLabel: string;
      phonePlaceholder: string;
      shippingAreaLabel: string;
      shippingAreaPlaceholder: string;
      shippingAreaHelper: string;
      shippingAreaSelectedFee: (area: string, fee: string) => string;
      addressLabel: string;
      addressPlaceholder: string;
      notesLabel: string;
      notesPlaceholder: string;
      paymentSectionTitle: string;
      paymentMethods: {
        cod: {
          label: string;
          subtitle: string;
        };
        instapay: {
          label: string;
          subtitle: string;
          instructionTitle: string;
          handleLabel: string;
          handleValue: string;
          numberLabel: string;
          numberValue: string;
          note: string;
          senderLabel: string;
          senderPlaceholder: string;
          senderError: string;
        };
        vodafoneCash: {
          label: string;
          subtitle: string;
          instructionTitle: string;
          numberLabel: string;
          numberValue: string;
          note: string;
          senderLabel: string;
          senderPlaceholder: string;
          senderError: string;
        };
      };
      validationRequired: string;
      validationPhoneInvalid: string;
      orderFailed: string;
      outOfStock: string;
      sendingOrder: string;
      confirmOrder: (amount: string) => string;
      receiptCustomer: string;
      receiptPhone: string;
      receiptShippingArea: string;
      receiptAddress: string;
      receiptPayment: string;
      receiptTransferredFrom: string;
      receiptNotes: string;
    };
    footer: {
      summary: string;
      customerCare: string;
      navigationTitle: string;
      connectTitle: string;
      connectSubtitle: string;
      instagram: string;
      tiktok: string;
      facebook: string;
      whatsapp: string;
      copyright: (year: number) => string;
      tagline: string;
    };
  }
> = {
  en: {
    brandName: 'Flora Store',
    nav: {
      home: 'Home',
      products: 'Our products',
      reviews: 'Reviews',
      contact: 'Contact',
    },
    header: {
      cart: 'Cart',
      openCartAria: (count) => `Open shopping cart with ${count} item${count === 1 ? '' : 's'}`,
      toggleLangLabel: 'AR',
      toggleLangAria: 'Switch language to Arabic',
      languageLabel: 'Language',
      openMenuAria: 'Open navigation menu',
      closeMenuAria: 'Close navigation menu',
    },
    hero: {
      eyebrow: 'Flora Store · Botanical Beauty',
      headline: 'Soft Petal Radiance, Bottled for Every Day.',
      subtitle:
        'Discover cushiony botanical lip glosses and silky pressed blushes in curated baby-pink and deep rose shades designed to melt effortlessly into your skin.',
      ctaPrimary: 'Shop Our Products',
      ctaSecondary: 'Read Customer Reviews',
      imageAlt:
        'Flora Store rose-pink lip glosses and pressed blush compacts on white stone with fresh peony petals',
    },
    products: {
      eyebrow: 'Curated Collection',
      heading: 'Our products',
      subtitle:
        'High-shine botanical lip glosses and silky pressed blushes crafted in wearable baby-pink to deep berry tones.',
      filterAria: 'Filter products by category',
      allTab: (count) => `All (${count})`,
      lipGlossTab: (count) => `Lip Gloss (${count})`,
      blushTab: (count) => `Blush (${count})`,
      lipGlossHeading: 'Lip Gloss',
      lipGlossCount: (count) => `${count} luminous shades`,
      blushHeading: 'Blush',
      blushCount: (count) => `${count} silky compacts`,
      addToCart: 'Add to Cart',
      soldOut: 'Sold out',
      added: 'Added',
      qtyGroupAria: (name) => `Quantity for ${name}`,
      decreaseQtyAria: (name) => `Decrease quantity for ${name}`,
      increaseQtyAria: (name) => `Increase quantity for ${name}`,
      qtyInputAria: (name) => `Quantity number for ${name}`,
    },
    reviews: {
      eyebrow: 'Community Love',
      heading: 'Reviews',
      subtitle:
        'Real notes from customers wearing Flora Store glosses and blushes every day. Hover to pause.',
      starsAria: (rating) => `${rating} out of 5 stars`,
    },
    cart: {
      title: 'Your Bag',
      checkoutTitle: 'Checkout',
      itemsLabel: (count) => `(${count} ${count === 1 ? 'item' : 'items'})`,
      closeAria: 'Close shopping cart',
      backToBag: 'Back to Bag',
      orderConfirmed: 'Order Confirmed',
      orderConfirmedDesc: (ref) =>
        `Thank you for shopping with Flora Store. Order ${ref} has been received and is being prepared.`,
      continueShopping: 'Continue Shopping',
      emptyTitle: 'Your bag is empty',
      emptyDesc:
        'Explore our botanical lip glosses and silky pressed blushes to add your favorite shades.',
      browseProducts: 'Browse Products',
      remove: 'Remove',
      removeAria: (name) => `Remove ${name} from cart`,
      decreaseAria: (name) => `Decrease ${name} quantity`,
      increaseAria: (name) => `Increase ${name} quantity`,
      subtotal: 'Subtotal',
      deliveryFeeLabel: 'Delivery Fee',
      deliveryFeePending: 'Select area',
      totalLabel: 'Total',
      proceedToCheckout: 'Proceed to Checkout',
      customerSectionTitle: 'Customer & Delivery Details',
      fullNameLabel: 'Full Name',
      fullNamePlaceholder: 'e.g. Nourhan Ahmed',
      phoneLabel: 'Phone Number',
      phonePlaceholder: 'e.g. 010XXXXXXXX',
      shippingAreaLabel: 'Shipping Area',
      shippingAreaPlaceholder: 'Select delivery area',
      shippingAreaHelper: 'Select an area to calculate the delivery fee.',
      shippingAreaSelectedFee: (area, fee) => `Delivery fee for ${area}: ${fee}`,
      addressLabel: 'Street & Detailed Address',
      addressPlaceholder: 'Street, building, floor, apartment',
      notesLabel: 'Order Notes (Optional)',
      notesPlaceholder: 'Preferred delivery time or extra directions',
      paymentSectionTitle: 'Payment Method',
      paymentMethods: {
        cod: {
          label: 'Cash on Delivery',
          subtitle: 'Pay in cash when your order arrives',
        },
        instapay: {
          label: 'InstaPay',
          subtitle: 'Instant transfer via InstaPay IPA or phone',
          instructionTitle: 'InstaPay Transfer Details',
          handleLabel: 'InstaPay Handle',
          handleValue: '@florastore',
          numberLabel: 'Phone Number',
          numberValue: '010XXXXXXXX',
          note: 'Please transfer the total amount using the InstaPay handle or phone number above, then enter the phone number or IPA handle you transferred from.',
          senderLabel: 'Number / InstaPay Handle Transferred From',
          senderPlaceholder: 'e.g. 01012345678 or @yourhandle',
          senderError: 'Please enter a valid 11-digit Egyptian mobile number or InstaPay handle (e.g., 01012345678 or @yourhandle).',
        },
        vodafoneCash: {
          label: 'Vodafone Cash',
          subtitle: 'Pay directly via mobile wallet',
          instructionTitle: 'Vodafone Cash Transfer Details',
          numberLabel: 'Wallet Number',
          numberValue: '010XXXXXXXX',
          note: 'Please transfer the total amount to the wallet number above, then enter the mobile number you transferred from.',
          senderLabel: 'Wallet Number Transferred From',
          senderPlaceholder: 'e.g. 01012345678',
          senderError: 'Please enter a valid 11-digit Egyptian mobile number you transferred from (e.g., 01012345678).',
        },
      },
      validationRequired: 'Please enter your full name, mobile number, shipping area, and street address.',
      validationPhoneInvalid: 'Please enter a valid 11-digit Egyptian mobile number starting with 010, 011, 012, or 015 (e.g., 01012345678).',
      orderFailed: 'We could not send your order. Check your connection and try again.',
      outOfStock: 'Some items are no longer available in that quantity. Please update your bag.',
      sendingOrder: 'Sending your order...',
      confirmOrder: (amount) => `Place Order · ${amount}`,
      receiptCustomer: 'Customer',
      receiptPhone: 'Phone',
      receiptShippingArea: 'Shipping Area',
      receiptAddress: 'Delivery Address',
      receiptPayment: 'Payment Method',
      receiptTransferredFrom: 'Transferred From',
      receiptNotes: 'Notes',
    },
    footer: {
      summary:
        'Botanical-inspired beauty formulated with nourishing oils and petal-soft pigments. Designed to celebrate effortless radiance in every shade of pink.',
      customerCare: 'Customer Care: ',
      navigationTitle: 'Navigation',
      connectTitle: 'Connect With Us',
      connectSubtitle:
        'Follow shade drops, swatches, and daily rituals across our channels.',
      instagram: 'Instagram',
      tiktok: 'TikTok',
      facebook: 'Facebook',
      whatsapp: 'WhatsApp',
      copyright: (year) => `© ${year} Flora Store. All rights reserved.`,
      tagline: 'Cruelty-free · Vegan-friendly formulas',
    },
  },
  ar: {
    brandName: 'Flora Store',
    nav: {
      home: 'الرئيسية',
      products: 'منتجاتنا',
      reviews: 'التقييمات',
      contact: 'تواصل معنا',
    },
    header: {
      cart: 'السلة',
      openCartAria: (count) => `افتح سلة التسوق (${count} منتج)`,
      toggleLangLabel: 'EN',
      toggleLangAria: 'التبديل إلى اللغة الإنجليزية',
      languageLabel: 'اللغة',
      openMenuAria: 'فتح قائمة التنقل',
      closeMenuAria: 'إغلاق قائمة التنقل',
    },
    hero: {
      eyebrow: 'فلورا ستور · جمال نباتي ناعم',
      headline: 'إشراقة بتلات الورد الناعمة، في إطلالتك اليومية.',
      subtitle:
        'اكتشفي ملمعات الشفاه النباتية الغنية وبلاشر الخدود الحريري بدرجات الوردي الهادئ والتوتي العميق المصممة لتندمج بنعومة فائقة مع بشرتك.',
      ctaPrimary: 'تسوقي منتجاتنا',
      ctaSecondary: 'اقرئي آراء العميلات',
      imageAlt:
        'مجموعة ملمعات الشفاه الوردية وعلب البلاشر من فلورا ستور على حجر أبيض مع بتلات الفاوانيا',
    },
    products: {
      eyebrow: 'تشكيلة مختارة',
      heading: 'منتجاتنا',
      subtitle:
        'ملمعات شفاه بلمعان فائق وبلاشر مضغوط بقوام حريري بدرجات الوردي الفاتح والتوتي الغني.',
      filterAria: 'تصفية المنتجات حسب الفئة',
      allTab: (count) => `الكل (${count})`,
      lipGlossTab: (count) => `ليب جلوس (${count})`,
      blushTab: (count) => `بلاشر (${count})`,
      lipGlossHeading: 'ليب جلوس',
      lipGlossCount: (count) => `${count} درجات مضيئة`,
      blushHeading: 'بلاشر',
      blushCount: (count) => `${count} درجات حريرية`,
      addToCart: 'أضف إلى السلة',
      soldOut: 'نفدت الكمية',
      added: 'تمت الإضافة',
      qtyGroupAria: (name) => `الكمية لمنتج ${name}`,
      decreaseQtyAria: (name) => `تقليل كمية ${name}`,
      increaseQtyAria: (name) => `زيادة كمية ${name}`,
      qtyInputAria: (name) => `عدد القطع لمنتج ${name}`,
    },
    reviews: {
      eyebrow: 'حب عميلاتنا',
      heading: 'التقييمات',
      subtitle:
        'تجارب حقيقية من عميلات يستخدمن ملمعات وبلاشر فلورا ستور يومياً. مرري المؤشر للإيقاف.',
      starsAria: (rating) => `${rating} من أصل 5 نجوم`,
    },
    cart: {
      title: 'حقيبة التسوق',
      checkoutTitle: 'إتمام الطلب',
      itemsLabel: (count) => `(${count} ${count === 1 ? 'منتج' : 'منتجات'})`,
      closeAria: 'إغلاق حقيبة التسوق',
      backToBag: 'العودة إلى السلة',
      orderConfirmed: 'تم تأكيد الطلب',
      orderConfirmedDesc: (ref) =>
        `شكراً لتسوقك من فلورا ستور. تم استلام طلبك رقم ${ref} وجارٍ تجهيزه بكل عناية.`,
      continueShopping: 'متابعة التسوق',
      emptyTitle: 'حقيبة التسوق فارغة',
      emptyDesc:
        'تصفحي تشكيلة الليب جلوس والبلاشر الحريري لإضافة درجاتك المفضلة.',
      browseProducts: 'تصفح المنتجات',
      remove: 'حذف',
      removeAria: (name) => `حذف ${name} من السلة`,
      decreaseAria: (name) => `تقليل كمية ${name}`,
      increaseAria: (name) => `زيادة كمية ${name}`,
      subtotal: 'المجموع الفرعي',
      deliveryFeeLabel: 'رسوم التوصيل',
      deliveryFeePending: 'اختر المنطقة',
      totalLabel: 'الإجمالي النهائي',
      proceedToCheckout: 'المتابعة لإتمام الطلب',
      customerSectionTitle: 'بيانات العميلة والتوصيل',
      fullNameLabel: 'الاسم الكامل',
      fullNamePlaceholder: 'مثال: نورهان أحمد',
      phoneLabel: 'رقم الهاتف',
      phonePlaceholder: 'مثال: 010XXXXXXXX',
      shippingAreaLabel: 'منطقة التوصيل',
      shippingAreaPlaceholder: 'اختر منطقة التوصيل',
      shippingAreaHelper: 'اختاري المنطقة لحساب رسوم التوصيل تلقائياً.',
      shippingAreaSelectedFee: (area, fee) => `رسوم التوصيل إلى ${area}: ${fee}`,
      addressLabel: 'العنوان بالتفصيل',
      addressPlaceholder: 'الشارع، رقم المبنى، الدور، الشقة',
      notesLabel: 'ملاحظات إضافية (اختياري)',
      notesPlaceholder: 'ميعاد التسليم المفضل أو تفاصيل إضافية',
      paymentSectionTitle: 'طريقة الدفع',
      paymentMethods: {
        cod: {
          label: 'كاش عند الاستلام',
          subtitle: 'الدفع نقداً عند استلام الطلب',
        },
        instapay: {
          label: 'انستا باي',
          subtitle: 'تحويل فوري عبر حساب انستا باي أو رقم الهاتف',
          instructionTitle: 'بيانات التحويل عبر انستا باي',
          handleLabel: 'حساب انستا باي',
          handleValue: '@florastore',
          numberLabel: 'رقم الهاتف',
          numberValue: '010XXXXXXXX',
          note: 'يرجى تحويل المبلغ الإجمالي على الحساب أو الرقم أعلاه، ثم إدخال رقم الموبايل أو حساب انستا باي المحوّل منه.',
          senderLabel: 'الرقم / حساب انستا باي المحوّل منه',
          senderPlaceholder: 'مثال: 01012345678 أو @yourhandle',
          senderError: 'يرجى إدخال رقم موبايل مصري صحيح (11 رقماً) أو حساب انستا باي صحيح تم التحويل منه.',
        },
        vodafoneCash: {
          label: 'فودافون كاش',
          subtitle: 'الدفع مباشرة عبر محفظة فودافون كاش',
          instructionTitle: 'بيانات التحويل عبر فودافون كاش',
          numberLabel: 'رقم المحفظة',
          numberValue: '010XXXXXXXX',
          note: 'يرجى تحويل المبلغ الإجمالي على رقم المحفظة أعلاه، ثم إدخال رقم المحفظة المحوّل منها.',
          senderLabel: 'رقم المحفظة المحوّل منها',
          senderPlaceholder: 'مثال: 01012345678',
          senderError: 'يرجى إدخال رقم موبايل مصري صحيح (11 رقماً) يبدأ بـ 010 أو 011 أو 012 أو 015 تم التحويل منه.',
        },
      },
      validationRequired: 'يرجى إدخال الاسم الكامل ورقم الموبايل ومنطقة التوصيل والعنوان بالتفصيل.',
      validationPhoneInvalid: 'يرجى إدخال رقم موبايل مصري صحيح مكون من 11 رقماً يبدأ بـ 010 أو 011 أو 012 أو 015 (مثال: 01012345678).',
      orderFailed: 'الطلب ماتبعتش. اتأكدي من النت وجربي تاني.',
      outOfStock: 'بعض المنتجات مبقتش متاحة بالكمية دي. عدلي السلة.',
      sendingOrder: 'جاري إرسال الطلب...',
      confirmOrder: (amount) => `تأكيد الطلب · ${amount}`,
      receiptCustomer: 'الاسم',
      receiptPhone: 'رقم الهاتف',
      receiptShippingArea: 'منطقة التوصيل',
      receiptAddress: 'عنوان التوصيل',
      receiptPayment: 'طريقة الدفع',
      receiptTransferredFrom: 'محوّل من',
      receiptNotes: 'ملاحظات',
    },
    footer: {
      summary:
        'مستحضرات تجميل مستوحاة من الطبيعة بزيوت مغذية وألوان بتلات ناعمة، صُممت لإبراز إشراقة أنثوية طبيعية بكل درجات الوردي.',
      customerCare: 'خدمة العميلات: ',
      navigationTitle: 'روابط سريعة',
      connectTitle: 'تواصلي معنا',
      connectSubtitle:
        'تابعي أحدث الدرجات والإطلالات اليومية عبر منصاتنا الاجتماعية.',
      instagram: 'إنستغرام',
      tiktok: 'تيك توك',
      facebook: 'فيسبوك',
      whatsapp: 'واتساب',
      copyright: (year) => `© ${year} Flora Store. جميع الحقوق محفوظة.`,
      tagline: 'خالٍ من القسوة على الحيوانات · تركيبات نباتية',
    },
  },
};

export const PRODUCT_COPY_AR: Record<string, LocalizedProductCopy> = {
  'rose-petal-gloss': {
    name: 'جلوس بتلات الورد',
    categoryLabel: 'ليب جلوس',
    shadeName: 'وردي ناعم شفاف',
    finish: 'لمعان زجاجي',
    volume: '5.5 مل',
    description: 'ملمع شفاه غني بزيت ثمر الورد يمنح شفتيك لوناً وردياً رقيقاً ولمعاناً كالمرآة.',
  },
  'berry-dew-gloss': {
    name: 'جلوس ندى التوت',
    categoryLabel: 'ليب جلوس',
    shadeName: 'توتي برقوقي',
    finish: 'ندى شفاف',
    volume: '5.5 مل',
    description: 'صبغة توت مركزة في تركيبة زيتية نباتية خفيفة غير لزجة.',
  },
  'peach-nectar-gloss': {
    name: 'جلوس رحيق الخوخ',
    categoryLabel: 'ليب جلوس',
    shadeName: 'خوخي دافئ مشرق',
    finish: 'بريق مضيء',
    volume: '5.5 مل',
    description: 'لمسة رحيق الخوخ الدافئة ممزوجة بلآلئ شامبانيا فائقة النعومة.',
  },
  'velvet-mauve-gloss': {
    name: 'جلوس موف مخملي',
    categoryLabel: 'ليب جلوس',
    shadeName: 'وردي موف هادئ',
    finish: 'ساتان كريمي',
    volume: '5.5 مل',
    description: 'طلاء شفاه موف-وردي غني يحتضن الشفاه بترطيب الببتيدات الخفيف.',
  },
  'crystal-honey-gloss': {
    name: 'جلوس العسل الكريستالي',
    categoryLabel: 'ليب جلوس',
    shadeName: 'ذهبي وردي شفاف',
    finish: 'لمعان زجاجي صافي',
    volume: '5.5 مل',
    description: 'رحيق نباتي نقي غني بالجوجوبا وفيتامين E لترطيب ممتلئ وناعم.',
  },
  'cherry-glaze-gloss': {
    name: 'جلوس كرز لامع',
    categoryLabel: 'ليب جلوس',
    shadeName: 'وردي كرزي عميق',
    finish: 'لمعان مركز',
    volume: '5.5 مل',
    description: 'سيروم جلوس وردي-كرزي يمنح الشفاه توريداً ناعماً يدوم طويلاً.',
  },
  'peony-flush-blush': {
    name: 'بلاشر توريد الفاوانيا',
    categoryLabel: 'بلاشر',
    shadeName: 'وردي فاوانيا ناعم',
    finish: 'مات حريري ناعم',
    volume: '6.0 جم',
    description: 'بودرة ناعمة بلون بتلات الوردي تندمج بسلاسة لإطلالة صباحية منتعشة.',
  },
  'coral-bloom-blush': {
    name: 'بلاشر تفتح المرجان',
    categoryLabel: 'بلاشر',
    shadeName: 'وردي مرجاني مشرق',
    finish: 'إشراقة ساتان',
    volume: '6.0 جم',
    description: 'بلاشر مرجاني-وردي دافئ غني بزيت الكاميليا لإشراقة طبيعية من الداخل.',
  },
  'berry-kiss-blush': {
    name: 'بلاشر قبلة التوت',
    categoryLabel: 'بلاشر',
    shadeName: 'توتي مخملي عميق',
    finish: 'حجاب مخملي',
    volume: '6.0 جم',
    description: 'بلاشر مضغوط بلون توتي غني قابل للبناء والدمج بسهولة فائقة.',
  },
};

export const REVIEW_COPY_AR: Record<string, LocalizedReviewCopy> = {
  'rev-1': {
    customerName: 'نور الدين',
    location: 'القاهرة',
    productBought: 'جلوس بتلات الورد',
    quote: 'بدون أي لزوجة وأرق درجة وردي ناعم. يحافظ على لمعانه طوال الصباح دون أن يجفف شفتي.',
  },
  'rev-2': {
    customerName: 'ليلى منصور',
    location: 'دبي',
    productBought: 'بلاشر توريد الفاوانيا',
    quote: 'ملمسه كالحرير؛ تمريرة واحدة خفيفة تمنح الخدود توريداً طبيعياً دون أي تكتل.',
  },
  'rev-3': {
    customerName: 'هانا بروكس',
    location: 'لندن',
    productBought: 'جلوس ندى التوت',
    quote: 'ندى التوت يعطي أجمل لون توتي شفاف. أحتفظ بواحد في حقيبتي وآخر على طاولة التجميل.',
  },
  'rev-4': {
    customerName: 'سلمى حسن',
    location: 'الإسكندرية',
    productBought: 'بلاشر تفتح المرجان',
    quote: 'دافئ ومضيء وسهل الدمج بالأصابع أو الفرشاة. يتناغم بشكل رائع مع جلوس رحيق الخوخ.',
  },
  'rev-5': {
    customerName: 'كلير مورو',
    location: 'باريس',
    productBought: 'جلوس موف مخملي',
    quote: 'أخيراً جلوس وردي-موف بترطيب حقيقي. تبدو شفتاي أنعم بكثير حتى بعد زواله.',
  },
  'rev-6': {
    customerName: 'مايا تشين',
    location: 'تورونتو',
    productBought: 'جلوس كرز لامع',
    quote: 'لمعان وردي كرزي غني يضيء الوجه بالكامل في ثوانٍ معدودة، والتغليف في غاية الأناقة.',
  },
  'rev-7': {
    customerName: 'ياسمين كريم',
    location: 'الرياض',
    productBought: 'بلاشر قبلة التوت',
    quote: 'لمسة صغيرة من قبلة التوت تكفي لمنح البشرة لوناً مخملياً مشرقاً يدوم حتى المساء.',
  },
  'rev-8': {
    customerName: 'صوفيا روسي',
    location: 'ميلانو',
    productBought: 'جلوس العسل الكريستالي',
    quote: 'لمعان زجاجي رائع دون عطور ثقيلة. مثالي بمفرده أو فوق محدد الشفاه الوردي.',
  },
};
