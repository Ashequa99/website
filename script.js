/* ==========================================================================
   LUXEBAG — Premium Luxury Bags
   script.js (multi-page version)
   --------------------------------------------------------------------------
   This script is shared by every page. It detects which page it is running
   on via <body data-page="..."> and only activates the relevant features,
   so the same file powers Home, Shop, Categories, About, Contact & Checkout.

   Table of contents:
     01. Page Detection & Data
     02. DOM Helpers
     03. Toast Notifications
     04. Loading Screen
     05. Theme Toggle (Dark / Light + LocalStorage)
     06. Sticky Navbar & Back to Top
     07. Mobile Navigation
     08. Search Bar (all pages)
     09. Cart (shared, LocalStorage)
     10. Wishlist (shared, LocalStorage)
     11. Product Rendering + Filters/Sort/Search (Home & Shop)
     12. Quick View Modal (Home & Shop)
     13. Category Cards (Categories page → Shop filter)
     14. Hero Slider (Home)
     15. Testimonials Slider (Home & About)
     16. Animated Counters (Home & About)
     17. Scroll Reveal + Lazy Images (IntersectionObserver)
     18. Newsletter Form
     19. Contact Form (Contact page)
     20. Checkout & Purchase Flow (Checkout page)
     21. Keyboard Accessibility
     22. Init
   ========================================================================== */

'use strict';

/* ==========================================================================
   01. PAGE DETECTION & DATA
   ========================================================================== */
const PAGE = document.body.dataset.page || 'home';

/** Sample product catalogue. */
const PRODUCTS = [
  {
    id: 1,
    name: 'Aurora Leather Tote',
    category: 'Tote Bags',
    price: 420,
    oldPrice: 520,
    rating: 4.9,
    reviews: 214,
    image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?q=80&w=800&auto=format&fit=crop',
    description: 'A spacious full-grain leather tote with suede lining, magnetic closure and an interior laptop sleeve. Timeless and endlessly versatile.',
    bestSelling: true,
    isNew: false
  },
  {
    id: 2,
    name: 'Milan Mini Handbag',
    category: 'Handbags',
    price: 380,
    oldPrice: 460,
    rating: 4.8,
    reviews: 168,
    image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?q=80&w=800&auto=format&fit=crop',
    description: 'A structured mini handbag with polished gold hardware and a detachable chain strap. Compact luxury for everyday elegance.',
    bestSelling: true,
    isNew: false
  },
  {
    id: 3,
    name: 'Voyager Weekender',
    category: 'Duffel Bags',
    price: 490,
    oldPrice: 590,
    rating: 4.9,
    reviews: 96,
    image: 'https://images.unsplash.com/photo-1553531384-cc64ac80f931?q=80&w=800&auto=format&fit=crop',
    description: 'A premium weekender crafted for getaways — padded shoulder strap, water-resistant waxed canvas and a full zip-around opening.',
    bestSelling: false,
    isNew: false
  },
  {
    id: 4,
    name: 'Urban Explorer Backpack',
    category: 'Backpacks',
    price: 260,
    oldPrice: 320,
    rating: 4.7,
    reviews: 302,
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?q=80&w=800&auto=format&fit=crop',
    description: 'Ergonomic, weather-resistant backpack with a 16" laptop compartment, hidden anti-theft pocket and breathable back panel.',
    bestSelling: true,
    isNew: false
  },
  {
    id: 5,
    name: 'Executive Slim Laptop Bag',
    category: 'Laptop Bags',
    price: 340,
    oldPrice: null,
    rating: 4.8,
    reviews: 145,
    image: 'https://images.unsplash.com/photo-1553532434-5ab5b6b84993?q=80&w=800&auto=format&fit=crop',
    description: 'A slim, refined laptop bag in pebbled leather with a padded 15" sleeve, magnetic hardware and a detachable shoulder strap.',
    bestSelling: false,
    isNew: false
  },
  {
    id: 6,
    name: 'Riviera Travel Duffle',
    category: 'Travel Bags',
    price: 560,
    oldPrice: 680,
    rating: 4.9,
    reviews: 88,
    image: 'https://images.unsplash.com/photo-1565098772267-60af42b81ef2?q=80&w=800&auto=format&fit=crop',
    description: 'Our flagship travel duffle with a TSA-friendly zip pocket, wheeled trolley sleeve and a shoe compartment for effortless journeys.',
    bestSelling: false,
    isNew: true
  },
  {
    id: 7,
    name: 'Sofia Bucket Handbag',
    category: 'Handbags',
    price: 310,
    oldPrice: 390,
    rating: 4.6,
    reviews: 129,
    image: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?q=80&w=800&auto=format&fit=crop',
    description: 'A soft structured bucket bag in buttery nappa leather with a drawstring top and interior card slots.',
    bestSelling: false,
    isNew: true
  },
  {
    id: 8,
    name: 'Commuter Canvas Backpack',
    category: 'Backpacks',
    price: 210,
    oldPrice: null,
    rating: 4.5,
    reviews: 410,
    image: 'https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?q=80&w=800&auto=format&fit=crop',
    description: 'Durable waxed-canvas backpack with genuine leather trim — made for the daily commute and weekend city trips alike.',
    bestSelling: false,
    isNew: false
  },
  {
    id: 9,
    name: 'Heritage Tote',
    category: 'Tote Bags',
    price: 290,
    oldPrice: 350,
    rating: 4.7,
    reviews: 201,
    image: 'https://images.unsplash.com/photo-1591561954557-26941169b49e?q=80&w=800&auto=format&fit=crop',
    description: 'An everyday tote in premium vegan leather with a zippered top and an elegant gold brand plaque.',
    bestSelling: false,
    isNew: false
  },
  {
    id: 10,
    name: 'Globe-Trotter Carry-On',
    category: 'Travel Bags',
    price: 620,
    oldPrice: 740,
    rating: 5.0,
    reviews: 74,
    image: 'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?q=80&w=800&auto=format&fit=crop',
    description: 'A luxurious cabin-sized carry-on with spinner wheels, telescopic handle and a suede-lined interior.',
    bestSelling: false,
    isNew: true
  },
  {
    id: 11,
    name: 'Minimal Tech Sleeve',
    category: 'Laptop Bags',
    price: 150,
    oldPrice: 190,
    rating: 4.4,
    reviews: 356,
    image: 'https://images.unsplash.com/photo-1590736969955-71cc94901144?q=80&w=800&auto=format&fit=crop',
    description: 'Feather-light padded sleeve that fits 13"–14" laptops, with soft-touch exterior and a secure magnetic flap.',
    bestSelling: false,
    isNew: false
  },
  {
    id: 12,
    name: 'Classic Weekend Duffel',
    category: 'Duffel Bags',
    price: 380,
    oldPrice: null,
    rating: 4.7,
    reviews: 112,
    image: 'https://images.unsplash.com/photo-1585386959984-a4155224a1ad?q=80&w=800&auto=format&fit=crop',
    description: 'Classic duffel silhouette in rich cognac leather with brass hardware and a detachable crossbody strap.',
    bestSelling: false,
    isNew: false
  },
  {
    id: 13,
    name: 'Éclat Evening Clutch',
    category: 'Handbags',
    price: 240,
    oldPrice: 300,
    rating: 4.6,
    reviews: 93,
    image: 'https://images.unsplash.com/photo-1559563458-527698bf5295?q=80&w=800&auto=format&fit=crop',
    description: 'A dazzling evening clutch with crystal detailing and a slim chain strap — made for nights to remember.',
    bestSelling: false,
    isNew: true
  },
  {
    id: 14,
    name: 'Trail Pro Backpack',
    category: 'Backpacks',
    price: 180,
    oldPrice: null,
    rating: 4.3,
    reviews: 267,
    image: 'https://images.unsplash.com/photo-1594223274512-ad4803739b7c?q=80&w=800&auto=format&fit=crop',
    description: 'A rugged outdoor-ready backpack with hydration sleeve, compression straps and a rain cover.',
    bestSelling: false,
    isNew: false
  }
];

