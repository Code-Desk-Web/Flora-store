// الاتصال بـ Supabase. المفتاح ده publishable، ومعمول إنه يتحط في الموقع
export const SUPABASE_URL = 'https://rrppqalttnzebbtndcwm.supabase.co';
export const SUPABASE_KEY = 'sb_publishable_TBZseZeuRd_xBPga3qsneQ_3tg0pls1';

export interface NewOrder {
  fullName: string;
  phone: string;
  areaId: string;
  address: string;
  notes: string;
  paymentMethod: 'cod' | 'instapay' | 'vodafone-cash';
  senderAccount: string;
  items: { id: string; quantity: number }[];
}

// بيحفظ الطلب ويرجع رقمه. السعر والإجمالي بيتحسبوا في قاعدة البيانات
export async function placeOrder(order: NewOrder): Promise<number> {
  const response = await fetch(`${SUPABASE_URL}/rest/v1/rpc/place_order`, {
    method: 'POST',
    headers: { apikey: SUPABASE_KEY, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      p_full_name: order.fullName,
      p_phone: order.phone,
      p_area_id: order.areaId,
      p_address: order.address,
      p_notes: order.notes,
      p_payment_method: order.paymentMethod,
      p_sender_account: order.senderAccount || null,
      p_items: order.items,
    }),
  });

  if (!response.ok) {
    throw new Error(`Order failed: ${response.status} ${await response.text()}`);
  }
  return response.json();
}
