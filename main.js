// CLOTHR — Main JS (animations, navigation, UI interactions)

// ── Intro Screen ─────────────────────────────────────────────
(function () {
  const intro = document.getElementById('intro-screen');
  if (!intro) return;
  document.body.classList.add('no-scroll');
  setTimeout(() => {
    intro.classList.add('hide');
    document.body.classList.remove('no-scroll');
    setTimeout(() => { intro.style.display = 'none'; }, 700);
  }, 3000);
})();

// ── Navigation ────────────────────────────────────────────────
(function () {
  const nav = document.querySelector('.nav');
  const hamburger = document.querySelector('.hamburger');
  const mobileMenu = document.querySelector('.mobile-menu');
  if (!nav) return;

  // Scroll effect
  const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 40);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Mobile menu
  if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', () => {
      const open = hamburger.classList.toggle('open');
      mobileMenu.classList.toggle('open', open);
      document.body.classList.toggle('no-scroll', open);
    });
    mobileMenu.querySelectorAll('.mobile-nav-link').forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('open');
        mobileMenu.classList.remove('open');
        document.body.classList.remove('no-scroll');
      });
    });
  }

  // Active link
  const path = location.pathname;
  nav.querySelectorAll('.nav-link').forEach(link => {
    if (link.getAttribute('href') === path || (path === '/' && link.getAttribute('href') === '/index.html')) {
      link.classList.add('active');
    }
  });
})();

// ── Cart Drawer ───────────────────────────────────────────────
(function () {
  const overlay = document.getElementById('cart-overlay');
  const drawer = document.getElementById('cart-drawer');
  if (!overlay || !drawer) return;

  function openCart() {
    overlay.classList.add('open');
    drawer.classList.add('open');
    document.body.classList.add('no-scroll');
    renderCartDrawer();
  }
  function closeCart() {
    overlay.classList.remove('open');
    drawer.classList.remove('open');
    document.body.classList.remove('no-scroll');
  }

  document.querySelectorAll('[data-open-cart]').forEach(b => b.addEventListener('click', openCart));
  overlay.addEventListener('click', closeCart);
  document.getElementById('cart-close-btn')?.addEventListener('click', closeCart);

  function renderCartDrawer() {
    const items = Cart.get();
    const container = document.getElementById('cart-items-list');
    if (!container) return;
    if (items.length === 0) {
      container.innerHTML = `<div class="cart-empty">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 01-8 0"/></svg>
        <p>Your cart is empty</p>
        <a href="products.html" class="btn btn-outline" style="margin-top:16px;font-size:0.75rem;padding:10px 20px;">Shop Now</a>
      </div>`;
    } else {
      container.innerHTML = items.map(item => `
        <div class="cart-item">
          <img class="cart-item-img" src="${item.image}" alt="${item.name}" loading="lazy">
          <div class="cart-item-details">
            <p class="cart-item-name">${item.name}</p>
            <p class="cart-item-meta">SIZE: ${item.size} &nbsp;|&nbsp; ${item.color}</p>
            <p class="cart-item-price">${formatPrice(item.price)}</p>
            <div class="cart-item-controls">
              <button class="qty-btn" data-action="dec" data-key="${item.key}">−</button>
              <span class="qty-value">${item.quantity}</span>
              <button class="qty-btn" data-action="inc" data-key="${item.key}">+</button>
              <button class="cart-item-remove" data-remove="${item.key}">Remove</button>
            </div>
          </div>
        </div>`).join('');
    }
    const subtotalEl = document.getElementById('cart-subtotal');
    if (subtotalEl) subtotalEl.textContent = formatPrice(Cart.subtotal());
  }

  // Delegated events inside drawer
  document.addEventListener('click', e => {
    const qtyBtn = e.target.closest('.qty-btn');
    if (qtyBtn) {
      const key = qtyBtn.dataset.key;
      const items = Cart.get();
      const item = items.find(i => i.key === key);
      if (!item) return;
      const delta = qtyBtn.dataset.action === 'inc' ? 1 : -1;
      Cart.updateQty(key, item.quantity + delta);
      renderCartDrawer();
    }
    const removeBtn = e.target.closest('[data-remove]');
    if (removeBtn) { Cart.remove(removeBtn.dataset.remove); renderCartDrawer(); }
  });

  window.openCartDrawer = openCart;
  window.renderCartDrawer = renderCartDrawer;
})();

