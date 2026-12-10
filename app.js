/* ============================================================
   MEMOL — Application Logic
   ============================================================ */

(function() {
'use strict';

// ============================================================
// CONSTANTS
// ============================================================
const STORAGE_KEYS = {
  USERS: 'memol_users_v1',
  SESSION: 'memol_session_v1',
  PRODUCTS: 'memol_products_v1',
  CART: 'memol_cart_v1',
  CONTENT: 'memol_content_v1',
  ORDERS: 'memol_orders_v1'
};

const DEFAULT_ADMIN = {
  username: 'admin',
  password: 'memol2026',
  isAdmin: true
};

const CATEGORY_LABELS = {
  classic: 'کلاسیک',
  floral: 'گلی',
  woody: 'چوبی',
  limited: 'ویژه'
};

const DEFAULT_CONTENT = {
  'nav-brand': 'memol',
  'nav-home': 'خانه',
  'nav-products': 'محصولات',
  'nav-about': 'درباره ما',
  'nav-process': 'ساخت',
  'nav-testimonials': 'نظرات',
  'hero-badge': '✦ کالکشن جدید ۲۰۲۶',
  'hero-title-1': 'روشنایی را',
  'hero-title-2': 'دوباره کشف کن',
  'hero-subtitle': 'شمع‌های دست‌ساز با موم طبیعی، رایحه‌های نادر و طراحی مینیمال. برای لحظه‌هایی که می‌خواهی بایستی، نفس بکشی و در نور غرق شوی.',
  'hero-cta-1': 'مشاهده کالکشن',
  'hero-cta-2': 'داستان ما',
  'products-label': '✦ ویترین',
  'products-title': 'کالکشن شمع‌ها',
  'products-subtitle': 'هر شمع، یک داستان ناتمام از نور و سکوت.',
  'about-label': '✦ فلسفه ما',
  'about-title': 'از موم تا نور',
  'about-p1': 'ما باور داریم که یک شمع فقط یک شیء نیست؛ یک تجربه است. تجربه‌ی سکوت، گرما و حضور. هر شمع memol با دست ریخته می‌شود، با موم سویا و پنبه‌ی خالص، بدون افزودنی‌های مضر.',
  'about-p2': 'رایحه‌های ما از اسانس‌های طبیعی و الهام‌گرفته از خاطرات ساخته می‌شوند: بوی باران روی چوب، عطر گل یاس در شب، یا گرمای چای دارجیلینگ.',
  'about-stat-1-num': '۱۰۰٪',
  'about-stat-1-label': 'موم طبیعی',
  'about-stat-2-num': '۴۰+',
  'about-stat-2-label': 'ساعت سوخت',
  'about-stat-3-num': 'دست‌ساز',
  'about-stat-3-label': 'در ایران',
  'process-label': '✦ فرآیند',
  'process-title': 'چگونه ساخته می‌شود',
  'process-subtitle': 'از انتخاب موم تا لحظه‌ای که شعله روشن می‌شود.',
  'process-1-title': 'انتخاب موم',
  'process-1-desc': 'موم سویای خالص، سازگار با محیط زیست و بدون سموم.',
  'process-2-title': 'ترکیب رایحه',
  'process-2-desc': 'اسانس‌های طبیعی با نسبت‌های دقیق برای ماندگاری بیشتر.',
  'process-3-title': 'ریختن دستی',
  'process-3-desc': 'هر شمع به صورت دستی در ظرف شیشه‌ای ریخته می‌شود.',
  'process-4-title': 'استراحت و بسته‌بندی',
  'process-4-desc': '۲۴ ساعت استراحت برای رسیدن کامل رایحه و بسته‌بندی لوکس.',
  'testimonials-label': '✦ نظرات',
  'testimonials-title': 'آن‌ها چه می‌گویند',
  'testimonials-subtitle': 'تجربه‌ی کسانی که با memol لحظه‌هایشان را روشن‌تر کرده‌اند.',
  'test-1-text': '«بوی شمع "شب دارجیلینگ" دقیقاً مثل یک فنجان چای گرم در شب بارانی است. کیفیت واقعاً بالاست.»',
  'test-1-author': '— سارا، تهران',
  'test-2-text': '«شمع‌ها تا آخرین لحظه بوی یکسانی دارند. برخلاف خیلی از برندها که بعد از نیم ساعت رایحه از بین می‌رود.»',
  'test-2-author': '— مریم، اصفهان',
  'test-3-text': '«بسته‌بندی فوق‌العاده لوکس بود. برای هدیه دادن انتخاب اولم شده.»',
  'test-3-author': '— علی، شیراز',
  'footer-brand': 'memol.',
  'footer-copy': '© ۲۰۲۶ memol. تمامی حقوق محفوظ است.'
};

const DEFAULT_PRODUCTS = [
  { id: 'seed-1', name: 'شمع دارجیلینگ', price: 380000, category: 'woody', description: 'رایحه چای سیاه دارجیلینگ با نت‌های چوبی و کمی مرکبات.', image: null },
  { id: 'seed-2', name: 'شمع یاس شب', price: 420000, category: 'floral', description: 'عطر گل یاس سفید در شب تابستان. آرام‌بخش.', image: null },
  { id: 'seed-3', name: 'شمع چوب صندل', price: 350000, category: 'woody', description: 'چوب صندل خالص با نت‌های گرم و زمینی.', image: null },
  { id: 'seed-4', name: 'شمع کلاسیک وانیل', price: 290000, category: 'classic', description: 'وانیل ماداگاسکار با شیرینی ملایم.', image: null },
  { id: 'seed-5', name: 'شمع محدود عود', price: 680000, category: 'limited', description: 'عود هندی خالص در تعداد محدود. رایحه‌ای عمیق.', image: null },
  { id: 'seed-6', name: 'شمع رز دمشقی', price: 460000, category: 'floral', description: 'گل رز دمشقی تازه با رایحه‌ای شیرین و عاشقانه.', image: null }
];

// ============================================================
// STATE
// ============================================================
const State = {
  products: [],
  cart: [],
  users: [],
  currentUser: null,
  content: {},
  orders: [],
  currentFilter: 'all',
  currentSearch: '',
  editingProductId: null,
  uploadImageData: null,
  pendingConfirm: null,
  pendingContentSave: {}
};

// ============================================================
// UTILITIES
// ============================================================
function uid() {
  return 'p_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 8);
}

function escapeHTML(str) {
  return String(str == null ? '' : str).replace(/[&<>"']/g, m => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[m]));
}

function formatPrice(num) {
  return (Number(num) || 0).toLocaleString('fa-IR') + ' تومان';
}

function hashPassword(pw) {
  let hash = 5381;
  for (let i = 0; i < pw.length; i++) {
    hash = ((hash << 5) + hash) + pw.charCodeAt(i);
    hash = hash & hash;
  }
  return hash.toString(36);
}

// ============================================================
// TOAST
// ============================================================
let toastTimer = null;
function showToast(message, type = 'success') {
  const toast = document.getElementById('toast');
  const text = document.getElementById('toast-text');
  const icon = document.getElementById('toast-icon');
  if (!toast) return;
  toast.className = 'toast ' + type;
  text.textContent = message;
  icon.textContent = type === 'error' ? '⚠' : '✓';
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 3000);
}

// ============================================================
// STORAGE
// ============================================================
function loadJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch (e) { return fallback; }
}

function saveJSON(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (e) {
    showToast('خطا در ذخیره‌سازی. حافظه پر است.', 'error');
    return false;
  }
}

function loadState() {
  State.users = loadJSON(STORAGE_KEYS.USERS, []);
  if (!State.users.find(u => u.username === 'admin')) {
    State.users.push({
      username: DEFAULT_ADMIN.username,
      passwordHash: hashPassword(DEFAULT_ADMIN.password),
      isAdmin: true,
      createdAt: Date.now()
    });
    saveJSON(STORAGE_KEYS.USERS, State.users);
  }
  State.products = loadJSON(STORAGE_KEYS.PRODUCTS, DEFAULT_PRODUCTS.slice());
  State.cart = loadJSON(STORAGE_KEYS.CART, []);
  State.content = loadJSON(STORAGE_KEYS.CONTENT, {});
  State.orders = loadJSON(STORAGE_KEYS.ORDERS, []);
  const session = loadJSON(STORAGE_KEYS.SESSION, null);
  if (session && session.username) {
    const user = State.users.find(u => u.username === session.username);
    if (user) State.currentUser = user;
  }
}

function saveProducts() {
  const slim = State.products.map(p => ({
    id: p.id, name: p.name, price: p.price, category: p.category,
    description: p.description, image: p.image
  }));
  saveJSON(STORAGE_KEYS.PRODUCTS, slim);
}

function saveCart() { saveJSON(STORAGE_KEYS.CART, State.cart); }
function saveUsers() { saveJSON(STORAGE_KEYS.USERS, State.users); }
function saveContent() { saveJSON(STORAGE_KEYS.CONTENT, State.content); }
function saveOrders() { saveJSON(STORAGE_KEYS.ORDERS, State.orders); }
function saveSession() { saveJSON(STORAGE_KEYS.SESSION, { username: State.currentUser ? State.currentUser.username : null }); }

// ============================================================
// AUTH
// ============================================================
function updateAuthUI() {
  const userBtn = document.getElementById('user-btn');
  const userName = document.getElementById('user-name');
  const userAvatar = document.getElementById('user-avatar');
  const drawerText = document.getElementById('drawer-auth-text');
  const drawerStatus = document.getElementById('drawer-auth-status');

  if (State.currentUser) {
    userName.textContent = State.currentUser.username;
    userAvatar.textContent = State.currentUser.isAdmin ? '👑' : '👤';
    if (drawerText) drawerText.textContent = 'خروج از حساب';
    if (drawerStatus) drawerStatus.textContent = `وارد شده‌اید به عنوان: ${State.currentUser.username}`;
    if (State.currentUser.isAdmin) {
      document.body.classList.add('admin-mode');
      document.getElementById('admin-float').style.display = 'flex';
    } else {
      document.body.classList.remove('admin-mode');
      document.getElementById('admin-float').style.display = 'none';
    }
  } else {
    userName.textContent = 'ورود';
    userAvatar.textContent = '👤';
    if (drawerText) drawerText.textContent = 'ورود / ثبت‌نام';
    if (drawerStatus) drawerStatus.textContent = 'شما وارد نشده‌اید';
    document.body.classList.remove('admin-mode');
    document.getElementById('admin-float').style.display = 'none';
  }
  renderProducts();
}

function handleUserButton() {
  if (State.currentUser) {
    showConfirm('خروج از حساب', `آیا از حساب «${State.currentUser.username}» خارج می‌شوید؟`, () => {
      State.currentUser = null;
      saveSession();
      updateAuthUI();
      showToast('از حساب خارج شدید');
    }, '🚪');
  } else {
    openModal('auth-modal');
    switchAuthTab('login');
  }
}

function handleDrawerAuth() {
  closeMenu();
  setTimeout(handleUserButton, 200);
}

function handleLogin(event) {
  event.preventDefault();
  const username = document.getElementById('login-username').value.trim();
  const password = document.getElementById('login-password').value;

  if (!username || !password) {
    showToast('همه فیلدها را پر کنید', 'error');
    return;
  }

  const user = State.users.find(u => u.username === username);
  if (!user) {
    const modal = document.querySelector('#auth-modal .modal-content');
    modal.classList.add('shake');
    setTimeout(() => modal.classList.remove('shake'), 400);
    showToast('نام کاربری یا رمز عبور اشتباه است', 'error');
    return;
  }

  if (user.passwordHash !== hashPassword(password)) {
    const modal = document.querySelector('#auth-modal .modal-content');
    modal.classList.add('shake');
    setTimeout(() => modal.classList.remove('shake'), 400);
    showToast('نام کاربری یا رمز عبور اشتباه است', 'error');
    return;
  }

  State.currentUser = user;
  saveSession();
  closeModal('auth-modal');
  document.getElementById('login-form').reset();
  updateAuthUI();
  showToast(`خوش آمدید، ${user.username}!`, 'success');
}

function handleRegister(event) {
  event.preventDefault();
  const username = document.getElementById('reg-username').value.trim();
  const password = document.getElementById('reg-password').value;
  const password2 = document.getElementById('reg-password2').value;

  if (username.length < 3) {
    showToast('نام کاربری باید حداقل ۳ کاراکتر باشد', 'error');
    return;
  }
  if (password.length < 6) {
    showToast('رمز عبور باید حداقل ۶ کاراکتر باشد', 'error');
    return;
  }
  if (password !== password2) {
    showToast('رمزهای عبور یکسان نیستند', 'error');
    return;
  }

  // Check duplicate
  if (State.users.some(u => u.username.toLowerCase() === username.toLowerCase())) {
    const modal = document.querySelector('#auth-modal .modal-content');
    modal.classList.add('shake');
    setTimeout(() => modal.classList.remove('shake'), 400);
    showToast('این نام کاربری قبلاً استفاده شده است', 'error');
    return;
  }

  // Create user
  const newUser = {
    username: username,
    passwordHash: hashPassword(password),
    isAdmin: false,
    createdAt: Date.now()
  };
  State.users.push(newUser);
  saveUsers();

  State.currentUser = newUser;
  saveSession();
  closeModal('auth-modal');
  document.getElementById('register-form').reset();
  updateAuthUI();
  showToast('حساب شما ساخته شد! خوش آمدید.', 'success');
}

function switchAuthTab(tab) {
  document.querySelectorAll('.auth-tab').forEach(t => {
    t.classList.toggle('active', t.dataset.tab === tab);
  });
  document.getElementById('login-form').classList.toggle('hidden', tab !== 'login');
  document.getElementById('register-form').classList.toggle('hidden', tab !== 'register');
  const title = document.getElementById('auth-title');
  const subtitle = document.getElementById('auth-subtitle');
  const hint = document.getElementById('auth-hint');
  if (tab === 'login') {
    title.textContent = 'خوش آمدید';
    subtitle.textContent = 'به memol وارد شوید';
    hint.textContent = 'حساب ندارید؟ روی «ثبت‌نام» بزنید.';
  } else {
    title.textContent = 'ایجاد حساب';
    subtitle.textContent = 'به جمع memol خوش آمدید';
    hint.textContent = 'حساب دارید؟ روی «ورود» بزنید.';
  }
}

// ============================================================
// CONTENT EDITING (ADMIN)
// ============================================================
function applyContent() {
  document.querySelectorAll('[data-edit-key]').forEach(el => {
    const key = el.dataset.editKey;
    if (State.content[key] !== undefined) {
      el.textContent = State.content[key];
    } else if (DEFAULT_CONTENT[key] !== undefined) {
      el.textContent = DEFAULT_CONTENT[key];
    }
  });
}

function enableContentEditing() {
  document.querySelectorAll('[data-edit-key]').forEach(el => {
    if (el.dataset.editingBound) return;
    el.dataset.editingBound = 'true';
    el.addEventListener('click', handleContentClick);
  });
}

function handleContentClick(e) {
  if (!State.currentUser || !State.currentUser.isAdmin) return;
  const el = e.currentTarget;
  if (el.getAttribute('contenteditable') === 'true') return;
  e.stopPropagation();

  const key = el.dataset.editKey;
  const originalText = el.textContent;

  el.setAttribute('contenteditable', 'true');
  el.focus();

  // Select all text
  const range = document.createRange();
  range.selectNodeContents(el);
  const sel = window.getSelection();
  sel.removeAllRanges();
  sel.addRange(range);

  const finishEdit = (save) => {
    el.setAttribute('contenteditable', 'false');
    el.removeEventListener('blur', onBlur);
    el.removeEventListener('keydown', onKey);

    if (save) {
      const newText = el.textContent.trim();
      if (newText && newText !== originalText) {
        State.content[key] = newText;
        saveContent();
        showToast('متن ذخیره شد', 'success');
      } else if (!newText) {
        el.textContent = originalText;
      }
    } else {
      el.textContent = originalText;
    }
  };

  const onBlur = () => finishEdit(true);
  const onKey = (ev) => {
    if (ev.key === 'Escape') {
      ev.preventDefault();
      finishTextWithoutSaving();
    } else if (ev.key === 'Enter' && !ev.shiftKey) {
      ev.preventDefault();
      el.blur();
    }
  };

  function finishTextWithoutSaving() {
    el.textContent = originalText;
    el.setAttribute('contenteditable', 'false');
    el.removeEventListener('blur', onBlur);
    el.removeEventListener('keydown', onKey);
  }

  el.addEventListener('blur', onBlur);
  el.addEventListener('keydown', onKey);
}

function saveAllEdits() {
  showToast('همه تغییرات ذخیره شده‌اند', 'success');
  saveContent();
}

// ============================================================
// PRODUCTS
// ============================================================
function getFilteredProducts() {
  return State.products.filter(p => {
    const matchCat = State.currentFilter === 'all' || p.category === State.currentFilter;
    const q = State.currentSearch;
    const matchSearch = !q ||
      p.name.toLowerCase().includes(q) ||
      (p.description || '').toLowerCase().includes(q);
    return matchCat && matchSearch;
  });
}

function renderProducts() {
  const grid = document.getElementById('product-grid');
  if (!grid) return;
  const products = getFilteredProducts();

  if (!products.length) {
    grid.innerHTML = `
      <div class="empty-state">
        <div class="empty-state-icon">🕯</div>
        <p>محصولی یافت نشد${State.currentUser && State.currentUser.isAdmin ? '. از پنل مدیریت اضافه کنید.' : '.'}</p>
      </div>`;
    updateMenuCounts();
    return;
  }

  grid.innerHTML = products.map((p, i) => {
    const img = p.image
      ? `<img src="${p.image}" alt="${escapeHTML(p.name)}" loading="lazy">`
      : `<div class="product-image-placeholder">🕯</div>`;

    const adminActions = (State.currentUser && State.currentUser.isAdmin) ? `
      <div class="product-admin-actions">
        <button class="admin-action-btn edit" onclick="event.stopPropagation(); handleEditProduct('${p.id}')" title="ویرایش">✏</button>
        <button class="admin-action-btn delete" onclick="event.stopPropagation(); handleDeleteProduct('${p.id}')" title="حذف">🗑</button>
      </div>` : '';

    return `
      <div class="product-card" style="animation-delay: ${i * 0.05}s" onclick="openProductDetail('${p.id}')">
        ${adminActions}
        <div class="product-image-wrapper">
          <span class="product-badge">${CATEGORY_LABELS[p.category] || p.category}</span>
          ${img}
        </div>
        <div class="product-info">
          <div class="product-category">${CATEGORY_LABELS[p.category] || p.category}</div>
          <div class="product-name">${escapeHTML(p.name)}</div>
          <div class="product-desc">${escapeHTML(p.description || '')}</div>
          <div class="product-footer">
            <div class="product-price">${formatPrice(p.price)}</div>
            <button class="add-to-cart-btn" onclick="event.stopPropagation(); addToCart('${p.id}')" title="افزودن">+</button>
          </div>
        </div>
      </div>`;
  }).join('');

  updateMenuCounts();
}

function updateMenuCounts() {
  const counts = { all: State.products.length, classic: 0, floral: 0, woody: 0, limited: 0 };
  State.products.forEach(p => { if (counts[p.category] !== undefined) counts[p.category]++; });
  document.getElementById('menu-all').textContent = counts.all;
  document.getElementById('menu-classic').textContent = counts.classic;
  document.getElementById('menu-floral').textContent = counts.floral;
  document.getElementById('menu-woody').textContent = counts.woody;
  document.getElementById('menu-limited').textContent = counts.limited;
  document.getElementById('menu-cart').textContent = State.cart.reduce((s, i) => s + i.qty, 0);
}

function setFilter(filter) {
  State.currentFilter = filter;
  document.querySelectorAll('.filter-chip').forEach(c => c.classList.toggle('active', c.dataset.filter === filter));
  renderProducts();
}

function handleSearch(value) {
  State.currentSearch = value.trim().toLowerCase();
  renderProducts();
}

function filterFromMenu(cat) {
  closeMenu();
  setFilter(cat);
  scrollToSection('products');
}

function openProductDetail(id) {
  const product = State.products.find(p => p.id === id);
  if (!product) return;
  const body = document.getElementById('product-detail-body');
  const img = product.image
    ? `<img src="${product.image}" alt="${escapeHTML(product.name)}">`
    : `<div class="placeholder">🕯</div>`;

  body.innerHTML = `
    <div class="product-detail-image">${img}</div>
    <div class="product-detail-info">
      <div class="product-detail-category">${CATEGORY_LABELS[product.category] || product.category}</div>
      <h3>${escapeHTML(product.name)}</h3>
      <p class="product-detail-desc">${escapeHTML(product.description || 'شمع دست‌ساز با موم طبیعی.')}</p>
      <div class="product-detail-price">${formatPrice(product.price)}</div>
      <button class="btn btn-gold btn-block" onclick="addToCart('${product.id}'); closeModal('product-modal');">
        🛒 افزودن به سبد خرید
      </button>
    </div>`;
  openModal('product-modal');
}

function handleAddProduct() {
  if (!State.currentUser || !State.currentUser.isAdmin) {
    showToast('دسترسی ندارید', 'error');
    return;
  }
  State.editingProductId = null;
  document.getElementById('editor-title').textContent = 'افزودن محصول';
  document.getElementById('product-form').reset();
  document.getElementById('edit-product-id').value = '';
  State.uploadImageData = null;
  document.getElementById('upload-preview').style.display = 'none';
  document.getElementById('upload-label').style.display = 'flex';
  openModal('editor-modal');
}

function handleEditProduct(id) {
  if (!State.currentUser || !State.currentUser.isAdmin) return;
  const p = State.products.find(x => x.id === id);
  if (!p) return;

  State.editingProductId = id;
  document.getElementById('editor-title').textContent = 'ویرایش محصول';
  document.getElementById('p-name').value = p.name;
  document.getElementById('p-price').value = p.price;
  document.getElementById('p-category').value = p.category;
  document.getElementById('p-desc').value = p.description || '';
  document.getElementById('edit-product-id').value = id;
  State.uploadImageData = p.image || null;

  const preview = document.getElementById('upload-preview');
  const label = document.getElementById('upload-label');
  if (p.image) {
    preview.src = p.image;
    preview.style.display = 'block';
    label.style.display = 'none';
  } else {
    preview.style.display = 'none';
    label.style.display = 'flex';
  }
  openModal('editor-modal');
}

function handleDeleteProduct(id) {
  if (!State.currentUser || !State.currentUser.isAdmin) return;
  const p = State.products.find(x => x.id === id);
  if (!p) return;
  showConfirm('حذف محصول', `آیا از حذف «${p.name}» مطمئن هستید؟`, () => {
    State.products = State.products.filter(x => x.id !== id);
    saveProducts();
    renderProducts();
    showToast('محصول حذف شد', 'success');
  }, '🗑');
}

function handleProductSave(event) {
  event.preventDefault();
  if (!State.currentUser || !State.currentUser.isAdmin) {
    showToast('دسترسی ندارید', 'error');
    return;
  }
  const name = document.getElementById('p-name').value.trim();
  const price = Number(document.getElementById('p-price').value);
  const category = document.getElementById('p-category').value;
  const description = document.getElementById('p-desc').value.trim();
  const editingId = document.getElementById('edit-product-id').value;

  if (!name || price <= 0) {
    showToast('فیلدهای ضروری را پر کنید', 'error');
    return;
  }

  if (editingId) {
    const p = State.products.find(x => x.id === editingId);
    if (p) {
      p.name = name; p.price = price; p.category = category;
      p.description = description;
      if (State.uploadImageData !== null) p.image = State.uploadImageData;
    }
    showToast('محصول به‌روزرسانی شد', 'success');
  } else {
    State.products.unshift({
      id: uid(), name, price, category, description,
      image: State.uploadImageData
    });
    showToast('محصول اضافه شد', 'success');
  }
  saveProducts();
  renderProducts();
  closeModal('editor-modal');
}

// ============================================================
// IMAGE COMPRESSION & UPLOAD
// ============================================================
function compressImage(file, maxWidth, quality) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        let w = img.width, h = img.height;
        if (w > maxWidth) {
          h = Math.round(h * (maxWidth / w));
          w = maxWidth;
        }
        canvas.width = w; canvas.height = h;
        canvas.getContext('2d').drawImage(img, 0, 0, w, h);
        try { resolve(canvas.toDataURL('image/jpeg', quality)); }
        catch (err) { reject(err); }
      };
      img.onerror = reject;
      img.src = e.target.result;
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

async function processImageFile(file) {
  if (!file.type.startsWith('image/')) {
    showToast('فقط فایل تصویری مجاز است', 'error');
    return;
  }
  if (file.size > 10 * 1024 * 1024) {
    showToast('حجم تصویر نباید از ۱۰ مگابایت بیشتر باشد', 'error');
    return;
  }
  try {
    const compressed = await compressImage(file, 800, 0.75);
    State.uploadImageData = compressed;
    const preview = document.getElementById('upload-preview');
    const label = document.getElementById('upload-label');
    preview.src = compressed;
    preview.style.display = 'block';
    label.style.display = 'none';
    showToast('تصویر آماده شد', 'success');
  } catch (err) {
    showToast('خطا در پردازش تصویر', 'error');
  }
}

function setupUploadArea() {
  const input = document.getElementById('p-image');
  const area = document.getElementById('upload-area');
  input.addEventListener('change', e => {
    const file = e.target.files && e.target.files[0];
    if (file) processImageFile(file);
  });
  area.addEventListener('dragover', e => {
    e.preventDefault();
    area.classList.add('dragover');
  });
  area.addEventListener('dragleave', () => area.classList.remove('dragover'));
  area.addEventListener('drop', e => {
    e.preventDefault();
    area.classList.remove('dragover');
    const file = e.dataTransfer.files && e.dataTransfer.files[0];
    if (file) processImageFile(file);
  });
}

// ============================================================
// CART
// ============================================================
function addToCart(id) {
  const p = State.products.find(x => x.id === id);
  if (!p) return;
  const item = State.cart.find(i => i.id === id);
  if (item) item.qty++;
  else State.cart.push({ id, name: p.name, price: p.price, qty: 1, image: p.image });
  saveCart();
  updateCartCount();
  updateMenuCounts();
  showToast('به سبد خرید اضافه شد', 'success');
}

function updateCartCount() {
  const count = State.cart.reduce((s, i) => s + i.qty, 0);
  const el = document.getElementById('cart-count');
  el.textContent = count;
  el.classList.toggle('visible', count > 0);
}

function openCart() {
  renderCart();
  openModal('cart-modal');
}

function renderCart() {
  const container = document.getElementById('cart-items');
  const totalWrap = document.getElementById('cart-total-wrapper');
  const checkoutBtn = document.getElementById('checkout-btn');
  const subtitle = document.getElementById('cart-subtitle');

  if (!State.cart.length) {
    container.innerHTML = `
      <div class="cart-empty">
        <div class="cart-empty-icon">🛒</div>
        <p>سبد خرید شما خالی است</p>
      </div>`;
    totalWrap.style.display = 'none';
    checkoutBtn.style.display = 'none';
    subtitle.textContent = 'سبد خرید شما خالی است';
    return;
  }

  container.innerHTML = State.cart.map(item => `
    <div class="cart-item">
      <div class="cart-item-img">${item.image ? `<img src="${item.image}" alt="">` : '🕯'}</div>
      <div class="cart-item-info">
        <div class="cart-item-name">${escapeHTML(item.name)}</div>
        <div class="cart-item-price">${formatPrice(item.price * item.qty)}</div>
      </div>
      <div class="cart-item-controls">
        <button class="qty-btn" onclick="updateCartQty('${item.id}', -1)">−</button>
        <span class="qty-display">${item.qty}</span>
        <button class="qty-btn" onclick="updateCartQty('${item.id}', 1)">+</button>
      </div>
    </div>
  `).join('');

  const total = State.cart.reduce((s, i) => s + i.price * i.qty, 0);
  document.getElementById('cart-total-value').textContent = formatPrice(total);
  totalWrap.style.display = 'flex';
  checkoutBtn.style.display = 'block';
  subtitle.textContent = `${State.cart.length} محصول در سبد`;
}

function updateCartQty(id, delta) {
  const item = State.cart.find(i => i.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) State.cart = State.cart.filter(i => i.id !== id);
  saveCart();
  renderCart();
  updateCartCount();
  updateMenuCounts();
}

function handleCheckout() {
  if (!State.cart.length) return;
  if (!State.currentUser) {
    showToast('برای ثبت سفارش، وارد شوید', 'error');
    closeModal('cart-modal');
    setTimeout(() => openModal('auth-modal'), 300);
    return;
  }
  showConfirm('ثبت سفارش', 'سفارش شما ثبت خواهد شد. برای هماهنگی با شما تماس می‌گیریم.', () => {
    const order = {
      id: 'o_' + Date.now(),
      username: State.currentUser.username,
      items: State.cart.slice(),
      total: State.cart.reduce((s, i) => s + i.price * i.qty, 0),
      date: new Date().toISOString(),
      status: 'pending'
    };
    State.orders.unshift(order);
    saveOrders();
    State.cart = [];
    saveCart();
    updateCartCount();
    updateMenuCounts();
    closeModal('cart-modal');
    showToast('سفارش ثبت شد! 🎉', 'success');
  }, '📦');
}

// ============================================================
// MENU
// ============================================================
function toggleMenu() {
  const drawer = document.getElementById('menu-drawer');
  const overlay = document.getElementById('menu-overlay');
  const hamburger = document.getElementById('hamburger');
  const isOpen = drawer.classList.contains('open');
  if (isOpen) closeMenu();
  else {
    drawer.classList.add('open');
    overlay.classList.add('open');
    hamburger.classList.add('open');
    updateMenuCounts();
  }
}

function closeMenu() {
  document.getElementById('menu-drawer').classList.remove('open');
  document.getElementById('menu-overlay').classList.remove('open');
  document.getElementById('hamburger').classList.remove('open');
}

// ============================================================
// MODALS
// ============================================================
function openModal(id) {
  const m = document.getElementById(id);
  if (m) {
    m.classList.add('active');
    document.body.style.overflow = 'hidden';
  }
}

function closeModal(id) {
  const m = document.getElementById(id);
  if (m) {
    m.classList.remove('active');
    if (!document.querySelector('.modal-overlay.active')) {
      document.body.style.overflow = '';
    }
  }
}

document.addEventListener('click', (e) => {
  if (e.target.classList.contains('modal-overlay')) {
    e.target.classList.remove('active');
    if (!document.querySelector('.modal-overlay.active')) {
      document.body.style.overflow = '';
    }
  }
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    document.querySelectorAll('.modal-overlay.active').forEach(m => m.classList.remove('active'));
    closeMenu();
    document.body.style.overflow = '';
  }
});