/** Featured products shown on the Home page (8 items). */
const featuredProducts = [...PRODUCTS]
  .sort((a, b) =>
    (Number(b.bestSelling) - Number(a.bestSelling)) ||
    (Number(b.isNew) - Number(a.isNew))
  )
  .slice(0, 8);

/** Customer reviews used by the auto-sliding testimonial slider. */
const TESTIMONIALS = [
  {
    text: 'The craftsmanship is simply unmatched. My Aurora tote has been with me on every trip this year and still looks brand new.',
    name: 'Isabella Romano',
    role: 'Creative Director, Milan',
    rating: 5,
    image: 'https://randomuser.me/api/portraits/women/44.jpg'
  },
  {
    text: 'Exceptional quality and the most beautiful packaging I have ever received. LUXEBAG is now my go-to for every gift.',
    name: 'Charlotte Bennett',
    role: 'Fashion Blogger, London',
    rating: 5,
    image: 'https://randomuser.me/api/portraits/women/68.jpg'
  },
  {
    text: 'I travel weekly for work and the Riviera Duffle changed everything. Light, elegant and incredibly durable.',
    name: 'Daniel Kim',
    role: 'Consultant, New York',
    rating: 5,
    image: 'https://randomuser.me/api/portraits/men/32.jpg'
  },
  {
    text: 'Worth every penny. The leather is buttery soft and the gold hardware feels truly premium. Five stars!',
    name: 'Amelia Wright',
    role: 'Interior Designer, Sydney',
    rating: 4,
    image: 'https://randomuser.me/api/portraits/women/26.jpg'
  },
  {
    text: 'Ordered the Executive Laptop Bag for my husband — he refuses to use anything else now. Beautiful and practical.',
    name: 'Sofia Laurent',
    role: 'Lawyer, Paris',
    rating: 5,
    image: 'https://randomuser.me/api/portraits/women/57.jpg'
  }
];

/* ==========================================================================
   02. DOM HELPERS
   ========================================================================== */
const $  = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

const formatPrice = (amount) => `$${Number(amount).toFixed(2)}`;

/** Percentage discount between original and sale price. */
const discountPercent = (price, oldPrice) =>
  Math.round(((oldPrice - price) / oldPrice) * 100);

/** Render five star icons. */
const starHTML = (rating) => {
  let html = '';
  for (let i = 1; i <= 5; i++) {
    if (rating >= i) html += '<i class="fa-solid fa-star"></i>';
    else if (rating >= i - 0.5) html += '<i class="fa-solid fa-star-half-stroke"></i>';
    else html += '<i class="fa-regular fa-star"></i>';
  }
  return html;
};

