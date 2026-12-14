// المنتجات: العرض والإضافة والتعديل ورفع الصور
const FIELDS = ['name', 'name_ar', 'category', 'shade', 'shade_ar', 'finish', 'finish_ar', 'volume', 'description', 'description_ar', 'color'];
let editing = null;

const fetchProducts = () => api('/rest/v1/products?select=*&order=position,name');

const fetchCategories = () => api('/rest/v1/categories?select=*&order=position,name');

function fillCategories(selected) {
  const select = $('categorySelect');
  select.replaceChildren(
    ...categories.map((c) => new Option((lang === 'ar' && c.name_ar) || c.name, c.id)),
    new Option(t('newCategory'), '__new'),
  );
  if (selected) select.value = selected;
  toggleNewCategory();
}

function toggleNewCategory() {
  const isNew = $('categorySelect').value === '__new';
  document.querySelectorAll('.newCategory').forEach((label) => {
    label.hidden = !isNew;
    label.querySelector('input').required = isNew;
  });
}

async function addCategory(name, nameAr) {
  if (name.length < 2 || nameAr.length < 2) throw new Error(t('categoryEn') + ' / ' + t('categoryAr'));
  const id = 'cat-' + Date.now().toString(36);
  await save('/rest/v1/categories', { id, name, name_ar: nameAr }, 'POST');
  categories = await fetchCategories();
  fillCategories(id);
}

function renderProducts() {
  $('products').replaceChildren(...products.map((p) => {
    const card = el('article', undefined, 'card product');
    let picture;
    if (p.image_url) {
      picture = el('img');
      picture.src = p.image_url;
      picture.alt = '';
    } else {
      picture = el('span', undefined, 'noimg');
      picture.style.background = p.color;
    }
    const info = el('div', undefined, 'info');
    info.append(
      el('strong', (lang === 'ar' && p.name_ar) || p.name),
      el('p', `${p.price} ${t('egp')} · ${t('stock')}: ${p.stock}`),
    );
    if (!p.active) info.append(el('span', t('hidden'), 'badge'));
    else if (p.stock === 0) info.append(el('span', t('soldOut'), 'badge warn'));
    else if (p.stock <= 5) info.append(el('span', t('lowStock'), 'badge warn'));
    const edit = el('button', t('edit'));
    edit.onclick = () => openProduct(p);
    card.append(picture, info, edit);
    return card;
  }));
}

function openProduct(product = null) {
  editing = product;
  const form = $('productForm');
  form.reset();
  form.querySelector('.formMsg').textContent = '';
  fillCategories(product?.category);
  if (product) {
    for (const key of [...FIELDS, 'price', 'stock']) form.elements[key].value = product[key];
    form.elements.active.checked = product.active;
  }
  $('productDialog').showModal();
}

// بيصغر الصورة قبل الرفع عشان الموقع يفضل سريع
async function uploadImage(file) {
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, 900 / Math.max(bitmap.width, bitmap.height));
  const canvas = el('canvas');
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  const context = canvas.getContext('2d');
  context.fillStyle = '#fff';
  context.fillRect(0, 0, canvas.width, canvas.height);
  context.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  const blob = await new Promise((resolve) => canvas.toBlob(resolve, 'image/jpeg', 0.82));
  const name = `${Date.now()}.jpg`;
  await api('/storage/v1/object/products/' + name, { method: 'POST', body: blob, headers: { 'Content-Type': 'image/jpeg' } });
  return `${URL_BASE}/storage/v1/object/public/products/${name}`;
}

async function submitProduct(event) {
  event.preventDefault();
  const form = $('productForm');
  const button = form.querySelector('.primary');
  const message = form.querySelector('.formMsg');
  button.disabled = true;
  message.textContent = t('saving');
  try {
    if (form.elements.category.value === '__new') {
      await addCategory(form.elements.cat_name.value.trim(), form.elements.cat_name_ar.value.trim());
    }
    const body = {};
    for (const key of FIELDS) body[key] = form.elements[key].value.trim();
    body.price = Number(form.elements.price.value);
    body.active = form.elements.active.checked;
    // المخزون بيتبعت بس لو اتغير، عشان ميمسحش خصم طلب جديد
    const stock = Number(form.elements.stock.value);
    if (!editing || stock !== editing.stock) body.stock = stock;
    const file = form.elements.file.files[0];
    if (file) body.image_url = await uploadImage(file);

    if (editing) {
      await save('/rest/v1/products?id=eq.' + encodeURIComponent(editing.id), body);
    } else {
      body.id = `${body.category}-${Date.now().toString(36)}`;
      await save('/rest/v1/products', body, 'POST');
    }
    $('productDialog').close();
    products = await fetchProducts();
    renderProducts();
    renderStats();
  } catch (error) {
    message.textContent = error.message;
  } finally {
    button.disabled = false;
  }
}
