// CLOTHR — Product Catalog
// 26+ products across 8 categories

const PRODUCTS = [
  // ── OVERSIZED T-SHIRTS ──────────────────────────────────
  {
    id: 1,
    name: "Essential Oversized Tee",
    slug: "essential-oversized-tee-black",
    category: "oversized-tshirts",
    categoryLabel: "Oversized T-Shirts",
    color: "Black",
    colorHex: "#0A0A0A",
    price: 1499,
    originalPrice: 1999,
    sizes: ["XS","S","M","L","XL","XXL"],
    description: "Crafted from 240GSM heavyweight cotton with a relaxed silhouette designed for elevated everyday wear. Dropped shoulders and an extended hem deliver an effortlessly premium, street-ready look.",
    details: ["240GSM heavyweight cotton","Relaxed oversized fit","Dropped shoulder construction","Ribbed crew neck","Pre-washed for softness"],
    image: "https://picsum.photos/seed/clothr-001/600/750",
    images: ["https://picsum.photos/seed/clothr-001/600/750","https://picsum.photos/seed/clothr-001b/600/750","https://picsum.photos/seed/clothr-001c/600/750"],
    rating: 4.8, reviews: 312,
    badge: "Best Seller", tags: ["Best Seller"],
    inStock: true, featured: true, trending: true
  },
  {
    id: 2,
    name: "Essential Oversized Tee",
    slug: "essential-oversized-tee-white",
    category: "oversized-tshirts",
    categoryLabel: "Oversized T-Shirts",
    color: "White",
    colorHex: "#F5F5F5",
    price: 1499,
    originalPrice: 1999,
    sizes: ["XS","S","M","L","XL","XXL"],
    description: "Crafted from 240GSM heavyweight cotton with a relaxed silhouette designed for elevated everyday wear. Dropped shoulders and an extended hem deliver an effortlessly premium, street-ready look.",
    details: ["240GSM heavyweight cotton","Relaxed oversized fit","Dropped shoulder construction","Ribbed crew neck","Pre-washed for softness"],
    image: "https://picsum.photos/seed/clothr-002/600/750",
    images: ["https://picsum.photos/seed/clothr-002/600/750","https://picsum.photos/seed/clothr-002b/600/750"],
    rating: 4.7, reviews: 218,
    badge: "Best Seller", tags: ["Best Seller"],
    inStock: true, featured: true, trending: false
  },
  {
    id: 3,
    name: "Essential Oversized Tee",
    slug: "essential-oversized-tee-vintage-red",
    category: "oversized-tshirts",
    categoryLabel: "Oversized T-Shirts",
    color: "Vintage Red",
    colorHex: "#8B1A1A",
    price: 1699,
    originalPrice: null,
    sizes: ["XS","S","M","L","XL","XXL"],
    description: "Our signature oversized silhouette in a rich, garment-dyed vintage red. Each piece develops a unique character over time, making it distinctly yours.",
    details: ["240GSM garment-dyed cotton","Each piece unique","Oversized relaxed fit","Double-stitched seams"],
    image: "https://picsum.photos/seed/clothr-003/600/750",
    images: ["https://picsum.photos/seed/clothr-003/600/750","https://picsum.photos/seed/clothr-003b/600/750"],
    rating: 4.9, reviews: 97,
    badge: "New Arrival", tags: ["New Arrival"],
    inStock: true, featured: false, trending: true
  },
  {
    id: 4,
    name: "Shadow Drop Oversized Tee",
    slug: "shadow-drop-oversized-tee",
    category: "oversized-tshirts",
    categoryLabel: "Oversized T-Shirts",
    color: "Washed Black",
    colorHex: "#1C1C1C",
    price: 1899,
    originalPrice: null,
    sizes: ["S","M","L","XL","XXL"],
    description: "A collector's piece for the fashion-conscious. The Shadow Drop features tonal graphic print on heavyweight washed cotton — minimal, cryptic, unmistakably Clothr.",
    details: ["280GSM washed cotton","Tonal chest graphic","Extended back hem","Limited production run"],
    image: "https://picsum.photos/seed/clothr-004/600/750",
    images: ["https://picsum.photos/seed/clothr-004/600/750","https://picsum.photos/seed/clothr-004b/600/750"],
    rating: 4.9, reviews: 54,
    badge: "Limited Edition", tags: ["Limited Edition"],
    inStock: true, featured: true, trending: true
  },

  // ── PREMIUM SHIRTS ───────────────────────────────────────
  {
    id: 5,
    name: "Relaxed Oxford Shirt",
    slug: "relaxed-oxford-shirt-white",
    category: "premium-shirts",
    categoryLabel: "Premium Shirts",
    color: "Optic White",
    colorHex: "#F8F8F6",
    price: 2999,
    originalPrice: 3799,
    sizes: ["S","M","L","XL","XXL"],
    description: "A redefinition of the classic Oxford shirt. Cut from fine 100-thread cotton with a slightly oversized, relaxed silhouette — refined enough for dinners, casual enough for the street.",
    details: ["100% premium Oxford cotton","Box-cut relaxed silhouette","Pearlescent buttons","Single chest pocket","Machine washable"],
    image: "https://picsum.photos/seed/clothr-005/600/750",
    images: ["https://picsum.photos/seed/clothr-005/600/750","https://picsum.photos/seed/clothr-005b/600/750"],
    rating: 4.7, reviews: 183,
    badge: "Best Seller", tags: ["Best Seller"],
    inStock: true, featured: true, trending: false
  },
  {
    id: 6,
    name: "Relaxed Oxford Shirt",
    slug: "relaxed-oxford-shirt-black",
    category: "premium-shirts",
    categoryLabel: "Premium Shirts",
    color: "Midnight Black",
    colorHex: "#0A0A0A",
    price: 2999,
    originalPrice: 3799,
    sizes: ["S","M","L","XL","XXL"],
    description: "The Oxford shirt in its most refined form. Midnight black cotton that dresses up or down effortlessly — the cornerstone of a modern wardrobe.",
    details: ["100% premium Oxford cotton","Box-cut relaxed silhouette","Matte black buttons","Single chest pocket"],
    image: "https://picsum.photos/seed/clothr-006/600/750",
    images: ["https://picsum.photos/seed/clothr-006/600/750","https://picsum.photos/seed/clothr-006b/600/750"],
    rating: 4.6, reviews: 142,
    badge: null, tags: [],
    inStock: true, featured: false, trending: false
  },
  {
    id: 7,
    name: "Linen Resort Shirt",
    slug: "linen-resort-shirt-stone",
    category: "premium-shirts",
    categoryLabel: "Premium Shirts",
    color: "Stone",
    colorHex: "#BEB5A8",
    price: 3299,
    originalPrice: null,
    sizes: ["S","M","L","XL","XXL"],
    description: "Premium European linen in a relaxed resort cut. Breathable, structured and effortlessly textured — an instant wardrobe elevation for warm days and summer nights.",
    details: ["100% European linen","Resort-cut relaxed fit","Camp collar","Natural texture"],
    image: "https://picsum.photos/seed/clothr-007/600/750",
    images: ["https://picsum.photos/seed/clothr-007/600/750","https://picsum.photos/seed/clothr-007b/600/750"],
    rating: 4.8, reviews: 76,
    badge: "New Arrival", tags: ["New Arrival"],
    inStock: true, featured: true, trending: true
  },

  // ── CARGO PANTS ──────────────────────────────────────────
  {
    id: 8,
    name: "Tactical Cargo Pant",
    slug: "tactical-cargo-pant-black",
    category: "cargo-pants",
    categoryLabel: "Cargo Pants",
    color: "Jet Black",
    colorHex: "#0A0A0A",
    price: 3499,
    originalPrice: 4499,
    sizes: ["28","30","32","34","36"],
    description: "The cargo pant reinvented for modern streetwear. Six-pocket utility design in heavyweight twill, tapered for a clean silhouette without sacrificing function.",
    details: ["Heavy cotton twill blend","Tapered leg","Six-pocket design","Adjustable ankle cinch","YKK zippers"],
    image: "https://picsum.photos/seed/clothr-008/600/750",
    images: ["https://picsum.photos/seed/clothr-008/600/750","https://picsum.photos/seed/clothr-008b/600/750"],
    rating: 4.9, reviews: 267,
    badge: "Best Seller", tags: ["Best Seller"],
    inStock: true, featured: true, trending: true
  },
  {
    id: 9,
    name: "Tactical Cargo Pant",
    slug: "tactical-cargo-pant-olive",
    category: "cargo-pants",
    categoryLabel: "Cargo Pants",
    color: "Military Olive",
    colorHex: "#4A5240",
    price: 3499,
    originalPrice: 4499,
    sizes: ["28","30","32","34","36"],
    description: "Military-inspired utility in an earthy olive tone. The Tactical Cargo Pant pairs effortlessly with neutrals and makes a statement on its own terms.",
    details: ["Heavy cotton twill blend","Tapered leg","Six-pocket design","Adjustable ankle cinch"],
    image: "https://picsum.photos/seed/clothr-009/600/750",
    images: ["https://picsum.photos/seed/clothr-009/600/750","https://picsum.photos/seed/clothr-009b/600/750"],
    rating: 4.7, reviews: 189,
    badge: null, tags: [],
    inStock: true, featured: false, trending: true
  },
  {
    id: 10,
    name: "Wide Leg Cargo",
    slug: "wide-leg-cargo-stone",
    category: "cargo-pants",
    categoryLabel: "Cargo Pants",
    color: "Stone",
    colorHex: "#C8C0B4",
    price: 3799,
    originalPrice: null,
    sizes: ["28","30","32","34","36"],
    description: "An architectural take on the cargo pant. Wide-leg silhouette with tonal stitching creates a relaxed, fashion-forward look that translates from studio to street.",
    details: ["Soft cotton canvas","Wide-leg cut","Tonal stitching","Side cargo pockets"],
    image: "https://picsum.photos/seed/clothr-010/600/750",
    images: ["https://picsum.photos/seed/clothr-010/600/750","https://picsum.photos/seed/clothr-010b/600/750"],
    rating: 4.8, reviews: 61,
    badge: "New Arrival", tags: ["New Arrival"],
    inStock: true, featured: false, trending: true
  },

  // ── CO-ORD SETS ───────────────────────────────────────────
  {
    id: 11,
    name: "Shadow Co-ord Set",
    slug: "shadow-coord-set-black",
    category: "coord-sets",
    categoryLabel: "Co-ord Sets",
    color: "All Black",
    colorHex: "#0A0A0A",
    price: 4499,
    originalPrice: 5999,
    sizes: ["S","M","L","XL","XXL"],
    description: "The complete monochromatic statement. Shadow Co-ord pairs a relaxed drop-shoulder tee with straight-cut trousers in matching heavyweight cotton — zero effort, total impact.",
    details: ["Matching heavyweight cotton set","Drop-shoulder top","Straight-leg trousers","Elastic waistband with drawstring","Sold as a set"],
    image: "https://picsum.photos/seed/clothr-011/600/750",
    images: ["https://picsum.photos/seed/clothr-011/600/750","https://picsum.photos/seed/clothr-011b/600/750"],
    rating: 4.9, reviews: 201,
    badge: "Best Seller", tags: ["Best Seller"],
    inStock: true, featured: true, trending: true
  },
  {
    id: 12,
    name: "Monochrome Co-ord Set",
    slug: "monochrome-coord-set-grey",
    category: "coord-sets",
    categoryLabel: "Co-ord Sets",
    color: "Cement Grey",
    colorHex: "#5A5A5A",
    price: 4799,
    originalPrice: null,
    sizes: ["S","M","L","XL","XXL"],
    description: "Premium French terry co-ord in a refined cement grey. The Monochrome Set balances athletic comfort with high-fashion styling — limited production ensures exclusivity.",
    details: ["French terry cotton","Oversized top + wide pants","Tonal logo embroidery","Limited production run"],
    image: "https://picsum.photos/seed/clothr-012/600/750",
    images: ["https://picsum.photos/seed/clothr-012/600/750","https://picsum.photos/seed/clothr-012b/600/750"],
    rating: 4.8, reviews: 88,
    badge: "Limited Edition", tags: ["Limited Edition"],
    inStock: true, featured: true, trending: true
  },

  // ── DENIM ─────────────────────────────────────────────────
  {
    id: 13,
    name: "Heritage Slim Denim",
    slug: "heritage-slim-denim-indigo",
    category: "denim",
    categoryLabel: "Denim",
    color: "Raw Indigo",
    colorHex: "#2B3A6B",
    price: 3299,
    originalPrice: null,
    sizes: ["28","30","32","34","36"],
    description: "12.5oz selvedge-inspired denim in a classic slim taper. Raw indigo fade potential with every wear — a wardrobe investment that only improves with time.",
    details: ["12.5oz denim fabric","Slim tapered cut","Five-pocket construction","Branded hardware","Sanforized for minimal shrink"],
    image: "https://picsum.photos/seed/clothr-013/600/750",
    images: ["https://picsum.photos/seed/clothr-013/600/750","https://picsum.photos/seed/clothr-013b/600/750"],
    rating: 4.7, reviews: 134,
    badge: null, tags: [],
    inStock: true, featured: false, trending: false
  },
  {
    id: 14,
    name: "Washed Straight Denim",
    slug: "washed-straight-denim-black",
    category: "denim",
    categoryLabel: "Denim",
    color: "Washed Black",
    colorHex: "#1A1A1A",
    price: 3499,
    originalPrice: 4299,
    sizes: ["28","30","32","34","36"],
    description: "Straight-cut denim that doesn't compromise. Stone-washed to a deep matte black with natural fade character — structured enough for evenings, casual enough for anything.",
    details: ["Stone-washed denim","Straight relaxed cut","Mid-rise","Branded back patch"],
    image: "https://picsum.photos/seed/clothr-014/600/750",
    images: ["https://picsum.photos/seed/clothr-014/600/750","https://picsum.photos/seed/clothr-014b/600/750"],
    rating: 4.8, reviews: 176,
    badge: "Best Seller", tags: ["Best Seller"],
    inStock: true, featured: true, trending: false
  },

  // ── HOODIES ───────────────────────────────────────────────
  {
    id: 15,
    name: "Weightless Hoodie",
    slug: "weightless-hoodie-black",
    category: "hoodies",
    categoryLabel: "Hoodies",
    color: "Jet Black",
    colorHex: "#0A0A0A",
    price: 4499,
    originalPrice: 5999,
    sizes: ["XS","S","M","L","XL","XXL"],
    description: "Premium 320GSM loopback cotton hoodie — substantial yet breathable. The Weightless wears like a second skin with a clean boxy silhouette and zero branding excess.",
    details: ["320GSM loopback cotton","Boxy oversized fit","Kangaroo pocket","Ribbed cuffs and hem","Pre-shrunk"],
    image: "https://picsum.photos/seed/clothr-015/600/750",
    images: ["https://picsum.photos/seed/clothr-015/600/750","https://picsum.photos/seed/clothr-015b/600/750"],
    rating: 4.9, reviews: 389,
    badge: "Best Seller", tags: ["Best Seller"],
    inStock: true, featured: true, trending: true
  },
  {
    id: 16,
    name: "Weightless Hoodie",
    slug: "weightless-hoodie-charcoal",
    category: "hoodies",
    categoryLabel: "Hoodies",
    color: "Charcoal",
    colorHex: "#2C2C2C",
    price: 4499,
    originalPrice: 5999,
    sizes: ["XS","S","M","L","XL","XXL"],
    description: "The same premium construction in a sophisticated charcoal tone that transitions effortlessly from morning to night, from gym to gallery.",
    details: ["320GSM loopback cotton","Boxy oversized fit","Kangaroo pocket","Ribbed cuffs and hem"],
    image: "https://picsum.photos/seed/clothr-016/600/750",
    images: ["https://picsum.photos/seed/clothr-016/600/750","https://picsum.photos/seed/clothr-016b/600/750"],
    rating: 4.7, reviews: 212,
    badge: null, tags: [],
    inStock: true, featured: false, trending: false
  },
  {
    id: 17,
    name: "Premium Fleece Hoodie",
    slug: "premium-fleece-hoodie-cream",
    category: "hoodies",
    categoryLabel: "Hoodies",
    color: "Cream",
    colorHex: "#F0EBE0",
    price: 5499,
    originalPrice: null,
    sizes: ["XS","S","M","L","XL","XXL"],
    description: "Heavyweight 380GSM fleece in a soft, rich cream — the hoodie as statement piece. Plush interior, structured exterior, and a lived-in softness from the first wear.",
    details: ["380GSM heavyweight fleece","Premium plush interior","Half-zip construction","Drop-hem design","Oversized fit"],
    image: "https://picsum.photos/seed/clothr-017/600/750",
    images: ["https://picsum.photos/seed/clothr-017/600/750","https://picsum.photos/seed/clothr-017b/600/750"],
    rating: 4.9, reviews: 67,
    badge: "New Arrival", tags: ["New Arrival"],
    inStock: true, featured: true, trending: true
  },
  {
    id: 26,
    name: "Double Knit Hoodie",
    slug: "double-knit-hoodie-black",
    category: "hoodies",
    categoryLabel: "Hoodies",
    color: "Onyx",
    colorHex: "#0D0D0D",
    price: 5999,
    originalPrice: null,
    sizes: ["XS","S","M","L","XL","XXL"],
    description: "Architectural knitwear meets streetwear. The Double Knit Hoodie is engineered from a dual-layer knit structure for temperature regulation and a structured, sculpted silhouette.",
    details: ["Dual-layer knit construction","Structured oversized silhouette","Tonal ribbed panels","Oversized kangaroo pocket"],
    image: "https://picsum.photos/seed/clothr-026/600/750",
    images: ["https://picsum.photos/seed/clothr-026/600/750","https://picsum.photos/seed/clothr-026b/600/750"],
    rating: 4.8, reviews: 43,
    badge: "Limited Edition", tags: ["Limited Edition"],
    inStock: true, featured: false, trending: true
  },

  // ── JACKETS ───────────────────────────────────────────────
  {
    id: 18,
    name: "Utility Field Jacket",
    slug: "utility-field-jacket-olive",
    category: "jackets",
    categoryLabel: "Jackets",
    color: "Field Olive",
    colorHex: "#4D5A3E",
    price: 7999,
    originalPrice: null,
    sizes: ["S","M","L","XL","XXL"],
    description: "Military heritage, fashion sensibility. The Field Jacket arrives in heavyweight cotton-canvas with a clean utility structure — six pockets, a refined collar, and an uncompromising silhouette.",
    details: ["Heavyweight cotton-canvas","Six-pocket utility design","Half-lining","Brass hardware","Limited production"],
    image: "https://picsum.photos/seed/clothr-018/600/750",
    images: ["https://picsum.photos/seed/clothr-018/600/750","https://picsum.photos/seed/clothr-018b/600/750"],
    rating: 4.8, reviews: 93,
    badge: "Limited Edition", tags: ["Limited Edition"],
    inStock: true, featured: true, trending: true
  },
  {
    id: 19,
    name: "Essential Bomber Jacket",
    slug: "essential-bomber-jacket-black",
    category: "jackets",
    categoryLabel: "Jackets",
    color: "All Black",
    colorHex: "#0A0A0A",
    price: 8499,
    originalPrice: 10999,
    sizes: ["S","M","L","XL","XXL"],
    description: "The modern bomber distilled to its essence. Clean lines, premium nylon-cotton shell, and a structured silhouette that pairs with everything and elevates anything.",
    details: ["Premium nylon-cotton shell","Ribbed collar, cuffs, hem","Satin lining","YKK zipper","Two side pockets + chest"],
    image: "https://picsum.photos/seed/clothr-019/600/750",
    images: ["https://picsum.photos/seed/clothr-019/600/750","https://picsum.photos/seed/clothr-019b/600/750"],
    rating: 4.9, reviews: 124,
    badge: "Best Seller", tags: ["Best Seller"],
    inStock: true, featured: true, trending: true
  },
  {
    id: 20,
    name: "Suede Touch Jacket",
    slug: "suede-touch-jacket-camel",
    category: "jackets",
    categoryLabel: "Jackets",
    color: "Camel",
    colorHex: "#C19A6B",
    price: 8999,
    originalPrice: null,
    sizes: ["S","M","L","XL","XXL"],
    description: "Ultra-premium micro-suede in a warm camel tone. The softest jacket in the collection — a tactile luxury that signals refinement without loudness.",
    details: ["Micro-suede fabric","Fully lined interior","Hidden zipper","Minimal branding"],
    image: "https://picsum.photos/seed/clothr-020/600/750",
    images: ["https://picsum.photos/seed/clothr-020/600/750","https://picsum.photos/seed/clothr-020b/600/750"],
    rating: 4.9, reviews: 48,
    badge: "New Arrival", tags: ["New Arrival"],
    inStock: true, featured: false, trending: true
  },

  // ── BASIC TEES ────────────────────────────────────────────
  {
    id: 21,
    name: "Classic Basic Tee",
    slug: "classic-basic-tee-white",
    category: "basic-tees",
    categoryLabel: "Basic Tees",
    color: "Optic White",
    colorHex: "#F5F5F5",
    price: 1299,
    originalPrice: 1699,
    sizes: ["XS","S","M","L","XL","XXL"],
    description: "The perfect blank canvas. 180GSM combed cotton in a clean, flattering fit that works under everything and as everything. The tee you wear until it falls apart.",
    details: ["180GSM combed cotton","Regular slim fit","Taped neck seam","Side seam construction"],
    image: "https://picsum.photos/seed/clothr-021/600/750",
    images: ["https://picsum.photos/seed/clothr-021/600/750","https://picsum.photos/seed/clothr-021b/600/750"],
    rating: 4.6, reviews: 441,
    badge: null, tags: [],
    inStock: true, featured: false, trending: false
  },
  {
    id: 22,
    name: "Classic Basic Tee",
    slug: "classic-basic-tee-black",
    category: "basic-tees",
    categoryLabel: "Basic Tees",
    color: "Jet Black",
    colorHex: "#0A0A0A",
    price: 1299,
    originalPrice: 1699,
    sizes: ["XS","S","M","L","XL","XXL"],
    description: "The wardrobe essential in its purest form. 180GSM combed cotton in a clean, flattering fit with zero compromise on quality.",
    details: ["180GSM combed cotton","Regular slim fit","Taped neck seam","Side seam construction"],
    image: "https://picsum.photos/seed/clothr-022/600/750",
    images: ["https://picsum.photos/seed/clothr-022/600/750","https://picsum.photos/seed/clothr-022b/600/750"],
    rating: 4.7, reviews: 387,
    badge: "Best Seller", tags: ["Best Seller"],
    inStock: true, featured: false, trending: false
  },
  {
    id: 23,
    name: "Ribbed Polo Tee",
    slug: "ribbed-polo-tee-navy",
    category: "basic-tees",
    categoryLabel: "Basic Tees",
    color: "Deep Navy",
    colorHex: "#1A2342",
    price: 1799,
    originalPrice: null,
    sizes: ["XS","S","M","L","XL","XXL"],
    description: "A premium ribbed polo reengineered for streetwear. Heavy-knit structure with a clean two-button placket and an airy collar that sits perfectly without effort.",
    details: ["Heavy rib-knit cotton","Two-button placket","Structured collar","Slim-fit silhouette"],
    image: "https://picsum.photos/seed/clothr-023/600/750",
    images: ["https://picsum.photos/seed/clothr-023/600/750","https://picsum.photos/seed/clothr-023b/600/750"],
    rating: 4.7, reviews: 108,
    badge: null, tags: [],
    inStock: true, featured: false, trending: true
  },
  {
    id: 24,
    name: "Vintage Wash Tee",
    slug: "vintage-wash-tee-faded-black",
    category: "basic-tees",
    categoryLabel: "Basic Tees",
    color: "Faded Black",
    colorHex: "#2A2A2A",
    price: 1699,
    originalPrice: null,
    sizes: ["XS","S","M","L","XL","XXL"],
    description: "Stone-washed to a perfectly broken-in faded black. The Vintage Wash Tee looks like it's been worn a hundred times on day one — intentional imperfection, maximum character.",
    details: ["Garment-stone washed","Slightly irregular fade","Relaxed fit","Slightly distressed hems"],
    image: "https://picsum.photos/seed/clothr-024/600/750",
    images: ["https://picsum.photos/seed/clothr-024/600/750","https://picsum.photos/seed/clothr-024b/600/750"],
    rating: 4.8, reviews: 73,
    badge: null, tags: [],
    inStock: true, featured: false, trending: true
  },
  {
    id: 25,
    name: "Graphic Print Tee",
    slug: "graphic-print-tee-white",
    category: "basic-tees",
    categoryLabel: "Basic Tees",
    color: "Raw White",
    colorHex: "#EEEEEA",
    price: 1899,
    originalPrice: null,
    sizes: ["XS","S","M","L","XL","XXL"],
    description: "A statement piece with a minimal editorial graphic. Screen-printed on 200GSM cotton in a slightly oversized cut — where art meets wardrobe.",
    details: ["200GSM cotton","Screen-printed graphic","Slightly oversized","Premium water-based inks"],
    image: "https://picsum.photos/seed/clothr-025/600/750",
    images: ["https://picsum.photos/seed/clothr-025/600/750","https://picsum.photos/seed/clothr-025b/600/750"],
    rating: 4.7, reviews: 59,
    badge: "New Arrival", tags: ["New Arrival"],
    inStock: true, featured: true, trending: true
  }
];

