const translations = {
  en: {
    'nav.shop': 'Shop',
    'nav.about': 'About',
    'hero.eyebrow': 'Coffee & Matcha',
    'hero.title': 'Slow down.<br>Savour the moment.',
    'hero.sub': 'Sourced with care. Crafted for ritual.',
    'hero.cta': 'Explore the Collection',
    'products.title': 'Our Selection',
    'filter.all': 'All',
    'filter.coffee': 'Coffee',
    'filter.matcha': 'Matcha',
    'about.title': 'The Art of the Cup',
    'about.p1': 'We believe that the perfect cup is a moment of intentional pause — whether it's a bold espresso to start your morning or a ceremonial matcha to close your day.',
    'about.p2': 'Every product is sourced directly from small farms and producers who share our commitment to quality and sustainability.',
    'about.coffee': 'Coffee',
    'about.coffee.sub': 'Ethiopia · Colombia · Brazil',
    'about.matcha': 'Matcha',
    'about.matcha.sub': 'Uji · Nishio · Kyushu',
    'footer.copy': '© 2026 Kissa. All rights reserved.',
    'cart.title': 'Your Cart',
    'cart.total': 'Total',
    'cart.checkout': 'Checkout',
    'cart.note': 'Free shipping over $50',
    'cart.empty': 'Your cart is empty.',
    'add.btn': 'Add to Cart',
  },
  fr: {
    'nav.shop': 'Boutique',
    'nav.about': 'À propos',
    'hero.eyebrow': 'Café & Matcha',
    'hero.title': 'Ralentis.<br>Savoure l'instant.',
    'hero.sub': 'Sourcé avec soin. Conçu pour le rituel.',
    'hero.cta': 'Explorer la Collection',
    'products.title': 'Notre Sélection',
    'filter.all': 'Tout',
    'filter.coffee': 'Café',
    'filter.matcha': 'Matcha',
    'about.title': 'L'Art de la Tasse',
    'about.p1': 'Nous croyons que la tasse parfaite est un moment de pause intentionnelle — qu'il s'agisse d'un espresso intense pour commencer votre matinée ou d'un matcha de cérémonie pour clore votre journée.',
    'about.p2': 'Chaque produit est sourcé directement auprès de petits producteurs qui partagent notre engagement envers la qualité et la durabilité.',
    'about.coffee': 'Café',
    'about.coffee.sub': 'Éthiopie · Colombie · Brésil',
    'about.matcha': 'Matcha',
    'about.matcha.sub': 'Uji · Nishio · Kyushu',
    'footer.copy': '© 2026 Kissa. Tous droits réservés.',
    'cart.title': 'Votre Panier',
    'cart.total': 'Total',
    'cart.checkout': 'Commander',
    'cart.note': 'Livraison gratuite dès 50$',
    'cart.empty': 'Votre panier est vide.',
    'add.btn': 'Ajouter au panier',
  }
};

const products = [
  {
    id: 1, category: 'coffee',
    name: { en: 'Espresso Blend', fr: 'Blend Espresso' },
    desc: { en: 'Single origin, dark roast. Rich & bold.', fr: 'Origine unique, torréfaction foncée. Riche et intense.' },
    price: 18, emoji: '☕'
  },
  {
    id: 2, category: 'coffee',
    name: { en: 'Pour Over Set', fr: 'Ensemble Pour-Over' },
    desc: { en: 'Light roast, floral notes. Delicate & aromatic.', fr: 'Torréfaction légère, notes florales. Délicat et aromatique.' },
    price: 22, emoji: '☕'
  },
  {
    id: 3, category: 'coffee',
    name: { en: 'Cold Brew Kit', fr: 'Kit Cold Brew' },
    desc: { en: 'Smooth & refreshing. Ready in 12 hours.', fr: 'Doux et rafraîchissant. Prêt en 12 heures.' },
    price: 24, emoji: '🧊'
  },
  {
    id: 4, category: 'matcha',
    name: { en: 'Ceremonial Grade', fr: 'Grade Cérémonie' },
    desc: { en: 'Premium Japanese matcha. Umami & vibrant.', fr: 'Matcha japonais premium. Umami et vibrant.' },
    price: 28, emoji: '🍵'
  },
  {
    id: 5, category: 'matcha',
    name: { en: 'Culinary Grade', fr: 'Grade Culinaire' },
    desc: { en: 'Perfect for lattes & baking. Versatile.', fr: 'Idéal pour lattes et pâtisseries. Polyvalent.' },
    price: 16, emoji: '🍵'
  },
  {
    id: 6, category: 'matcha',
    name: { en: 'Starter Kit', fr: 'Kit Débutant' },
    desc: { en: 'Everything you need to begin. Bowl & whisk included.', fr: 'Tout pour commencer. Bol et fouet inclus.' },
    price: 35, emoji: '🎋'
  },
];

let lang = localStorage.getItem('lang') || 'en';
let cart = [];
let activeFilter = 'all';

