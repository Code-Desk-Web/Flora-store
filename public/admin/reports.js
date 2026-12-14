// التقارير الشهرية: محسوبة من الطلبات
function renderReports() {
  const months = new Map();
  for (const o of orders) {
    const date = new Date(o.created_at);
    const key = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
    const m = months.get(key) || { date, count: 0, cancelled: 0, products: 0, delivery: 0 };
    if (o.status === 'cancelled') m.cancelled += 1;
    else {
      m.count += 1;
      m.products += o.total - o.delivery_fee;
      m.delivery += o.delivery_fee;
    }
    months.set(key, m);
  }

  const cards = [...months.keys()].sort().reverse().map((key) => {
    const m = months.get(key);
    const card = el('article', undefined, 'card');
    const title = m.date.toLocaleDateString(lang === 'ar' ? 'ar-EG' : 'en-GB', { month: 'long', year: 'numeric' });
    card.append(
      el('strong', title),
      el('p', `${t('orders')}: ${m.count}`),
      el('p', `${t('cancelledOrders')}: ${m.cancelled}`),
      el('p', `${t('productSales')}: ${m.products} ${t('egp')}`),
      el('p', `${t('deliveryFees')}: ${m.delivery} ${t('egp')}`),
      el('strong', `${t('total')}: ${m.products + m.delivery} ${t('egp')}`),
    );
    return card;
  });

  $('reports').replaceChildren(...cards);
  if (!cards.length) $('reports').append(el('p', t('noOrders')));
}