const CATEGORIES = [
  { id: "oversized-tshirts", label: "Oversized T-Shirts", icon: "tshirt", gradient: "linear-gradient(135deg, #1A1A1A 0%, #2D1B1B 100%)" },
  { id: "premium-shirts", label: "Premium Shirts", icon: "shirt", gradient: "linear-gradient(135deg, #111827 0%, #1F2937 100%)" },
  { id: "cargo-pants", label: "Cargo Pants", icon: "pants", gradient: "linear-gradient(135deg, #1A1A0D 0%, #2D2D1A 100%)" },
  { id: "coord-sets", label: "Co-ord Sets", icon: "set", gradient: "linear-gradient(135deg, #0A0A0A 0%, #1A0A0A 100%)" },
  { id: "denim", label: "Denim", icon: "denim", gradient: "linear-gradient(135deg, #0D1117 0%, #1B2A3E 100%)" },
  { id: "hoodies", label: "Hoodies", icon: "hoodie", gradient: "linear-gradient(135deg, #111111 0%, #1C1C1C 100%)" },
  { id: "jackets", label: "Jackets", icon: "jacket", gradient: "linear-gradient(135deg, #0A0A0A 0%, #2A1D0E 100%)" },
  { id: "basic-tees", label: "Basic Tees", icon: "tee", gradient: "linear-gradient(135deg, #1A1A1A 0%, #111111 100%)" }
];

function getProductById(id) {
  return PRODUCTS.find(p => p.id === parseInt(id));
}

function getProductsByCategory(categoryId) {
  return PRODUCTS.filter(p => p.category === categoryId);
}

function getFeaturedProducts() {
  return PRODUCTS.filter(p => p.featured);
}

function getTrendingProducts() {
  return PRODUCTS.filter(p => p.trending);
}

function getBestSellers() {
  return PRODUCTS.filter(p => p.tags.includes("Best Seller"));
}

function getNewArrivals() {
  return PRODUCTS.filter(p => p.tags.includes("New Arrival"));
}

function searchProducts(query) {
  const q = query.toLowerCase();
  return PRODUCTS.filter(p =>
    p.name.toLowerCase().includes(q) ||
    p.color.toLowerCase().includes(q) ||
    p.categoryLabel.toLowerCase().includes(q) ||
    p.description.toLowerCase().includes(q)
  );
}
