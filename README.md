# Flora Store

متجر إلكتروني للميكب (ليب جلوس وبلاشر)، عربي وإنجليزي. React + Vite + Tailwind، وقاعدة البيانات Supabase.

## التشغيل
    npm install --legacy-peer-deps   (أول مرة بس)
    npm run dev

- الموقع: http://localhost:3000
- لوحة التحكم: http://localhost:3000/admin/index.html

## تنظيم الملفات
- `src/components/` أجزاء الموقع
- `src/data/` المنتجات والنصوص
- `src/lib/` الاتصال بـ Supabase ومزامنة الأسعار
- `public/images/` الصور
- `public/admin/` لوحة التحكم (HTML وCSS وJS)

## قاعدة البيانات
`flora-database.sql` ثم `flora-admin.sql` ثم `flora-upgrade.sql` في SQL Editor، كل واحد مرة.

## لوحة التحكم
ملخص المبيعات، الطلبات (بحث وفلترة وحالة وواتساب)، المنتجات (إضافة وتعديل وصور ومخزون)، تغيير الباسورد، عربي وإنجليزي.

## لسه
- حماية من الطلبات الوهمية
- النشر على Netlify
- تعديل مناطق التوصيل من اللوحة
- حسابات العملاء (بعدين)
- الأسعار والآراء وأرقام المحافظ تجريبية