// ── Search ────────────────────────────────────────────────────
(function () {
  const overlay = document.getElementById('search-overlay');
  const input = document.getElementById('search-input');
  const results = document.getElementById('search-results');
  if (!overlay) return;

  document.querySelectorAll('[data-open-search]').forEach(b => {
    b.addEventListener('click', () => {
      overlay.classList.add('open');
      document.body.classList.add('no-scroll');
      setTimeout(() => input?.focus(), 100);
    });
  });

  document.getElementById('search-close-btn')?.addEventListener('click', closeSearch);

  function closeSearch() {
    overlay.classList.remove('open');
    document.body.classList.remove('no-scroll');
    if (input) input.value = '';
    if (results) results.innerHTML = '';
  }

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && overlay.classList.contains('open')) closeSearch();
  });

  input?.addEventListener('input', () => {
    const q = input.value.trim();
    if (!results) return;
    if (q.length < 2) { results.innerHTML = ''; return; }
    const found = searchProducts(q).slice(0, 8);
    results.innerHTML = found.length
      ? found.map(p => `
        <a href="product-detail.html?id=${p.id}" class="product-card" style="background:var(--bg-card)">
          <div class="product-card-image">
            <img src="${p.image}" alt="${p.name}" loading="lazy" style="aspect-ratio:3/4;object-fit:cover;width:100%">
          </div>
          <div class="product-card-info" style="padding:10px">
            <p class="product-name" style="font-size:0.75rem">${p.name}</p>
            <p class="product-price" style="font-size:0.75rem">${formatPrice(p.price)}</p>
          </div>
        </a>`).join('')
      : '<p style="color:var(--text-3);font-family:var(--font-mono);font-size:0.75rem;padding:20px 0;text-transform:uppercase;letter-spacing:0.2em">No results found</p>';
  });
})();

// ── Quick View Modal ──────────────────────────────────────────
(function () {
  const overlay = document.getElementById('quickview-overlay');
  if (!overlay) return;

  function closeModal() {
    overlay.classList.remove('open');
    document.body.classList.remove('no-scroll');
  }
  overlay.addEventListener('click', e => { if (e.target === overlay) closeModal(); });
  document.getElementById('quickview-close')?.addEventListener('click', closeModal);
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

  document.addEventListener('click', e => {
    const btn = e.target.closest('.quick-view-btn');
    if (!btn) return;
    const product = getProductById(btn.dataset.id);
    if (!product) return;
    openQuickView(product);
  });

  function openQuickView(product) {
    const discount = product.originalPrice ? Math.round((1 - product.price / product.originalPrice) * 100) : 0;
    overlay.innerHTML = `
      <div class="modal-box">
        <div class="modal-grid">
          <div class="modal-image">
            <img src="${product.image}" alt="${product.name}" loading="lazy">
          </div>
          <div class="modal-content">
            <button class="modal-close" id="quickview-close">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
            </button>
            <p class="modal-category">${product.categoryLabel}</p>
            <h2 class="modal-name">${product.name}</h2>
            <p class="modal-color-tag">${product.color}</p>
            <p class="modal-price">${formatPrice(product.price)}
              ${product.originalPrice ? `<span class="modal-original-price">${formatPrice(product.originalPrice)}</span>` : ''}
              ${discount > 0 ? `<span class="product-badge badge-best-seller" style="font-size:0.65rem;padding:3px 8px;margin-left:8px">-${discount}%</span>` : ''}
            </p>
            <div class="product-rating" style="margin:12px 0">
              ${renderStars(product.rating)}
              <span class="review-count">(${product.reviews} reviews)</span>
            </div>
            <p class="modal-desc">${product.description}</p>
            <hr class="divider" style="margin:20px 0">
            <p class="size-label">Select Size</p>
            <div class="sizes-grid">
              ${product.sizes.map((s, i) => `<button class="size-btn${i === 0 ? ' selected' : ''}" data-size="${s}">${s}</button>`).join('')}
            </div>
            <div class="modal-actions">
              <button class="modal-cart-btn" data-product-id="${product.id}">Add to Cart</button>
              <button class="btn btn-outline" onclick="window.location='product-detail.html?id=${product.id}'">View Full Details</button>
            </div>
          </div>
        </div>
      </div>`;
    overlay.classList.add('open');
    document.body.classList.add('no-scroll');

    // Re-wire events
    overlay.querySelector('#quickview-close')?.addEventListener('click', closeModal);
    overlay.querySelectorAll('.size-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        overlay.querySelectorAll('.size-btn').forEach(b => b.classList.remove('selected'));
        btn.classList.add('selected');
      });
    });
    overlay.querySelector('.modal-cart-btn')?.addEventListener('click', () => {
      const size = overlay.querySelector('.size-btn.selected')?.dataset.size || product.sizes[0];
      Cart.add(product, size);
      closeModal();
    });
  }
})();