// ============================================================
// CONFIRM
// ============================================================
function showConfirm(title, msg, onConfirm, icon = '⚠️') {
  document.getElementById('confirm-title').textContent = title;
  document.getElementById('confirm-message').textContent = msg;
  document.getElementById('confirm-icon').textContent = icon;
  State.pendingConfirm = onConfirm;
  document.getElementById('confirm-ok-btn').onclick = () => {
    if (typeof State.pendingConfirm === 'function') State.pendingConfirm();
    State.pendingConfirm = null;
    closeModal('confirm-modal');
  };
  openModal('confirm-modal');
}

// ============================================================
// SCROLL
// ============================================================
function scrollToSection(id) {
  const el = document.getElementById(id);
  if (el) {
    const top = el.getBoundingClientRect().top + window.pageYOffset - 70;
    window.scrollTo({ top, behavior: 'smooth' });
  }
}

// ============================================================
// SCROLL EFFECT
// ============================================================
window.addEventListener('scroll', () => {
  const navbar = document.getElementById('navbar');
  if (window.scrollY > 40) navbar.classList.add('scrolled');
  else navbar.classList.remove('scrolled');
}, { passive: true });

// ============================================================
// INIT
// ============================================================
function init() {
  setTimeout(() => {
    const b = document.getElementById('boot-screen');
    if (b) b.classList.add('hidden');
  }, 1400);

  loadState();
  applyContent();
  enableContentEditing();
  updateAuthUI();
  updateCartCount();
  renderProducts();
  setupUploadArea();

  document.getElementById('filter-bar').addEventListener('click', (e) => {
    const chip = e.target.closest('.filter-chip');
    if (chip) setFilter(chip.dataset.filter);
  });
}

// Export to window
window.scrollToSection = scrollToSection;
window.toggleMenu = toggleMenu;
window.closeMenu = closeMenu;
window.filterFromMenu = filterFromMenu;
window.handleUserButton = handleUserButton;
window.handleDrawerAuth = handleDrawerAuth;
window.handleLogin = handleLogin;
window.handleRegister = handleRegister;
window.switchAuthTab = switchAuthTab;
window.openCart = openCart;
window.openModal = openModal;
window.closeModal = closeModal;
window.handleEditProduct = handleEditProduct;
window.handleDeleteProduct = handleDeleteProduct;
window.handleProductSave = handleProductSave;
window.handleAddProduct = handleAddProduct;
window.addToCart = addToCart;
window.openProductDetail = openProductDetail;
window.handleSearch = handleSearch;
window.updateCartQty = updateCartQty;
window.handleCheckout = handleCheckout;
window.saveAllEdits = saveAllEdits;

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
else init();

})();