/** Escape user strings to avoid broken markup. */
const escapeHTML = (str) =>
  String(str).replace(/[&<>"']/g, (m) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[m]));

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/* ==========================================================================
   03. TOAST NOTIFICATIONS
   ========================================================================== */
const toastContainer = $('#toastContainer');

function showToast(message, type = 'info') {
  if (!toastContainer) return;
  const icons = { success: 'fa-circle-check', error: 'fa-circle-exclamation', info: 'fa-circle-info' };
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.setAttribute('role', 'status');
  toast.innerHTML = `<i class="fa-solid ${icons[type] || icons.info}"></i><span>${escapeHTML(message)}</span>`;
  toastContainer.appendChild(toast);

  setTimeout(() => {
    toast.classList.add('hide');
    toast.addEventListener('animationend', () => toast.remove(), { once: true });
  }, 3000);
}

/* ==========================================================================
   04. LOADING SCREEN
   ========================================================================== */
const loader = $('#loader');

function hideLoader() {
  if (!loader) return;
  loader.classList.add('hidden');
  document.body.style.overflow = '';
}

window.addEventListener('load', () => setTimeout(hideLoader, 400));
setTimeout(hideLoader, 3500); // fallback for slow third-party assets

/* ==========================================================================
   05. THEME TOGGLE (Dark / Light + LocalStorage)
   ========================================================================== */
const themeToggle = $('#themeToggle');
const themeIcon = themeToggle ? themeToggle.querySelector('i') : null;

function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  if (themeIcon) {
    themeIcon.className = theme === 'dark'
      ? 'fa-solid fa-sun'
      : 'fa-solid fa-moon';
  }
  try { localStorage.setItem('luxebag-theme', theme); } catch { /* noop */ }
}

function initTheme() {
  let saved = null;
  try { saved = localStorage.getItem('luxebag-theme'); } catch { /* noop */ }
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  applyTheme(saved || (prefersDark ? 'dark' : 'light'));
}

if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme') || 'light';
    applyTheme(current === 'dark' ? 'light' : 'dark');
  });
}

/* ==========================================================================
   06. STICKY NAVBAR & BACK TO TOP
   ========================================================================== */
const navbar = $('#navbar');
const backToTop = $('#backToTop');

function onScrollNav() {
  if (navbar) navbar.classList.toggle('scrolled', window.scrollY > 30);
  if (backToTop) backToTop.classList.toggle('show', window.scrollY > 500);
}

window.addEventListener('scroll', onScrollNav, { passive: true });