// ── Scroll Reveal ─────────────────────────────────────────────
(function () {
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });
  document.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach(el => io.observe(el));
})();

// ── Countdown Timer ───────────────────────────────────────────
(function () {
  const els = {
    h: document.getElementById('cd-hours'),
    m: document.getElementById('cd-mins'),
    s: document.getElementById('cd-secs')
  };
  if (!els.h) return;
  let end = new Date();
  end.setHours(end.getHours() + 14, end.getMinutes() + 37, end.getSeconds() + 22);
  function tick() {
    const diff = end - Date.now();
    if (diff <= 0) return;
    const h = Math.floor(diff / 3600000);
    const m = Math.floor((diff % 3600000) / 60000);
    const s = Math.floor((diff % 60000) / 1000);
    if (els.h) els.h.textContent = String(h).padStart(2, '0');
    if (els.m) els.m.textContent = String(m).padStart(2, '0');
    if (els.s) els.s.textContent = String(s).padStart(2, '0');
  }
  tick();
  setInterval(tick, 1000);
})();

// ── Newsletter ────────────────────────────────────────────────
document.querySelectorAll('.newsletter-form').forEach(form => {
  form.addEventListener('submit', e => {
    e.preventDefault();
    const input = form.querySelector('input');
    if (!input?.value) return;
    const btn = form.querySelector('.newsletter-btn');
    if (btn) { btn.textContent = 'Subscribed!'; btn.style.background = '#16a34a'; }
    input.value = '';
    setTimeout(() => {
      if (btn) { btn.textContent = 'Subscribe'; btn.style.background = ''; }
    }, 3000);
  });
});

// ── Filter Tabs ───────────────────────────────────────────────
document.querySelectorAll('.tab-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const group = btn.closest('[data-tabs]') || btn.parentElement.parentElement;
    group.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const panel = btn.dataset.tab;
    document.querySelectorAll('.tab-panel').forEach(p => {
      p.classList.toggle('active', p.dataset.panel === panel);
    });
  });
});

// ── Product Image Gallery (detail page) ──────────────────────
(function () {
  const mainImg = document.getElementById('product-main-img');
  if (!mainImg) return;
  document.querySelectorAll('.product-thumb').forEach(thumb => {
    thumb.addEventListener('click', () => {
      mainImg.src = thumb.dataset.src || thumb.src;
      document.querySelectorAll('.product-thumb').forEach(t => t.classList.remove('active'));
      thumb.classList.add('active');
    });
  });
})();

// ── Size selector (detail page) ───────────────────────────────
document.querySelectorAll('.pd-size-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    btn.closest('.pd-sizes')?.querySelectorAll('.pd-size-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
  });
});

// ── Qty selector (detail page) ────────────────────────────────
(function () {
  const display = document.getElementById('pd-qty-display');
  if (!display) return;
  let qty = 1;
  document.getElementById('pd-qty-dec')?.addEventListener('click', () => { if (qty > 1) { qty--; display.textContent = qty; } });
  document.getElementById('pd-qty-inc')?.addEventListener('click', () => { if (qty < 10) { qty++; display.textContent = qty; } });

  document.getElementById('pd-add-to-cart')?.addEventListener('click', () => {
    const id = document.getElementById('pd-add-to-cart').dataset.id;
    const product = getProductById(id);
    if (!product) return;
    const size = document.querySelector('.pd-size-btn.active')?.textContent || product.sizes[0];
    Cart.add(product, size, qty);
    if (typeof openCartDrawer === 'function') openCartDrawer();
  });
})();

