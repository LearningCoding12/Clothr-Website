// CLOTHR — Store (Cart + Wishlist)
// Persistent state via localStorage

const STORE_KEYS = { cart: 'clothr_cart', wishlist: 'clothr_wishlist' };

// ── Cart ─────────────────────────────────────────────────────
const Cart = {
  get() { try { return JSON.parse(localStorage.getItem(STORE_KEYS.cart)) || []; } catch { return []; } },
  save(items) { localStorage.setItem(STORE_KEYS.cart, JSON.stringify(items)); Cart.sync(); },

  add(product, size, qty = 1) {
    const items = Cart.get();
    const key = `${product.id}-${size}`;
    const existing = items.find(i => i.key === key);
    if (existing) {
      existing.quantity += qty;
    } else {
      items.push({ key, id: product.id, name: product.name, color: product.color, price: product.price, image: product.image, size, quantity: qty });
    }
    Cart.save(items);
    Cart.notify(`${product.name} added to cart`);
  },

  remove(key) { Cart.save(Cart.get().filter(i => i.key !== key)); },

  updateQty(key, qty) {
    if (qty < 1) { Cart.remove(key); return; }
    const items = Cart.get();
    const item = items.find(i => i.key === key);
    if (item) { item.quantity = qty; Cart.save(items); }
  },

  clear() { Cart.save([]); },

  count() { return Cart.get().reduce((sum, i) => sum + i.quantity, 0); },

  subtotal() { return Cart.get().reduce((sum, i) => sum + i.price * i.quantity, 0); },

  sync() {
    const count = Cart.count();
    document.querySelectorAll('.cart-count').forEach(el => {
      el.textContent = count;
      el.style.display = count > 0 ? 'flex' : 'none';
    });
  },

  notify(msg) {
    const toast = document.getElementById('toast');
    if (!toast) return;
    toast.querySelector('.toast-msg').textContent = msg;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 3000);
  }
};

// ── Wishlist ──────────────────────────────────────────────────
const Wishlist = {
  get() { try { return JSON.parse(localStorage.getItem(STORE_KEYS.wishlist)) || []; } catch { return []; } },
  save(ids) { localStorage.setItem(STORE_KEYS.wishlist, JSON.stringify(ids)); Wishlist.sync(); },

  toggle(productId) {
    const ids = Wishlist.get();
    const idx = ids.indexOf(productId);
    if (idx > -1) { ids.splice(idx, 1); } else { ids.push(productId); }
    Wishlist.save(ids);
    return idx === -1;
  },

  has(productId) { return Wishlist.get().includes(productId); },

  count() { return Wishlist.get().length; },

  sync() {
    const ids = Wishlist.get();
    document.querySelectorAll('.wishlist-count').forEach(el => {
      el.textContent = ids.length;
      el.style.display = ids.length > 0 ? 'flex' : 'none';
    });
    document.querySelectorAll('[data-wishlist-id]').forEach(btn => {
      const id = parseInt(btn.dataset.wishlistId);
      btn.classList.toggle('active', ids.includes(id));
    });
  }
};

// ── Format helpers ────────────────────────────────────────────
function formatPrice(n) {
  return '₹' + n.toLocaleString('en-IN');
}

function renderStars(rating) {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5;
  let html = '';
  for (let i = 0; i < 5; i++) {
    if (i < full) html += '<span class="star full">★</span>';
    else if (i === full && half) html += '<span class="star half">★</span>';
    else html += '<span class="star empty">★</span>';
  }
  return html;
}

function renderProductCard(product, extraClass = '') {
  const inWishlist = Wishlist.has(product.id);
  const discount = product.originalPrice ? Math.round((1 - product.price / product.originalPrice) * 100) : 0;
  return `
    <div class="product-card ${extraClass}" data-id="${product.id}">
      <div class="product-card-image">
        <a href="product-detail.html?id=${product.id}">
          <img src="${product.image}" alt="${product.name} — ${product.color}" loading="lazy">
        </a>
        ${product.badge ? `<span class="product-badge badge-${product.badge.toLowerCase().replace(/ /g,'-')}">${product.badge}</span>` : ''}
        ${discount > 0 ? `<span class="product-discount">-${discount}%</span>` : ''}
        <div class="product-actions">
          <button class="quick-view-btn" data-id="${product.id}" aria-label="Quick View">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
            Quick View
          </button>
        </div>
        <button class="wishlist-btn ${inWishlist ? 'active' : ''}" data-wishlist-id="${product.id}" aria-label="Add to wishlist">
          <svg viewBox="0 0 24 24" fill="${inWishlist ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
        </button>
      </div>
      <div class="product-card-info">
        <p class="product-category-label">${product.categoryLabel}</p>
        <a href="product-detail.html?id=${product.id}" class="product-name">${product.name}</a>
        <p class="product-color">${product.color}</p>
        <div class="product-price-row">
          <span class="product-price">${formatPrice(product.price)}</span>
          ${product.originalPrice ? `<span class="product-original-price">${formatPrice(product.originalPrice)}</span>` : ''}
        </div>
        <div class="product-rating">
          ${renderStars(product.rating)}
          <span class="review-count">(${product.reviews})</span>
        </div>
        <button class="add-to-cart-quick btn-small" data-id="${product.id}">Add to Cart</button>
      </div>
    </div>`;
}

// ── Init on every page ────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  Cart.sync();
  Wishlist.sync();

  // Wishlist toggle (delegated)
  document.addEventListener('click', e => {
    const btn = e.target.closest('[data-wishlist-id]');
    if (!btn) return;
    const id = parseInt(btn.dataset.wishlistId);
    const added = Wishlist.toggle(id);
    const svg = btn.querySelector('svg');
    if (svg) svg.setAttribute('fill', added ? 'currentColor' : 'none');
    Cart.notify(added ? 'Added to wishlist' : 'Removed from wishlist');
  });

  // Quick add to cart (no size prompt for homepage cards)
  document.addEventListener('click', e => {
    const btn = e.target.closest('.add-to-cart-quick');
    if (!btn) return;
    const product = getProductById(btn.dataset.id);
    if (!product) return;
    const size = product.sizes[Math.floor(product.sizes.length / 2)];
    Cart.add(product, size);
    btn.textContent = 'Added!';
    btn.classList.add('added');
    setTimeout(() => { btn.textContent = 'Add to Cart'; btn.classList.remove('added'); }, 2000);
  });
});
