// نصوص لوحة التحكم
const TEXT = {
  en: {
    newCategory: '+ New category', categoryEn: 'Category name (English)', categoryAr: 'Category name (Arabic)',
    changePassword: 'Change password', newPassword: 'New password (8+ characters)', passwordChanged: 'Password changed ✓', searchOrders: 'Search by order number, name or phone', allStatuses: 'All statuses', addProduct: '+ Add product', product: 'Product', edit: 'Edit', cancel: 'Cancel', nameEn: 'Name (English)', nameAr: 'Name (Arabic)', category: 'Category', price: 'Price (EGP)', stock: 'Stock', volume: 'Size', shadeEn: 'Shade (English)', shadeAr: 'Shade (Arabic)', finishEn: 'Finish (English)', finishAr: 'Finish (Arabic)', descEn: 'Description (English)', descAr: 'Description (Arabic)', color: 'Shade color', image: 'Product image', hidden: 'Hidden', lowStock: 'Low stock', soldOut: 'Sold out', todayOrders: "Today's orders", newOrders: 'New orders', sales: 'Sales (not cancelled)', whatsapp: 'WhatsApp', saving: 'Saving...',
    email: 'Email', password: 'Password', signIn: 'Sign in', dashboard: 'Dashboard',
    refresh: 'Refresh', logout: 'Log out', orders: 'Orders', products: 'Products',
    visible: 'Visible', save: 'Save', saved: 'Saved ✓', loading: 'Loading...', noOrders: 'No orders yet.',
    total: 'Total', delivery: 'delivery', payment: 'Payment', from: 'sent from', notes: 'Notes', egp: 'EGP',
    badLogin: 'Wrong email or password.', expired: 'Your session expired. Sign in again.',
    notSaved: 'Not saved. Check that this account is an admin.', badPrice: 'Enter a valid price.', error: 'Something went wrong',
    status: { new: 'New', confirmed: 'Confirmed', shipped: 'Shipped', delivered: 'Delivered', cancelled: 'Cancelled' },
    pay: { cod: 'Cash on delivery', instapay: 'InstaPay', 'vodafone-cash': 'Vodafone Cash' },
    areas: { 'port-said': 'Port Said', 'port-fouad': 'Port Fouad' },
  },
  ar: {
    newCategory: '+ قسم جديد', categoryEn: 'اسم القسم بالإنجليزي', categoryAr: 'اسم القسم بالعربي',
    changePassword: 'تغيير الباسورد', newPassword: 'الباسورد الجديد (8 حروف على الأقل)', passwordChanged: 'الباسورد اتغير ✓', searchOrders: 'ابحثي برقم الطلب أو الاسم أو الموبايل', allStatuses: 'كل الحالات', addProduct: '+ إضافة منتج', product: 'المنتج', edit: 'تعديل', cancel: 'إلغاء', nameEn: 'الاسم بالإنجليزي', nameAr: 'الاسم بالعربي', category: 'القسم', price: 'السعر (ج)', stock: 'المخزون', volume: 'الحجم', shadeEn: 'الدرجة بالإنجليزي', shadeAr: 'الدرجة بالعربي', finishEn: 'اللمسة بالإنجليزي', finishAr: 'اللمسة بالعربي', descEn: 'الوصف بالإنجليزي', descAr: 'الوصف بالعربي', color: 'لون الدرجة', image: 'صورة المنتج', hidden: 'مخفي', lowStock: 'مخزون قليل', soldOut: 'نفدت الكمية', todayOrders: 'طلبات النهارده', newOrders: 'طلبات جديدة', sales: 'المبيعات (بدون الملغي)', whatsapp: 'واتساب', saving: 'جاري الحفظ...',
    email: 'الإيميل', password: 'الباسورد', signIn: 'دخول', dashboard: 'لوحة التحكم',
    refresh: 'تحديث', logout: 'خروج', orders: 'الطلبات', products: 'المنتجات',
    visible: 'ظاهر', save: 'حفظ', saved: 'اتحفظ ✓', loading: 'جاري التحميل...', noOrders: 'مفيش طلبات لسه.',
    total: 'الإجمالي', delivery: 'توصيل', payment: 'الدفع', from: 'محوّل من', notes: 'ملاحظات', egp: 'ج',
    badLogin: 'الإيميل أو الباسورد غلط.', expired: 'الجلسة انتهت، ادخلي تاني.',
    notSaved: 'التعديل ماتحفظش. اتأكدي إن الحساب أدمن.', badPrice: 'اكتبي سعر صحيح.', error: 'حصل خطأ',
    status: { new: 'جديد', confirmed: 'اتأكد', shipped: 'اتشحن', delivered: 'اتسلم', cancelled: 'اتلغى' },
    pay: { cod: 'عند الاستلام', instapay: 'InstaPay', 'vodafone-cash': 'Vodafone Cash' },
    areas: { 'port-said': 'بورسعيد', 'port-fouad': 'بورفؤاد' },
  },
};