// ── Cart Page ─────────────────────────────────────────────────
(function () {
  const cartTable = document.getElementById('cart-page-table');
  if (!cartTable) return;

  function renderCartPage() {
    const items = Cart.get();
    const tbody = document.getElementById('cart-page-tbody');
    const summary = document.getElementById('cart-page-summary');
    if (!tbody) return;

    if (items.length === 0) {
      tbody.innerHTML = `<tr><td colspan="5" style="text-align:center;padding:60px 0;color:var(--text-3);font-family:var(--font-mono);font-size:0.75rem;letter-spacing:0.2em;text-transform:uppercase">Your cart is empty — <a href="products.html" style="color:var(--accent)">Shop Now</a></td></tr>`;
    } else {
      tbody.innerHTML = items.map(item => `
        <tr>
          <td><div class="cart-product-cell">
            <img class="cart-product-img" src="${item.image}" alt="${item.name}" loading="lazy">
            <div>
              <p class="cart-product-name">${item.name}</p>
              <p class="cart-product-meta">SIZE: ${item.size} &nbsp;·&nbsp; ${item.color}</p>
            </div>
          </div></td>
          <td class="cart-price-cell">${formatPrice(item.price)}</td>
          <td><div class="cart-qty-input">
            <button class="cart-qty-btn" data-page-dec="${item.key}">−</button>
            <span class="cart-qty-num">${item.quantity}</span>
            <button class="cart-qty-btn" data-page-inc="${item.key}">+</button>
          </div></td>
          <td class="cart-price-cell">${formatPrice(item.price * item.quantity)}</td>
          <td><button class="cart-remove-btn" data-page-remove="${item.key}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14H6L5 6"/><path d="M10 11v6M14 11v6"/></svg></button></td>
        </tr>`).join('');
    }

    if (summary) {
      const sub = Cart.subtotal();
      const shipping = sub > 999 ? 0 : 99;
      const tax = Math.round(sub * 0.05);
      const total = sub + shipping + tax;
      summary.innerHTML = `
        <div class="summary-row"><span class="summary-label">Subtotal</span><span class="summary-value">${formatPrice(sub)}</span></div>
        <div class="summary-row"><span class="summary-label">Shipping</span><span class="summary-value ${shipping === 0 ? 'free-tag' : ''}">${shipping === 0 ? 'FREE' : formatPrice(shipping)}</span></div>
        <div class="summary-row"><span class="summary-label">Tax (5%)</span><span class="summary-value">${formatPrice(tax)}</span></div>
        <hr class="divider" style="margin:8px 0">
        <div class="summary-row total"><span class="summary-label" style="color:var(--white)">Total</span><span class="total-price" style="color:var(--accent)">${formatPrice(total)}</span></div>`;
    }
  }

  renderCartPage();

  document.addEventListener('click', e => {
    if (e.target.closest('[data-page-dec]')) {
      const key = e.target.closest('[data-page-dec]').dataset.pageDec;
      const item = Cart.get().find(i => i.key === key);
      if (item) { Cart.updateQty(key, item.quantity - 1); renderCartPage(); }
    }
    if (e.target.closest('[data-page-inc]')) {
      const key = e.target.closest('[data-page-inc]').dataset.pageInc;
      const item = Cart.get().find(i => i.key === key);
      if (item) { Cart.updateQty(key, item.quantity + 1); renderCartPage(); }
    }
    if (e.target.closest('[data-page-remove]')) {
      Cart.remove(e.target.closest('[data-page-remove]').dataset.pageRemove);
      renderCartPage();
    }
  });

  // Coupon
  document.getElementById('apply-coupon')?.addEventListener('click', () => {
    const val = document.getElementById('coupon-input')?.value.trim().toUpperCase();
    if (val === 'CLOTHR10') Cart.notify('10% discount applied!');
    else if (val === 'WELCOME20') Cart.notify('20% welcome discount applied!');
    else Cart.notify('Invalid coupon code');
  });
})();

// ── Wishlist Page ─────────────────────────────────────────────
(function () {
  const container = document.getElementById('wishlist-grid');
  if (!container) return;
  function renderWishlist() {
    const ids = Wishlist.get();
    if (ids.length === 0) {
      container.innerHTML = `<div class="wishlist-empty" style="grid-column:1/-1">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
        <p style="color:var(--text-2);font-family:var(--font-head);font-size:1.1rem;font-weight:600">Your wishlist is empty</p>
        <p style="color:var(--text-3);font-size:0.875rem">Save items you love and come back to them anytime.</p>
        <a href="products.html" class="btn btn-primary" style="margin-top:24px">Explore Collection</a>
      </div>`;
    } else {
      container.innerHTML = ids.map(id => {
        const p = getProductById(id);
        return p ? renderProductCard(p) : '';
      }).join('');
    }
  }
  renderWishlist();
  document.addEventListener('click', e => {
    if (e.target.closest('[data-wishlist-id]')) setTimeout(renderWishlist, 100);
  });
})();

