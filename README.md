# Clothr — Premium Men's Fashion E-Commerce

A fully responsive, production-ready premium fashion e-commerce website for **Clothr**, a Gen-Z luxury men's casual wear brand with the tagline *"Be The Way You Are"*.

## Tech Stack

- **HTML5** — Semantic, SEO-optimized markup across 8 pages
- **CSS3** — Single comprehensive stylesheet (~2000 lines) with CSS custom properties, Grid, Flexbox, animations
- **Vanilla JavaScript** — Modular JS with localStorage persistence for cart and wishlist
- **Google Fonts** — Bebas Neue + Syne + Outfit + Space Mono
- **Netlify** — Static site deployment (no build step required)

## Pages

| Page | File | Description |
|------|------|-------------|
| Homepage | `index.html` | Hero, collections, lookbook, testimonials, newsletter, about |
| Shop All | `products.html` | Product grid with category filtering and sorting |
| Product Detail | `product-detail.html` | Dynamic page via URL `?id=N`, with gallery, size select, cart |
| Cart | `cart.html` | Full cart management with coupon and order summary |
| Checkout | `checkout.html` | Shipping form, payment methods, order summary |
| Wishlist | `wishlist.html` | Persisted wishlist rendered from localStorage |
| Login / Sign Up | `login.html` | Auth UI with tab switching |
| Order Confirmation | `order-confirmation.html` | Success page with tracking, order details, recommendations |

## Running Locally

No build process needed. Just serve the files:

```bash
# Using Python
python3 -m http.server 3000

# Using Node.js
npx serve .

# Using Netlify CLI
netlify dev
```

Open `http://localhost:3000`

## Product Catalog

26 products across 8 categories:
- Oversized T-Shirts (₹1,299–₹1,899)
- Premium Shirts (₹2,999–₹3,299)
- Cargo Pants (₹3,499–₹3,799)
- Co-ord Sets (₹4,499–₹4,799)
- Denim (₹3,299–₹3,499)
- Hoodies (₹4,499–₹5,999)
- Jackets (₹7,999–₹8,999)
- Basic Tees (₹1,299–₹1,899)

## Key Features

- Cinematic intro animation (3s logo reveal)
- Sticky glassmorphic navigation
- Product quick-view modal
- Sliding cart drawer
- Real-time search overlay
- Scroll-reveal animations via IntersectionObserver
- Live countdown timer for flash sales
- Cart + wishlist persisted in localStorage
- Category filtering and price sorting
- Mobile-first responsive design (breakpoints at 480/768/1024/1200px)
- Toast notifications for all user actions