if (backToTop) {
  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* ==========================================================================
   07. MOBILE NAVIGATION
   ========================================================================== */
const hamburger = $('#hamburger');
const navLinks = $('#navLinks');

function toggleMenu(force) {
  const open = typeof force === 'boolean' ? force : !navLinks.classList.contains('open');
  navLinks.classList.toggle('open', open);
  hamburger.classList.toggle('open', open);
  hamburger.setAttribute('aria-expanded', String(open));
  hamburger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
}

if (hamburger && navLinks) {
  hamburger.addEventListener('click', () => toggleMenu());
  navLinks.addEventListener('click', (e) => {
    if (e.target.closest('a')) toggleMenu(false);
  });
}

/* ==========================================================================
   08. SEARCH BAR (all pages)
   ========================================================================== */
const searchToggle = $('#searchToggle');
const searchBar = $('#searchBar');
const searchInput = $('#searchInput');
const searchClose = $('#searchClose');

function toggleSearch(force) {
  const open = typeof force === 'boolean' ? force : !searchBar.classList.contains('open');
  searchBar.classList.toggle('open', open);
  searchToggle.setAttribute('aria-expanded', String(open));
  if (open) {
    setTimeout(() => searchInput.focus(), 200);
  } else {
    searchInput.value = '';
    renderProducts();
  }
}

if (searchToggle && searchBar) {
  searchToggle.addEventListener('click', () => toggleSearch());
  searchClose.addEventListener('click', () => toggleSearch(false));

  // Live search — instant filtering while typing
  searchInput.addEventListener('input', () => renderProducts());
}

/* ==========================================================================
   09. CART (shared, LocalStorage)
   ========================================================================== */
const CART_KEY = 'luxebag-cart';
const cartSidebar = $('#cartSidebar');
const cartItemsEl = $('#cartItems');
const cartEmptyEl = $('#cartEmpty');
const cartCount = $('#cartCount');
const cartTotalCount = $('#cartTotalCount');
const cartSubtotal = $('#cartSubtotal');
const cartShipping = $('#cartShipping');
const cartTotal = $('#cartTotal');
const clearCartBtn = $('#clearCart');

let cart = loadCart();

function loadCart() {
  try {
    return JSON.parse(localStorage.getItem(CART_KEY)) || [];
  } catch {
    return [];
  }
}

function saveCart() {
  // Never let a storage failure (private mode) break the UI.
  try { localStorage.setItem(CART_KEY, JSON.stringify(cart)); } catch { /* noop */ }
  updateCartUI();
}

function getCartProduct(id) {
  return PRODUCTS.find((p) => p.id === Number(id));
}

/** Add a product to the cart, or increment its quantity. */
function addToCart(id, qty = 1, silent = false) {
  const item = cart.find((i) => i.id === Number(id));
  if (item) {
    item.qty += qty;
  } else {
    cart.push({ id: Number(id), qty });
  }
  saveCart();
  if (!silent) {
    showToast(`${getCartProduct(id).name} added to cart`, 'success');
    bumpCartCount();
    // Open the drawer immediately so item + total + checkout are visible.
    openCart();
  }
}

function removeFromCart(id) {
  cart = cart.filter((i) => i.id !== Number(id));
  saveCart();
  showToast('Item removed from cart', 'info');
}

function changeQuantity(id, delta) {
  const item = cart.find((i) => i.id === Number(id));
  if (!item) return;
  item.qty = Math.max(1, item.qty + delta);
  saveCart();
}

function emptyCart() {
  cart = [];
  saveCart();
  showToast('Cart emptied', 'info');
}

function bumpCartCount() {
  if (!cartCount) return;
  cartCount.classList.remove('bump');
  void cartCount.offsetWidth;
  cartCount.classList.add('bump');
}

function cartTotals() {
  const subtotal = cart.reduce((sum, i) => {
    const p = getCartProduct(i.id);
    return sum + (p ? p.price * i.qty : 0);
  }, 0);
  const shipping = subtotal === 0 || subtotal >= 300 ? 0 : 20;
  return { subtotal, shipping, total: subtotal + shipping };
}

/** Refresh badge, drawer totals and the checkout summary. */
function updateCartUI() {
  const totalItems = cart.reduce((sum, i) => sum + i.qty, 0);

  if (cartCount) cartCount.textContent = totalItems;
  if (cartTotalCount) cartTotalCount.textContent = `(${totalItems})`;

  if (!cartItemsEl) {
    if (PAGE === 'checkout') renderCheckout();
    return;
  }

  if (totalItems === 0) {
    cartEmptyEl.style.display = '';
    cartItemsEl.style.display = 'none';
    $('.cart-footer').style.display = 'none';
  } else {
    cartEmptyEl.style.display = 'none';
    cartItemsEl.style.display = 'grid';
    $('.cart-footer').style.display = 'grid';

    cartItemsEl.innerHTML = cart
      .map((item) => {
        const p = getCartProduct(item.id);
        if (!p) return '';
        return `
          <div class="cart-item" data-id="${p.id}">
            <img src="${p.image}" alt="${escapeHTML(p.name)}" loading="lazy">
            <div class="cart-item-info">
              <h4>${escapeHTML(p.name)}</h4>
              <span class="cart-item-price">${formatPrice(p.price)}</span>
              <div class="qty-stepper" aria-label="Quantity">
                <button data-dec="${p.id}" aria-label="Decrease quantity"><i class="fa-solid fa-minus"></i></button>
                <span>${item.qty}</span>
                <button data-inc="${p.id}" aria-label="Increase quantity"><i class="fa-solid fa-plus"></i></button>
              </div>
            </div>
            <button class="cart-item-remove" data-remove="${p.id}" aria-label="Remove item">
              <i class="fa-solid fa-trash-can"></i>
            </button>
          </div>`;
      })
      .join('');
  }

  const { subtotal, shipping, total } = cartTotals();
  if (cartSubtotal) cartSubtotal.textContent = formatPrice(subtotal);
  if (cartShipping) cartShipping.textContent = shipping === 0 ? 'Free' : formatPrice(shipping);
  if (cartTotal) cartTotal.textContent = formatPrice(total);

  if (PAGE === 'checkout') renderCheckout();
}

// Drawer open / close
function openCart() {
  if (!cartSidebar) return;
  updateCartUI();
  cartSidebar.classList.add('open');
  cartSidebar.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeCart() {
  if (!cartSidebar) return;
  cartSidebar.classList.remove('open');
  cartSidebar.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

if (cartSidebar) {
  $('#cartToggle').addEventListener('click', openCart);
  $$('[data-close-cart]').forEach((el) => el.addEventListener('click', closeCart));
}

if (cartItemsEl) {
  // Event delegation for everything inside the cart drawer
  cartItemsEl.addEventListener('click', (e) => {
    const inc = e.target.closest('[data-inc]');
    const dec = e.target.closest('[data-dec]');
    const remove = e.target.closest('[data-remove]');
    if (inc) changeQuantity(inc.dataset.inc, 1);
    if (dec) changeQuantity(dec.dataset.dec, -1);
    if (remove) removeFromCart(remove.dataset.remove);
  });
}

if (clearCartBtn) clearCartBtn.addEventListener('click', emptyCart);

/* ==========================================================================
   10. WISHLIST (shared, LocalStorage)
   ========================================================================== */
const WISH_KEY = 'luxebag-wishlist';
let wishlist = loadWishlist();

function loadWishlist() {
  try {
    return JSON.parse(localStorage.getItem(WISH_KEY)) || [];
  } catch {
    return [];
  }
}

function saveWishlist() {
  try { localStorage.setItem(WISH_KEY, JSON.stringify(wishlist)); } catch { /* noop */ }
}

function toggleWishlist(id) {
  id = Number(id);
  const index = wishlist.indexOf(id);
  if (index > -1) {
    wishlist.splice(index, 1);
    showToast('Removed from wishlist', 'info');
  } else {
    wishlist.push(id);
    showToast('Added to wishlist', 'success');
  }
  saveWishlist();
  $$(`.wishlist-btn[data-wishlist="${id}"]`).forEach(updateWishlistButton);
  if (quickViewWishlist && Number(quickViewWishlist.dataset.wishlist) === id) {
    updateWishlistButton(quickViewWishlist);
  }
}

function updateWishlistButton(btn) {
  const id = Number(btn.dataset.wishlist);
  const active = wishlist.includes(id);
  btn.classList.toggle('in-wishlist', active);
  btn.setAttribute('aria-label', active ? 'Remove from wishlist' : 'Add to wishlist');
  btn.innerHTML = `<i class="fa-${active ? 'solid' : 'regular'} fa-heart"></i>`;
}

/* ==========================================================================
   11. PRODUCT RENDERING + FILTERS / SORT / SEARCH (Home & Shop)
   ========================================================================== */
const productsGrid = $('#productsGrid');
const searchSummary = $('#searchSummary');
const noProductsEl = $('#noProducts');

/** Product card template. */
function productCardHTML(product) {
  const isWishlisted = wishlist.includes(product.id);
  const saved = product.oldPrice
    ? `<span class="price-old">${formatPrice(product.oldPrice)}</span>
       <span class="price-save">-${discountPercent(product.price, product.oldPrice)}%</span>`
    : '';
  const badge = product.oldPrice
    ? `<span class="badge badge-discount">-${discountPercent(product.price, product.oldPrice)}%</span>`
    : product.isNew
      ? '<span class="badge badge-new">New</span>'
      : product.bestSelling
        ? '<span class="badge badge-seller">Best Seller</span>'
        : '';

  return `
    <article class="product-card reveal" data-id="${product.id}">
      <div class="product-media">
        ${badge}
        <img src="${product.image}" alt="${escapeHTML(product.name)}" loading="lazy" width="600" height="660">
        <div class="product-actions">
          <button class="action-btn wishlist-btn ${isWishlisted ? 'in-wishlist' : ''}"
                  data-wishlist="${product.id}"
                  aria-label="${isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}"
                  title="Wishlist">
            <i class="fa-${isWishlisted ? 'solid' : 'regular'} fa-heart"></i>
          </button>
          <button class="action-btn quickview-btn" aria-label="Quick view" title="Quick view">
            <i class="fa-solid fa-eye"></i>
          </button>
        </div>
      </div>
      <div class="product-info">
        <span class="product-category">${product.category}</span>
        <h3 class="product-title">${escapeHTML(product.name)}</h3>
        <div class="product-rating" aria-label="Rated ${product.rating} out of 5">
          ${starHTML(product.rating)}
          <span class="rating-count">(${product.reviews})</span>
        </div>
        <div class="product-price">
          <span class="price-current">${formatPrice(product.price)}</span>
          ${saved}
        </div>
        <button class="add-cart-btn" data-add-cart="${product.id}">
          <i class="fa-solid fa-bag-shopping"></i> Add to Cart
        </button>
      </div>
    </article>
  `;
}

/** Filter + sort + search, then re-render the grid. */
function renderProducts() {
  if (!productsGrid) return;

  const categoryEl = $('#filterCategory');
  const priceEl = $('#filterPrice');
  const sortEl = $('#sortSelect');
  const isShop = PAGE === 'shop';

  const category = categoryEl ? categoryEl.value : 'all';
  const priceRange = priceEl ? priceEl.value : 'all';
  const sort = sortEl ? sortEl.value : 'featured';
  const query = searchInput ? searchInput.value.trim().toLowerCase() : '';

  let list = isShop ? [...PRODUCTS] : [...featuredProducts];

  // Search filter applies on both pages
  if (query) {
    list = list.filter((p) => `${p.name} ${p.category}`.toLowerCase().includes(query));
  }

  // Category + price filters only exist on the Shop page
  if (isShop) {
    if (category !== 'all') list = list.filter((p) => p.category === category);
    if (priceRange === 'under200') list = list.filter((p) => p.price < 200);
    if (priceRange === '200-400') list = list.filter((p) => p.price >= 200 && p.price <= 400);
    if (priceRange === 'above400') list = list.filter((p) => p.price > 400);
  }

  // Sorting (Shop page)
  if (isShop) {
    switch (sort) {
      case 'price-low':
        list.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        list.sort((a, b) => b.price - a.price);
        break;
      case 'best-selling':
        list.sort((a, b) => b.reviews - a.reviews);
        break;
      case 'newest':
        list.sort((a, b) => Number(b.isNew) - Number(a.isNew));
        break;
      default:
        break;
    }
  }

  // Live search summary (Shop page only)
  if (searchSummary) {
    searchSummary.innerHTML = query
      ? `<strong>${list.length}</strong> result${list.length === 1 ? '' : 's'} for "<strong>${escapeHTML(query)}</strong>"`
      : '';
  }

  if (list.length === 0) {
    productsGrid.innerHTML = '';
    if (noProductsEl) noProductsEl.hidden = false;
  } else {
    if (noProductsEl) noProductsEl.hidden = true;
    productsGrid.innerHTML = list.map(productCardHTML).join('');
  }

  observeProductCards();
}

// Toolbar listeners (Shop page only)
const filterCategory = $('#filterCategory');
const filterPrice = $('#filterPrice');
const sortSelect = $('#sortSelect');

if (filterCategory) filterCategory.addEventListener('change', renderProducts);
if (filterPrice) filterPrice.addEventListener('change', renderProducts);
if (sortSelect) sortSelect.addEventListener('change', renderProducts);

// "Clear Filters" button (Shop empty state)
const clearFilters = $('#clearFilters');
if (clearFilters) {
  clearFilters.addEventListener('click', () => {
    if (filterCategory) filterCategory.value = 'all';
    if (filterPrice) filterPrice.value = 'all';
    if (sortSelect) sortSelect.value = 'featured';
    if (searchInput) searchInput.value = '';
    renderProducts();
    showToast('Filters cleared', 'info');
  });
}

// Product grid event delegation (wishlist, quick view, add to cart)
if (productsGrid) {
  productsGrid.addEventListener('click', (e) => {
    const addBtn = e.target.closest('[data-add-cart]');
    const wishBtn = e.target.closest('[data-wishlist]');
    const quickBtn = e.target.closest('.quickview-btn');

    if (addBtn) addToCart(addBtn.dataset.addCart);
    if (wishBtn) toggleWishlist(wishBtn.dataset.wishlist);
    if (quickBtn) openQuickView(quickBtn.closest('.product-card').dataset.id);
  });
}

/* ==========================================================================
   12. QUICK VIEW MODAL (Home & Shop)
   ========================================================================== */
const quickViewModal = $('#quickViewModal');
let quickViewProduct = null;

const quickViewImg = $('#quickViewImg');
const quickViewCategory = $('#quickViewCategory');
const quickViewTitle = $('#quickViewTitle');
const quickViewRating = $('#quickViewRating');
const quickViewPrice = $('#quickViewPrice');
const quickViewDesc = $('#quickViewDesc');
const quickViewCart = $('#quickViewCart');
const quickViewWishlist = $('#quickViewWishlist');

function openQuickView(id) {
  if (!quickViewModal) return;
  quickViewProduct = getCartProduct(id);
  if (!quickViewProduct) return;

  quickViewImg.src = quickViewProduct.image;
  quickViewImg.alt = quickViewProduct.name;
  quickViewCategory.textContent = quickViewProduct.category;
  quickViewTitle.textContent = quickViewProduct.name;
  quickViewRating.innerHTML = `${starHTML(quickViewProduct.rating)}
    <span>${quickViewProduct.rating} · ${quickViewProduct.reviews} reviews</span>`;
  quickViewPrice.innerHTML = `${formatPrice(quickViewProduct.price)}
    ${quickViewProduct.oldPrice ? `<span class="price-old">${formatPrice(quickViewProduct.oldPrice)}</span>` : ''}`;
  quickViewDesc.textContent = quickViewProduct.description;
  quickViewWishlist.dataset.wishlist = String(id);
  updateWishlistButton(quickViewWishlist);

  quickViewModal.classList.add('open');
  quickViewModal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeQuickView() {
  if (!quickViewModal) return;
  quickViewModal.classList.remove('open');
  quickViewModal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

if (quickViewModal) {
  $$('[data-close-modal]').forEach((el) => el.addEventListener('click', closeQuickView));
  quickViewCart.addEventListener('click', () => {
    if (quickViewProduct) addToCart(quickViewProduct.id);
  });
  quickViewWishlist.addEventListener('click', () => {
    if (quickViewProduct) toggleWishlist(quickViewProduct.id);
  });
}

/* ==========================================================================
   13. CATEGORY CARDS (Categories page → pass filter to Shop)
   ========================================================================== */
if (PAGE === 'categories') {
  $$('.category-card[data-category]').forEach((card) => {
    card.addEventListener('click', () => {
      try { localStorage.setItem('luxebag-shop-category', card.dataset.category); } catch { /* noop */ }
    });
  });
}

// On the Shop page, honour a category chosen on the Categories page
if (PAGE === 'shop') {
  let savedCat = null;
  try { savedCat = localStorage.getItem('luxebag-shop-category'); } catch { /* noop */ }
  if (savedCat && filterCategory) {
    const match = [...filterCategory.options].some((o) => o.value === savedCat);
    if (match) filterCategory.value = savedCat;
    try { localStorage.removeItem('luxebag-shop-category'); } catch { /* noop */ }
  }
}

/* ==========================================================================
   14. HERO SLIDER (Home)
   ========================================================================== */
const heroSlides = $$('.hero-slide');
const heroDots = $$('.hero-dots .dot');
let heroIndex = 0;
let heroTimer = null;

function showHeroSlide(index) {
  if (heroSlides.length === 0) return;
  heroIndex = (index + heroSlides.length) % heroSlides.length;
  heroSlides.forEach((s, i) => s.classList.toggle('active', i === heroIndex));
  heroDots.forEach((d, i) => d.classList.toggle('active', i === heroIndex));
  restartHeroTimer();
}

function restartHeroTimer() {
  clearInterval(heroTimer);
  heroTimer = setInterval(() => showHeroSlide(heroIndex + 1), 6000);
}

heroDots.forEach((dot, i) => dot.addEventListener('click', () => showHeroSlide(i)));

/* ==========================================================================
   15. TESTIMONIALS SLIDER (Home & About)
   ========================================================================== */
const testimonialTrack = $('#testimonialTrack');
const testimonialDots = $('#testimonialDots');
let testiIndex = 0;
let testiTimer = null;

function buildTestimonials() {
  if (!testimonialTrack) return;

  TESTIMONIALS.forEach((t, i) => {
    const card = document.createElement('div');
    card.className = 'testimonial-card';
    card.innerHTML = `
      <div class="testimonial-stars">${starHTML(t.rating)}</div>
      <p class="testimonial-text">"${escapeHTML(t.text)}"</p>
      <div class="testimonial-author">
        <img src="${t.image}" alt="Portrait of ${escapeHTML(t.name)}" loading="lazy">
        <div>
          <strong>${escapeHTML(t.name)}</strong>
          <span>${escapeHTML(t.role)}</span>
        </div>
      </div>`;
    testimonialTrack.appendChild(card);

    const dot = document.createElement('button');
    dot.className = `dot ${i === 0 ? 'active' : ''}`;
    dot.setAttribute('aria-label', `Go to review ${i + 1}`);
    dot.addEventListener('click', () => showTestimonial(i));
    testimonialDots.appendChild(dot);
  });

  $('.testimonial-nav.prev').addEventListener('click', () => showTestimonial(testiIndex - 1));
  $('.testimonial-nav.next').addEventListener('click', () => showTestimonial(testiIndex + 1));
}

function showTestimonial(index) {
  if (!testimonialTrack || TESTIMONIALS.length === 0) return;
  testiIndex = (index + TESTIMONIALS.length) % TESTIMONIALS.length;
  testimonialTrack.style.transform = `translateX(-${testiIndex * 100}%)`;
  $$('.testimonial-dots .dot').forEach((d, i) => d.classList.toggle('active', i === testiIndex));
  restartTestiTimer();
}

function restartTestiTimer() {
  clearInterval(testiTimer);
  testiTimer = setInterval(() => showTestimonial(testiIndex + 1), 5000);
}

/* ==========================================================================
   16. ANIMATED COUNTERS (Home & About)
   ========================================================================== */
function animateCounters(entry) {
  const el = entry.target;
  const target = Number(el.dataset.target) || 0;
  const duration = 1800;
  const start = performance.now();

  function step(now) {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.floor(eased * target).toLocaleString();
    if (progress < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
  counterObserver.unobserve(el);
}

const counterObserver = new IntersectionObserver(
  (entries) => entries.forEach((e) => e.isIntersecting && animateCounters(e)),
  { threshold: 0.6 }
);
$$('.counter').forEach((c) => counterObserver.observe(c));

/* ==========================================================================
   17. SCROLL REVEAL + LAZY IMAGES (IntersectionObserver)
   ========================================================================== */
const revealObserver = new IntersectionObserver(
  (entries) => entries.forEach((e) => {
    if (e.isIntersecting) {
      e.target.classList.add('revealed');
      revealObserver.unobserve(e.target);
    }
  }),
  { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
);

function observeReveals() {
  $$('.reveal:not(.revealed)').forEach((el) => revealObserver.observe(el));
}

const productObserver = new IntersectionObserver(
  (entries) => entries.forEach((e) => {
    if (e.isIntersecting) {
      e.target.classList.add('revealed');
      productObserver.unobserve(e.target);
    }
  }),
  { threshold: 0.1 }
);

function observeProductCards() {
  if (!productsGrid) return;
  $$('#productsGrid .product-card:not(.revealed)').forEach((el) =>
    productObserver.observe(el)
  );
}

/* ==========================================================================
   18. NEWSLETTER FORM
   ========================================================================== */
const newsletterForm = $('#newsletterForm');
const newsletterEmail = $('#newsletterEmail');
const newsletterMsg = $('#newsletterMsg');

if (newsletterForm) {
  newsletterForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const value = newsletterEmail.value.trim();

    if (!value) {
      newsletterMsg.textContent = 'Please enter your email address.';
      newsletterMsg.className = 'form-msg error';
    } else if (!EMAIL_RE.test(value)) {
      newsletterMsg.textContent = 'Please enter a valid email address.';
      newsletterMsg.className = 'form-msg error';
    } else {
      newsletterMsg.textContent = 'Thank you for subscribing! Check your inbox.';
      newsletterMsg.className = 'form-msg success';
      newsletterForm.reset();
      showToast('Subscribed successfully!', 'success');
    }
  });
}

/* ==========================================================================
   19. CONTACT FORM (Contact page)
   ========================================================================== */
function setFieldError(input, message) {
  const group = input.closest('.form-group');
  const error = group.querySelector('.error-msg');
  group.classList.toggle('invalid', Boolean(message));
  if (error) error.textContent = message || '';
  return Boolean(message);
}

const contactForm = $('#contactForm');

if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = $('#contactName');
    const email = $('#contactEmail');
    const subject = $('#contactSubject');
    const message = $('#contactMessage');
    const msg = $('#contactMsg');

    let valid = true;
    valid = !setFieldError(name, name.value.trim().length < 2 ? 'Please enter your full name.' : '') && valid;
    valid = !setFieldError(email, !EMAIL_RE.test(email.value.trim()) ? 'Please enter a valid email.' : '') && valid;
    valid = !setFieldError(subject, subject.value.trim().length < 3 ? 'Please add a subject.' : '') && valid;
    valid = !setFieldError(message, message.value.trim().length < 10 ? 'Message must be at least 10 characters.' : '') && valid;

    if (!valid) {
      msg.textContent = 'Please fix the highlighted fields.';
      msg.className = 'form-msg error';
      return;
    }

    msg.textContent = 'Message sent! Our team will reply within 24 hours.';
    msg.className = 'form-msg success';
    contactForm.reset();
    showToast('Message sent successfully!', 'success');
  });

  // Clear validation as the user types
  $$('#contactForm input, #contactForm textarea').forEach((input) => {
    input.addEventListener('input', () => {
      if (input.closest('.form-group').classList.contains('invalid')) {
        setFieldError(input, '');
      }
    });
  });
}

/* ==========================================================================
   20. CHECKOUT & PURCHASE FLOW (Checkout page)
   ========================================================================== */
let renderCheckout = function () {};

if (PAGE === 'checkout') {
  const checkoutEmpty = $('#checkoutEmpty');
  const checkoutBody = $('#checkoutBody');
  const orderItems = $('#orderItems');
  const orderSubtotal = $('#orderSubtotal');
  const orderShipping = $('#orderShipping');
  const orderTotal = $('#orderTotal');
  const placeOrder = $('#placeOrder');
  const successModal = $('#successModal');
  const checkoutForm = $('#checkoutForm');
  const checkoutMsg = $('#checkoutMsg');

  /** Render the order summary inside the checkout page. */
  renderCheckout = function () {
    const totalItems = cart.reduce((sum, i) => sum + i.qty, 0);

    if (totalItems === 0) {
      checkoutEmpty.hidden = false;
      checkoutBody.style.display = 'none';
      return;
    }
    checkoutEmpty.hidden = true;
    checkoutBody.style.display = '';

    orderItems.innerHTML = cart
      .map((item) => {
        const p = getCartProduct(item.id);
        if (!p) return '';
        return `
          <div class="order-item">
            <img src="${p.image}" alt="${escapeHTML(p.name)}" loading="lazy">
            <div>
              <h4>${escapeHTML(p.name)}</h4>
              <span class="order-item-price">${formatPrice(p.price)} × ${item.qty}</span>
            </div>
            <span class="order-item-subtotal">${formatPrice(p.price * item.qty)}</span>
          </div>`;
      })
      .join('');

    const { subtotal, shipping, total } = cartTotals();
    orderSubtotal.textContent = formatPrice(subtotal);
    orderShipping.textContent = shipping === 0 ? 'Free' : formatPrice(shipping);
    orderTotal.textContent = formatPrice(total);
  };

  // Show / hide card fields depending on the payment method
  $$('input[name="payment"]').forEach((radio) => {
    radio.addEventListener('change', () => {
      const cardFields = $('#cardFields');
      if (cardFields) cardFields.style.display = radio.value === 'Card' ? '' : 'none';
    });
  });

  /** Validate the shipping + (optional) card fields. */
  function validateCheckout() {
    const fields = {
      coName: { value: $('#coName'), error: $('#coNameError'), test: (v) => v.length >= 2, msg: 'Please enter your full name.' },
      coEmail: { value: $('#coEmail'), error: $('#coEmailError'), test: (v) => EMAIL_RE.test(v), msg: 'Please enter a valid email.' },
      coAddress: { value: $('#coAddress'), error: $('#coAddressError'), test: (v) => v.length >= 5, msg: 'Please enter your address.' },
      coCity: { value: $('#coCity'), error: $('#coCityError'), test: (v) => v.length >= 2, msg: 'Please enter your city.' },
      coZip: { value: $('#coZip'), error: $('#coZipError'), test: (v) => v.trim().length >= 3, msg: 'Please enter a postal code.' },
      coPhone: { value: $('#coPhone'), error: $('#coPhoneError'), test: (v) => v.trim().length >= 7, msg: 'Please enter a valid phone number.' }
    };

    const payment = document.querySelector('input[name="payment"]:checked').value;

    let valid = true;
    Object.values(fields).forEach(({ value, error, test, msg }) => {
      const group = value.closest('.form-group');
      const bad = !test(value.value.trim());
      group.classList.toggle('invalid', bad);
      error.textContent = bad ? msg : '';
      if (bad) valid = false;
    });

    // Card fields are required only for the "Card" method
    if (payment === 'Card') {
      const cardFields = {
        coCard: { value: $('#coCard'), error: $('#coCardError'), test: (v) => v.replace(/\s/g, '').length >= 12, msg: 'Please enter a valid card number.' },
        coExpiry: { value: $('#coExpiry'), error: $('#coExpiryError'), test: (v) => /^\d{2}\s*\/\s*\d{2}$/.test(v.trim()), msg: 'Use MM/YY format.' }
      };
      Object.values(cardFields).forEach(({ value, error, test, msg }) => {
        const group = value.closest('.form-group');
        const bad = !test(value.value.trim());
        group.classList.toggle('invalid', bad);
        error.textContent = bad ? msg : '';
        if (bad) valid = false;
      });
    }

    return valid;
  }

  placeOrder.addEventListener('click', () => {
    if (cart.length === 0) {
      showToast('Your cart is empty', 'error');
      return;
    }

    if (!validateCheckout()) {
      checkoutMsg.textContent = 'Please fix the highlighted fields.';
      checkoutMsg.className = 'form-msg error';
      return;
    }

    // Success!
    const orderNumber = 'LB-' + String(Date.now()).slice(-6);
    $('#successOrderNumber').textContent = `Order #${orderNumber}`;
    successModal.classList.add('open');
    successModal.setAttribute('aria-hidden', 'false');

    checkoutMsg.textContent = '';
    showToast('Order placed successfully!', 'success');
    emptyCart(); // clears cart, refresh UI + summary behind the modal
  });

  $$('[data-close-success]').forEach((el) => {
    el.addEventListener('click', () => {
      successModal.classList.remove('open');
      successModal.setAttribute('aria-hidden', 'true');
    });
  });

  // Clear validation as the user types on checkout
  $$('#checkoutForm input').forEach((input) => {
    input.addEventListener('input', () => {
      const group = input.closest('.form-group');
      if (group && group.classList.contains('invalid')) {
        group.classList.remove('invalid');
        const err = group.querySelector('.error-msg');
        if (err) err.textContent = '';
      }
    });
  });
}

/* ==========================================================================
   21. KEYBOARD ACCESSIBILITY
   ========================================================================== */
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    if (quickViewModal && quickViewModal.classList.contains('open')) closeQuickView();
    if (cartSidebar && cartSidebar.classList.contains('open')) closeCart();
    if (searchBar && searchBar.classList.contains('open')) toggleSearch(false);
    if (navLinks && navLinks.classList.contains('open')) toggleMenu(false);
  }
});

/* ==========================================================================
   22. INIT
   ========================================================================== */
function init() {
  initTheme();
  renderProducts();
  updateCartUI();
  observeReveals();
  buildTestimonials();
  showHeroSlide(0);
  showTestimonial(0);
  onScrollNav();

  if (PAGE === 'checkout') renderCheckout();
}

document.addEventListener('DOMContentLoaded', init);