// ── Products Page ─────────────────────────────────────────────
(function () {
  const grid = document.getElementById('products-main-grid');
  if (!grid) return;

  const params = new URLSearchParams(location.search);
  let activeCategory = params.get('category') || 'all';
  let activeSort = 'featured';
  let activeTag = params.get('tag') || 'all';

  function getFiltered() {
    let list = [...PRODUCTS];
    if (activeCategory !== 'all') list = list.filter(p => p.category === activeCategory);
    if (activeTag === 'bestseller') list = list.filter(p => p.tags.includes('Best Seller'));
    if (activeTag === 'newarrival') list = list.filter(p => p.tags.includes('New Arrival'));
    if (activeTag === 'limited') list = list.filter(p => p.tags.includes('Limited Edition'));
    if (activeSort === 'price-asc') list.sort((a, b) => a.price - b.price);
    if (activeSort === 'price-desc') list.sort((a, b) => b.price - a.price);
    if (activeSort === 'rating') list.sort((a, b) => b.rating - a.rating);
    return list;
  }

  function render() {
    const list = getFiltered();
    const count = document.getElementById('products-count');
    if (count) count.textContent = `${list.length} Products`;
    grid.innerHTML = list.length
      ? list.map(p => renderProductCard(p)).join('')
      : `<div style="grid-column:1/-1;text-align:center;padding:80px 0;color:var(--text-3);font-family:var(--font-mono);font-size:0.75rem;letter-spacing:0.2em;text-transform:uppercase">No products found</div>`;
    Wishlist.sync();
  }

  // Sort
  document.getElementById('sort-select')?.addEventListener('change', e => {
    activeSort = e.target.value;
    render();
  });

  // Category filter buttons
  document.querySelectorAll('[data-filter-cat]').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-filter-cat]').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeCategory = btn.dataset.filterCat;
      render();
    });
    if (btn.dataset.filterCat === activeCategory) btn.classList.add('active');
  });

  render();
})();

