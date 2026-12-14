import { CATEGORIES, Category, PRODUCTS, ProductCategory } from '../data/storeData';
import { PRODUCT_COPY_AR } from '../data/translations';
import { SUPABASE_KEY, SUPABASE_URL } from './supabase';

interface ProductRow {
  id: string; name: string; name_ar: string; category: ProductCategory;
  shade: string; shade_ar: string; finish: string; finish_ar: string; volume: string;
  description: string; description_ar: string; color: string; image_url: string;
  price: number; stock: number;
}

// المنتجات بتيجي من قاعدة البيانات. لو الاتصال فشل، الموقع يفتح بالمنتجات اللي في الكود
export async function syncProducts(): Promise<void> {
  try {
    const categoryResponse = await fetch(
      `${SUPABASE_URL}/rest/v1/categories?select=id,name,name_ar&order=position,name`,
      { headers: { apikey: SUPABASE_KEY }, signal: AbortSignal.timeout(4000) },
    );
    if (categoryResponse.ok) {
      const categories: Category[] = await categoryResponse.json();
      if (categories.length) CATEGORIES.splice(0, CATEGORIES.length, ...categories);
    }

    const response = await fetch(
      `${SUPABASE_URL}/rest/v1/products?select=*&active=eq.true&order=position,name`,
      { headers: { apikey: SUPABASE_KEY }, signal: AbortSignal.timeout(4000) },
    );
    if (!response.ok) return;
    const rows: ProductRow[] = await response.json();
    if (rows.length && rows[0].stock === undefined) return;

    PRODUCTS.splice(0, PRODUCTS.length, ...rows.map((row) => {
      const blush = row.category === 'blush';
      const category = CATEGORIES.find((c) => c.id === row.category);
      PRODUCT_COPY_AR[row.id] = {
        name: row.name_ar || row.name,
        categoryLabel: category?.name_ar ?? row.category,
        shadeName: row.shade_ar || row.shade,
        finish: row.finish_ar || row.finish,
        volume: row.volume.replace('ml', 'مل').replace(/g$/, 'جم'),
        description: row.description_ar || row.description,
      };
      return {
        id: row.id,
        name: row.name,
        category: row.category,
        categoryLabel: category?.name ?? row.category,
        shadeName: row.shade,
        shadeColor: row.color,
        secondaryColor: row.color,
        finish: row.finish,
        volume: row.volume,
        price: row.price,
        description: row.description,
        imageUrl: row.image_url || undefined,
        artworkVariant: blush ? ('compact' as const) : ('tube' as const),
        stock: row.stock,
      };
    }));
  } catch (error) {
    console.error(error);
  }
}
