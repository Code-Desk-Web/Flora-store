// الأساس: الاتصال، تسجيل الدخول، اللغة والتنقل
// المفتاح publishable، والحماية من صلاحيات قاعدة البيانات
const URL_BASE = 'https://rrppqalttnzebbtndcwm.supabase.co';
const KEY = 'sb_publishable_TBZseZeuRd_xBPga3qsneQ_3tg0pls1';

const $ = (id) => document.getElementById(id);
let token = sessionStorage.getItem('flora-admin');
let lang = 'en';
try { lang = localStorage.getItem('flora-admin-lang') === 'ar' ? 'ar' : 'en'; } catch {}
const t = (key) => TEXT[lang][key];
let orders = [];
let products = [];
let categories = [];
let msgTimer;

// العناصر بتتعمل بـ textContent عشان بيانات العميلة متتنفذش ككود
function el(tag, text, className) {
  const node = document.createElement(tag);
  if (text !== undefined) node.textContent = text;
  if (className) node.className = className;
  return node;
}

function notify(text) {
  clearTimeout(msgTimer);
  $('msg').textContent = text;
  msgTimer = setTimeout(() => { $('msg').textContent = ''; }, 4000);
}
const report = (error) => notify(error.message);

async function api(path, { headers, ...options } = {}) {
  const res = await fetch(URL_BASE + path, {
    ...options,
    headers: {
      apikey: KEY,
      'Content-Type': 'application/json',
      Prefer: 'return=representation',
      ...(token ? { Authorization: 'Bearer ' + token } : {}),
      ...headers,
    },
  });
  if (res.status === 401) {
    logout();
    throw new Error(t('expired'));
  }
  if (!res.ok) throw new Error(t('error') + ': ' + res.status + ' ' + (await res.text()));
  return res.json();
}

async function save(path, body, method = 'PATCH') {
  const rows = await api(path, { method, body: JSON.stringify(body) });
  if (Array.isArray(rows) && !rows.length) throw new Error(t('notSaved'));
  notify(t('saved'));
}

function renderStats() {
  renderReports();
  const today = new Date().toDateString();
  const valid = orders.filter((o) => o.status !== 'cancelled');
  const values = [
    ['todayOrders', valid.filter((o) => new Date(o.created_at).toDateString() === today).length],
    ['newOrders', orders.filter((o) => o.status === 'new').length],
    ['sales', valid.reduce((sum, o) => sum + o.total, 0) + ' ' + t('egp')],
    ['lowStock', products.filter((p) => p.active && p.stock <= 5).length],
  ];
  $('stats').replaceChildren(...values.map(([key, value]) => {
    const box = el('div', undefined, 'stat');
    box.append(el('span', t(key)), el('strong', value));
    return box;
  }));
}

async function loadAll() {
  $('login').hidden = true;
  $('panel').hidden = false;
  notify(t('loading'));
  try {
    [orders, products, categories] = await Promise.all([fetchOrders(), fetchProducts(), fetchCategories()]);
    renderOrders();
    renderProducts();
    renderStats();
    $('msg').textContent = '';
  } catch (error) {
    report(error);
  }
}

// تحديث الطلبات والمخزون كل 30 ثانية
async function autoRefresh() {
  if (!token || document.hidden || document.activeElement?.tagName === 'SELECT') return;
  try {
    [orders, products] = await Promise.all([fetchOrders(), fetchProducts()]);
    renderOrders();
    renderProducts();
    renderStats();
  } catch (error) {
    report(error);
  }
}

function logout() {
  token = null;
  sessionStorage.removeItem('flora-admin');
  orders = [];
  products = [];
  document.querySelectorAll('dialog[open]').forEach((d) => d.close());
  $('login').hidden = false;
  $('panel').hidden = true;
  $('orders').replaceChildren();
  $('products').replaceChildren();
}

function applyLang() {
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  document.querySelectorAll('[data-t]').forEach((n) => { n.textContent = t(n.dataset.t); });
  document.querySelectorAll('[data-ph]').forEach((n) => { n.placeholder = t(n.dataset.ph); });
  document.querySelectorAll('.lang').forEach((n) => { n.textContent = lang === 'en' ? 'عربي' : 'English'; });
  const current = $('filter').value;
  $('filter').replaceChildren(new Option(t('allStatuses'), ''), ...Object.entries(t('status')).map(([v, l]) => new Option(l, v)));
  $('filter').value = current;
}

function showTab(name) {
  $('ordersView').hidden = name !== 'orders';
  $('productsView').hidden = name !== 'products';
  $('reportsView').hidden = name !== 'reports';
  $('tabOrders').classList.toggle('active', name === 'orders');
  $('tabProducts').classList.toggle('active', name === 'products');
  $('tabReports').classList.toggle('active', name === 'reports');
}

function start() {
  $('login').onsubmit = async (event) => {
    event.preventDefault();
    try {
      const res = await fetch(URL_BASE + '/auth/v1/token?grant_type=password', {
        method: 'POST',
        headers: { apikey: KEY, 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: $('email').value.trim(), password: $('password').value }),
      });
      if (!res.ok) throw new Error(t('badLogin'));
      token = (await res.json()).access_token;
      sessionStorage.setItem('flora-admin', token);
      $('password').value = '';
      loadAll();
    } catch (error) {
      report(error);
    }
  };

  document.querySelectorAll('.lang').forEach((button) => {
    button.onclick = () => {
      lang = lang === 'en' ? 'ar' : 'en';
      try { localStorage.setItem('flora-admin-lang', lang); } catch {}
      applyLang();
      if (token) { renderOrders(); renderProducts(); renderStats(); }
    };
  });

  document.querySelectorAll('[data-close]').forEach((b) => { b.onclick = () => b.closest('dialog').close(); });
  $('tabOrders').onclick = () => showTab('orders');
  $('tabProducts').onclick = () => showTab('products');
  $('tabReports').onclick = () => showTab('reports');
  $('refresh').onclick = loadAll;
  $('logout').onclick = logout;
  $('search').oninput = renderOrders;
  $('filter').onchange = renderOrders;
  $('addProduct').onclick = () => openProduct();
  $('productForm').onsubmit = submitProduct;

  $('openPassword').onclick = () => {
    $('passwordForm').reset();
    $('passwordForm').querySelector('.formMsg').textContent = '';
    $('passwordDialog').showModal();
  };
  $('passwordForm').onsubmit = async (event) => {
    event.preventDefault();
    const form = event.target;
    try {
      await api('/auth/v1/user', { method: 'PUT', body: JSON.stringify({ password: form.elements.password.value }) });
      $('passwordDialog').close();
      notify(t('passwordChanged'));
    } catch (error) {
      form.querySelector('.formMsg').textContent = error.message;
    }
  };

  $('categorySelect').onchange = toggleNewCategory;
  setInterval(autoRefresh, 30000);

  applyLang();
  if (token) loadAll();
}