// ── Product Detail Page ───────────────────────────────────────
(function () {
  const wrapper = document.getElementById('product-detail-wrapper');
  if (!wrapper) return;
  const params = new URLSearchParams(location.search);
  const product = getProductById(params.get('id'));
  if (!product) { wrapper.innerHTML = '<div class="container" style="padding:120px 40px;text-align:center"><p style="color:var(--text-3)">Product not found.</p><a href="products.html" class="btn btn-outline" style="margin-top:20px">Back to Shop</a></div>'; return; }

  document.title = `${product.name} — ${product.color} | Clothr`;

  const relatedProducts = PRODUCTS.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4);

  wrapper.innerHTML = `
    <div class="section" style="padding-top:calc(var(--nav-h) + 40px)">
      <div class="container">
        <div class="breadcrumb">
          <a href="index.html">Home</a><span>›</span>
          <a href="products.html">Shop</a><span>›</span>
          <a href="products.html?category=${product.category}">${product.categoryLabel}</a><span>›</span>
          <span style="color:var(--text)">${product.name}</span>
        </div>
        <div class="product-detail-grid">
          <div>
            <img id="product-main-img" class="product-main-image" src="${product.images[0]}" alt="${product.name}">
            ${product.images.length > 1 ? `<div class="product-thumbnails" style="flex-direction:row">
              ${product.images.map((img, i) => `<img class="product-thumb ${i===0?'active':''}" src="${img}" data-src="${img}" alt="${product.name}" loading="lazy">`).join('')}
            </div>` : ''}
          </div>
          <div class="product-detail-right">
            <p class="pd-category">${product.categoryLabel}</p>
            <h1 class="pd-name">${product.name}</h1>
            <p class="pd-color">${product.color}</p>
            <div>
              <span class="pd-price">${formatPrice(product.price)}</span>
              ${product.originalPrice ? `<span class="pd-original-price">${formatPrice(product.originalPrice)}</span>` : ''}
              ${product.badge ? `<span class="product-badge badge-${product.badge.toLowerCase().replace(/ /g,'-')}" style="margin-left:12px">${product.badge}</span>` : ''}
            </div>
            <div class="pd-rating" style="margin:12px 0 0">
              ${renderStars(product.rating)}
              <span class="review-count">${product.rating} (${product.reviews} reviews)</span>
            </div>
            <hr class="pd-divider">
            <p class="pd-section-title">Select Size</p>
            <div class="pd-sizes">
              ${product.sizes.map((s,i) => `<button class="pd-size-btn ${i===0?'active':''}" data-size="${s}">${s}</button>`).join('')}
            </div>
            <p class="pd-section-title">Quantity</p>
            <div class="pd-qty">
              <button class="pd-qty-btn" id="pd-qty-dec">−</button>
              <span class="pd-qty-val" id="pd-qty-display">1</span>
              <button class="pd-qty-btn" id="pd-qty-inc">+</button>
            </div>
            <div class="pd-cart-actions">
              <button class="pd-cart-btn" id="pd-add-to-cart" data-id="${product.id}">Add to Cart</button>
              <button class="pd-wish-btn" data-wishlist-id="${product.id}">
                <svg viewBox="0 0 24 24" fill="${Wishlist.has(product.id)?'currentColor':'none'}" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
                ${Wishlist.has(product.id) ? 'Saved to Wishlist' : 'Add to Wishlist'}
              </button>
            </div>
            <hr class="pd-divider">
            <p class="pd-section-title">Product Details</p>
            <p style="color:var(--text-2);font-size:0.875rem;line-height:1.8;margin-bottom:16px">${product.description}</p>
            <ul class="pd-details">
              ${product.details.map(d => `<li>${d}</li>`).join('')}
            </ul>
          </div>
        </div>
      </div>
    </div>
    ${relatedProducts.length ? `
    <div class="section" style="padding-top:0">
      <div class="container">
        <div class="section-header">
          <p class="label">You May Also Like</p>
          <h2 class="section-title">RELATED <span class="accent">PIECES</span></h2>
        </div>
        <div class="products-grid" style="grid-template-columns:repeat(auto-fill,minmax(240px,1fr))">
          ${relatedProducts.map(p => renderProductCard(p)).join('')}
        </div>
      </div>
    </div>` : ''}`;

  Wishlist.sync();
})();

// ── Checkout Page ─────────────────────────────────────────────
(function () {
  const form = document.getElementById('checkout-form');
  if (!form) return;

  // Render order summary
  const summaryContainer = document.getElementById('checkout-summary');
  if (summaryContainer) {
    const items = Cart.get();
    const sub = Cart.subtotal();
    const shipping = sub > 999 ? 0 : 99;
    const tax = Math.round(sub * 0.05);
    const total = sub + shipping + tax;
    summaryContainer.innerHTML = `
      ${items.map(item => `
        <div style="display:flex;gap:12px;padding:12px 0;border-bottom:1px solid var(--border)">
          <img src="${item.image}" style="width:60px;height:75px;object-fit:cover;border-radius:2px;flex-shrink:0" alt="${item.name}">
          <div style="flex:1">
            <p style="font-family:var(--font-head);font-size:0.8rem;font-weight:600">${item.name}</p>
            <p style="font-family:var(--font-mono);font-size:0.6rem;color:var(--text-3);margin:3px 0">${item.color} / ${item.size}</p>
            <p style="font-family:var(--font-mono);font-size:0.8rem;font-weight:700">${formatPrice(item.price)} × ${item.quantity}</p>
          </div>
        </div>`).join('')}
      <div class="summary-row"><span class="summary-label">Subtotal</span><span>${formatPrice(sub)}</span></div>
      <div class="summary-row"><span class="summary-label">Shipping</span><span class="${shipping===0?'free-tag':''}">${shipping===0?'FREE':formatPrice(shipping)}</span></div>
      <div class="summary-row"><span class="summary-label">Tax (5%)</span><span>${formatPrice(tax)}</span></div>
      <hr class="divider" style="margin:8px 0">
      <div class="summary-row total"><span style="color:var(--white);font-weight:700">Total</span><span style="color:var(--accent);font-family:var(--font-mono);font-weight:700;font-size:1.2rem">${formatPrice(total)}</span></div>`;
  }

  // Payment method select
  document.querySelectorAll('.payment-method').forEach(pm => {
    pm.addEventListener('click', () => {
      document.querySelectorAll('.payment-method').forEach(p => p.classList.remove('selected'));
      pm.classList.add('selected');
      pm.querySelector('input')?.click();
    });
  });

  form.addEventListener('submit', e => {
    e.preventDefault();
    const items = Cart.get();
    const sub = Cart.subtotal();
    const shipping = sub > 999 ? 0 : 99;
    const tax = Math.round(sub * 0.05);
    const total = sub + shipping + tax;
    const address = [
      form.querySelector('[name="address"]')?.value,
      form.querySelector('[name="city"]')?.value,
      form.querySelector('[name="state"]')?.value,
      form.querySelector('[name="pincode"]')?.value
    ].filter(Boolean).join(', ');

    const order = {
      id: 'CLT' + Date.now().toString(36).toUpperCase(),
      date: new Date().toLocaleDateString('en-IN', {day:'numeric',month:'long',year:'numeric'}),
      delivery: new Date(Date.now() + 5*86400000).toLocaleDateString('en-IN', {day:'numeric',month:'long',year:'numeric'}),
      payment: form.querySelector('.payment-method.selected .payment-method-label')?.textContent || 'UPI',
      address, sub, shipping, tax, total, items
    };
    localStorage.setItem('clothr_last_order', JSON.stringify(order));
    Cart.clear();
    window.location.href = 'order-confirmation.html';
  });
})();

