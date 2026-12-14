// الطلبات: العرض والبحث والفلترة وتغيير الحالة
// بيجيب كل الطلبات على دفعات، عشان التقارير تبقى كاملة
async function fetchOrders() {
  const all = [];
  for (;;) {
    const page = await api(`/rest/v1/orders?select=*,order_items(quantity,unit_price,products(name,name_ar))&order=created_at.desc&limit=1000&offset=${all.length}`);
    all.push(...page);
    if (page.length < 1000) return all;
  }
}

function renderOrders() {
  const query = $('search').value.trim().toLowerCase();
  const status = $('filter').value;
  const list = orders.filter((o) =>
    (!status || o.status === status) &&
    (!query || `fl-${o.id} ${o.full_name} ${o.phone}`.toLowerCase().includes(query)));

  $('orders').replaceChildren(...list.map(orderCard));
  if (!list.length) $('orders').append(el('p', t('noOrders')));
}

function orderCard(o) {
  const card = el('article', undefined, 'card');
  const top = el('div', undefined, 'row');
  const select = el('select');
  for (const [value, label] of Object.entries(t('status'))) select.add(new Option(label, value));
  select.value = o.status;
  select.onchange = async () => {
    try {
      await save('/rest/v1/orders?id=eq.' + o.id, { status: select.value });
      o.status = select.value;
      products = await fetchProducts();
      renderOrders();
      renderProducts();
      renderStats();
    } catch (error) {
      select.value = o.status;
      report(error);
    }
  };
  top.append(el('strong', 'FL-' + o.id), select);

  const whatsapp = el('a', t('whatsapp'), 'button');
  whatsapp.href = 'https://wa.me/2' + o.phone;
  whatsapp.target = '_blank';
  whatsapp.rel = 'noopener';

  const bottom = el('div', undefined, 'row');
  bottom.append(el('strong', `${t('total')}: ${o.total} ${t('egp')} (${t('delivery')} ${o.delivery_fee})`), whatsapp);

  card.append(
    top,
    el('p', new Date(o.created_at).toLocaleString(lang === 'ar' ? 'ar-EG' : 'en-GB')),
    el('p', `${o.full_name} · ${o.phone}`),
    el('p', `${t('areas')[o.area_id] || o.area_id} · ${o.address}`),
    ...o.order_items.map((i) =>
      el('p', `• ${(lang === 'ar' && i.products.name_ar) || i.products.name} × ${i.quantity} = ${i.quantity * i.unit_price} ${t('egp')}`)),
    el('p', `${t('payment')}: ${t('pay')[o.payment_method]}${o.sender_account ? ' · ' + t('from') + ' ' + o.sender_account : ''}`),
    el('p', o.notes ? t('notes') + ': ' + o.notes : ''),
    bottom,
  );
  return card;
}