// ─── LANGUAGE ───
function applyLang() {
  document.documentElement.lang = lang;
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.dataset.i18n;
    const val = translations[lang][key];
    if (val) el.innerHTML = val;
  });
  document.getElementById('langToggle').textContent = lang === 'en' ? 'FR' : 'EN';
  renderProducts();
  renderCart();
}

document.getElementById('langToggle').addEventListener('click', () => {
  lang = lang === 'en' ? 'fr' : 'en';
  localStorage.setItem('lang', lang);
  applyLang();
});

// ─── PRODUCTS ───
function renderProducts() {
  const grid = document.getElementById('productGrid');
  const filtered = activeFilter === 'all' ? products : products.filter(p => p.category === activeFilter);
  grid.innerHTML = filtered.map(p => `
    <div class="product-card" data-category="${p.category}">
      <div class="product-img">${p.emoji}</div>
      <div class="product-body">
        <p class="product-category">${p.category === 'coffee' ? (lang === 'fr' ? 'Café' : 'Coffee') : 'Matcha'}</p>
        <h3 class="product-name">${p.name[lang]}</h3>
        <p class="product-desc">${p.desc[lang]}</p>
        <div class="product-footer">
          <span class="product-price">$${p.price}</span>
          <button class="add-btn" data-id="${p.id}">${translations[lang]['add.btn']}</button>
        </div>
      </div>
    </div>
  `).join('');

  grid.querySelectorAll('.add-btn').forEach(btn => {
    btn.addEventListener('click', () => addToCart(parseInt(btn.dataset.id)));
  });
}

document.querySelectorAll('.filter').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    activeFilter = btn.dataset.filter;
    renderProducts();
  });
});

// ─── CART ───
function addToCart(id) {
  const existing = cart.find(i => i.id === id);
  if (existing) {
    existing.qty++;
  } else {
    const product = products.find(p => p.id === id);
    cart.push({ ...product, qty: 1 });
  }
  renderCart();
  openCart();
}

function updateQty(id, delta) {
  const item = cart.find(i => i.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) cart = cart.filter(i => i.id !== id);
  renderCart();
}

function renderCart() {
  const items = document.getElementById('cartItems');
  const footer = document.getElementById('cartFooter');
  const empty = document.getElementById('cartEmpty');
  const countEl = document.getElementById('cartCount');
  const totalEl = document.getElementById('cartTotal');

  const totalQty = cart.reduce((s, i) => s + i.qty, 0);
  const totalPrice = cart.reduce((s, i) => s + i.price * i.qty, 0);

  countEl.textContent = totalQty;
  countEl.classList.toggle('hidden', totalQty === 0);
  totalEl.textContent = '$' + totalPrice;

  if (cart.length === 0) {
    items.innerHTML = '';
    footer.style.display = 'none';
    empty.style.display = 'flex';
    return;
  }

  footer.style.display = 'block';
  empty.style.display = 'none';

  // Update translated strings in footer
  footer.querySelector('[data-i18n="cart.total"]').textContent = translations[lang]['cart.total'];
  footer.querySelector('[data-i18n="cart.checkout"]').textContent = translations[lang]['cart.checkout'];
  footer.querySelector('[data-i18n="cart.note"]').textContent = translations[lang]['cart.note'];

  items.innerHTML = cart.map(i => `
    <div class="cart-item">
      <div class="cart-item-thumb ${i.category}-thumb">${i.emoji}</div>
      <div class="cart-item-info">
        <p class="cart-item-name">${i.name[lang]}</p>
        <p class="cart-item-price">$${i.price}</p>
        <div class="cart-item-controls">
          <button class="qty-btn" data-id="${i.id}" data-delta="-1">−</button>
          <span class="qty-value">${i.qty}</span>
          <button class="qty-btn" data-id="${i.id}" data-delta="1">+</button>
          <button class="cart-item-remove" data-id="${i.id}" title="Remove">×</button>
        </div>
      </div>
      <strong style="font-size:0.875rem;flex-shrink:0">$${i.price * i.qty}</strong>
    </div>
  `).join('');

  items.querySelectorAll('.qty-btn').forEach(btn => {
    btn.addEventListener('click', () => updateQty(parseInt(btn.dataset.id), parseInt(btn.dataset.delta)));
  });
  items.querySelectorAll('.cart-item-remove').forEach(btn => {
    btn.addEventListener('click', () => { cart = cart.filter(i => i.id !== parseInt(btn.dataset.id)); renderCart(); });
  });
}

function openCart() {
  document.getElementById('cartPanel').classList.add('open');
  document.getElementById('overlay').classList.add('active');
}

function closeCart() {
  document.getElementById('cartPanel').classList.remove('open');
  document.getElementById('overlay').classList.remove('active');
}

document.getElementById('cartBtn').addEventListener('click', openCart);
document.getElementById('cartClose').addEventListener('click', closeCart);
document.getElementById('overlay').addEventListener('click', closeCart);

// ─── INIT ───
applyLang();