// ── Order Confirmation Page ───────────────────────────────────
(function () {
  const page = document.getElementById('order-confirmation-page');
  if (!page) return;
  const order = JSON.parse(localStorage.getItem('clothr_last_order') || 'null');

  if (!order) {
    // Demo order if no real order
    const demoItems = getFeaturedProducts().slice(0, 2).map(p => ({ ...p, size: p.sizes[1] || p.sizes[0], quantity: 1, key: p.id + '-M' }));
    const sub = demoItems.reduce((s, i) => s + i.price, 0);
    Object.assign(order || {}, {
      id: 'CLT4X8K2P',
      date: new Date().toLocaleDateString('en-IN', {day:'numeric',month:'long',year:'numeric'}),
      delivery: new Date(Date.now() + 5*86400000).toLocaleDateString('en-IN', {day:'numeric',month:'long',year:'numeric'}),
      payment: 'UPI',
      address: '42, Linking Road, Bandra West, Mumbai, Maharashtra — 400050',
      sub, shipping: 0, tax: Math.round(sub*0.05), total: sub + Math.round(sub*0.05),
      items: demoItems
    });
  }
  if (!order) return;

  document.getElementById('order-id').textContent = order.id;
  document.getElementById('order-date').textContent = order.date;
  document.getElementById('order-delivery').textContent = order.delivery;
  document.getElementById('order-payment').textContent = order.payment;
  document.getElementById('order-address').textContent = order.address;
  document.getElementById('order-subtotal').textContent = formatPrice(order.sub);
  document.getElementById('order-shipping').textContent = order.shipping === 0 ? 'FREE' : formatPrice(order.shipping);
  document.getElementById('order-tax').textContent = formatPrice(order.tax);
  document.getElementById('order-total').textContent = formatPrice(order.total);

  const itemsContainer = document.getElementById('order-items-list');
  if (itemsContainer && order.items) {
    itemsContainer.innerHTML = order.items.map(item => `
      <div class="order-item">
        <img src="${item.image || item.images?.[0]}" alt="${item.name}" loading="lazy">
        <div class="order-item-details">
          <p class="order-item-name">${item.name}</p>
          <p class="order-item-meta">COLOR: ${item.color} &nbsp;·&nbsp; SIZE: ${item.size} &nbsp;·&nbsp; QTY: ${item.quantity}</p>
          <p class="order-item-price">${formatPrice(item.price * item.quantity)}</p>
        </div>
      </div>`).join('');
  }

  // Recommended products
  const recContainer = document.getElementById('order-recommended');
  if (recContainer) {
    const recs = getTrendingProducts().filter(p => !order.items?.find(i => i.id === p.id)).slice(0, 4);
    recContainer.innerHTML = recs.map(p => renderProductCard(p)).join('');
    Wishlist.sync();
  }
})();
