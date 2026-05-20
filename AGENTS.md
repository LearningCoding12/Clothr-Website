# AGENTS.md — Clothr Project Architecture

## Overview

Pure HTML/CSS/JS static site — no framework, no build pipeline. Deploy directory is the repository root (`/`). Netlify serves `index.html` as the entry point.

## Directory Structure

```
/
├── index.html              # Homepage
├── products.html           # Product listing page
├── product-detail.html     # Product detail (JS-rendered via ?id=N)
├── cart.html               # Full cart page
├── checkout.html           # Checkout form
├── wishlist.html           # Wishlist page
├── login.html              # Login / Sign Up
├── order-confirmation.html # Post-purchase confirmation
├── css/
│   └── style.css           # Complete design system — ALL styles live here
├── js/
│   ├── products-data.js    # Product catalog (26 products) + helper functions
│   ├── store.js            # Cart + Wishlist state (localStorage) + renderProductCard()
│   └── main.js             # All UI interactions, animations, page-specific logic
├── netlify.toml            # Build settings + cache headers
├── README.md
└── AGENTS.md
```

## Script Load Order (every page)

All pages load scripts in this exact order at the bottom of `<body>`:
1. `js/products-data.js` — defines `PRODUCTS`, `CATEGORIES`, and query functions
2. `js/store.js` — defines `Cart`, `Wishlist`, `formatPrice()`, `renderStars()`, `renderProductCard()`
3. `js/main.js` — wires up all interactivity; calls into store.js and products-data.js

**Never reorder these — later scripts depend on earlier ones.**

## State Management

- **Cart**: `localStorage['clothr_cart']` — array of `{ key, id, name, color, price, image, size, quantity }`
- **Wishlist**: `localStorage['clothr_wishlist']` — array of product IDs (integers)
- **Last Order**: `localStorage['clothr_last_order']` — written by checkout, read by order-confirmation.html

## Key Design Tokens (CSS Variables)

All colors and fonts are CSS custom properties in `:root` at the top of `css/style.css`:

| Variable | Value | Usage |
|----------|-------|-------|
| `--bg` | `#0A0A0A` | Page background |
| `--accent` | `#D90429` | Primary accent (red) |
| `--glass` | `rgba(255,255,255,0.04)` | Glassmorphism fill |
| `--font-display` | Bebas Neue | Hero text, section titles |
| `--font-head` | Syne | Headings, nav, buttons |
| `--font-body` | Outfit | Body text |
| `--font-mono` | Space Mono | Prices, labels, badges |

## Routing Pattern

Product detail page uses query params: `product-detail.html?id=1`
Products page filter: `products.html?category=hoodies` or `products.html?tag=bestseller`

`main.js` reads `new URLSearchParams(location.search)` on page load to initialize state.

## Adding Products

Edit `js/products-data.js` and add an object to the `PRODUCTS` array. Required fields: `id` (unique int), `name`, `slug`, `category`, `categoryLabel`, `color`, `colorHex`, `price`, `sizes`, `description`, `details`, `image`, `images`, `rating`, `reviews`, `badge` (or null), `tags` (array), `inStock`.

## Adding Pages

1. Copy the nav/footer HTML block from any existing page
2. Include the 3 script tags at bottom of body
3. Add `id="cart-overlay"`, `id="cart-drawer"`, and related IDs for cart drawer to work
4. The toast `#toast` element must be present for notifications

## Shared DOM IDs (required on every page)

- `#cart-overlay`, `#cart-drawer`, `#cart-close-btn`, `#cart-items-list`, `#cart-subtotal` — cart drawer
- `#toast`, `.toast-msg` — notifications
- `[data-open-cart]` — triggers cart open
- `.cart-count`, `.wishlist-count` — badge counters (auto-updated by store.js)

## Animation System

Scroll-reveal uses CSS classes + IntersectionObserver in `main.js`:
- `.reveal` — fade up from 40px
- `.reveal-left` / `.reveal-right` — slide from sides
- `.reveal-delay-1` through `.reveal-delay-4` — staggered 0.1s increments

Add class to any element to animate it on scroll.

## Conventions

- All monetary values are integers (paise-free) in INR, formatted via `formatPrice(n)` which uses `toLocaleString('en-IN')`
- Product IDs are stable integers — do not renumber existing products
- Category IDs use kebab-case: `oversized-tshirts`, `premium-shirts`, `cargo-pants`, `coord-sets`, `denim`, `hoodies`, `jackets`, `basic-tees`
- Images use `picsum.photos/seed/clothr-[id]/600/750` pattern for consistent placeholder images
