/* =============================================
   SUPPLEMART - Main JavaScript
   ============================================= */

"use strict";

/* ===== PRODUCT DATA ===== */
const PRODUCTS = [
  { id: 1, name: "Gold Standard 100% Whey", brand: "Optimum Nutrition", category: "Protein", price: 3499, originalPrice: 4299, discount: 18, description: "The world's best-selling whey protein powder for muscle support and recovery. Contains 24g of high-quality protein per serving.", features: ["24g Protein per serving", "5.5g BCAAs", "11g EAAs", "Gluten Free"], image: "https://picsum.photos/seed/whey-gold/400/400", rating: 4.8, reviews: 12450, isBestSeller: true },
  { id: 2, name: "Biozyme Performance Whey", brand: "MuscleBlaze", category: "Protein", price: 2499, originalPrice: 3199, discount: 21, description: "Formulated with Enhanced Absorption Formula (EAF) to maximize protein absorption and muscle recovery.", features: ["25g Protein", "50% Higher Absorption", "Informed Choice Certified", "Multiple flavors"], image: "https://picsum.photos/seed/muscleblaze-whey/400/400", rating: 4.6, reviews: 8320 },
  { id: 3, name: "Micronized Creatine Powder", brand: "Optimum Nutrition", category: "Creatine", price: 999, originalPrice: 1299, discount: 23, description: "Pure creatine monohydrate to support muscle strength, power, and size during high-intensity training.", features: ["5g Pure Creatine Monohydrate", "Zero Calories", "Zero Carbohydrates", "Unflavored"], image: "https://picsum.photos/seed/creatine-on/400/400", rating: 4.7, reviews: 5600, isBestSeller: true },
  { id: 4, name: "C4 Original Pre-Workout", brand: "Cellucor", category: "Pre-Workout", price: 1899, originalPrice: 2499, discount: 24, description: "Explosive energy, heightened focus, and an overwhelming urge to tackle any challenge in the gym.", features: ["150mg Caffeine", "1.6g CarnoSyn Beta-Alanine", "1g Creatine Nitrate", "Delicious flavors"], image: "https://picsum.photos/seed/c4-preworkout/400/400", rating: 4.5, reviews: 4200 },
  { id: 5, name: "Serious Mass", brand: "Optimum Nutrition", category: "Mass Gainer", price: 4299, originalPrice: 5199, discount: 17, description: "The ultimate weight gain formula. With 1,250 calories per serving and 50g of protein for muscle recovery support.", features: ["1,250 Calories", "50g Blended Protein", "250g+ Carbohydrates", "Added Creatine & Glutamine"], image: "https://picsum.photos/seed/serious-mass/400/400", rating: 4.6, reviews: 3100 },
  { id: 6, name: "Pro BCAA", brand: "Optimum Nutrition", category: "Pre-Workout", price: 2199, originalPrice: 2899, discount: 24, description: "Support muscle recovery and endurance with this advanced BCAA formula.", features: ["8g BCAAs per serving", "5g L-Glutamine", "Zero Sugar", "Refreshing Taste"], image: "https://picsum.photos/seed/pro-bcaa/400/400", rating: 4.4, reviews: 1800 },
  { id: 7, name: "Impact Whey Protein", brand: "MyProtein", category: "Protein", price: 2899, originalPrice: 3599, discount: 19, description: "Premium whey packed with 21g of protein per serving, for the everyday protein you need from a quality source.", features: ["21g Protein", "4.5g BCAAs", "Low Sugar", "Vegetarian Friendly"], image: "https://picsum.photos/seed/myprotein-whey/400/400", rating: 4.7, reviews: 9500 },
  { id: 8, name: "Creapure Creatine", brand: "MuscleBlaze", category: "Creatine", price: 1299, originalPrice: 1599, discount: 18, description: "Made with the purest, highest quality creatine monohydrate sourced from AlzChem, Germany.", features: ["Pure Creapure from Germany", "Supports ATP Production", "Increases Strength", "Clinically tested"], image: "https://picsum.photos/seed/creapure-mb/400/400", rating: 4.8, reviews: 4100 },
  { id: 9, name: "Nitro-Tech 100% Whey Gold", brand: "MuscleTech", category: "Protein", price: 3699, originalPrice: 4899, discount: 24, description: "A pure protein formula featuring premium whey peptides and isolate. Superior to regular whey protein.", features: ["24g Protein", "5.5g BCAAs", "4g Glutamine", "Cold-filtered process"], image: "https://picsum.photos/seed/nitrotech-gold/400/400", rating: 4.6, reviews: 6200 },
  { id: 10, name: "Vapor X5 Next Gen", brand: "MuscleTech", category: "Pre-Workout", price: 2299, originalPrice: 2999, discount: 23, description: "The most powerful and complete pre-workout product available. Delivers unparalleled energy and focus.", features: ["Explosive Energy Matrix", "Musclebuilding Power", "Enhanced Mental Focus", "Sensory Experience"], image: "https://picsum.photos/seed/vaporx5/400/400", rating: 4.5, reviews: 2900, isNew: true },
  { id: 11, name: "Super Mass Gainer", brand: "Dymatize", category: "Mass Gainer", price: 3899, originalPrice: 4799, discount: 18, description: "A highly concentrated sports nutrition formulation engineered for rapid mass gains and muscle building.", features: ["1280 Calories", "52g Protein", "Rich in BCAAs", "Added Vitamins & Minerals"], image: "https://picsum.photos/seed/supermass-dymatize/400/400", rating: 4.4, reviews: 3500 },
  { id: 12, name: "COR-Performance Creatine", brand: "Cellucor", category: "Creatine", price: 1099, originalPrice: 1499, discount: 26, description: "Features 5g of micronized creatine monohydrate per scoop for maximum absorption and effectiveness.", features: ["5g Creatine Monohydrate", "Promotes Muscle Growth", "Increases Strength", "Unflavored"], image: "https://picsum.photos/seed/cor-creatine/400/400", rating: 4.6, reviews: 2100 },
  { id: 13, name: "Gold Standard 100% Plant", brand: "Optimum Nutrition", category: "Protein", price: 2999, originalPrice: 3899, discount: 23, description: "A premium blend of organic pea, brown rice, and sacha inchi proteins. Perfect for vegan athletes.", features: ["24g Plant Protein", "100% Vegan", "Gluten Free", "Complete Amino Acid Profile"], image: "https://picsum.photos/seed/plant-protein/400/400", rating: 4.5, reviews: 1500, isNew: true },
  { id: 14, name: "Pre Kaged", brand: "Kaged Muscle", category: "Pre-Workout", price: 2799, originalPrice: 3599, discount: 22, description: "Award-winning pre-workout formulated with clean, premium ingredients to increase energy, focus, and pump.", features: ["6.5g Citrulline", "274mg Organic Caffeine", "Third-party Tested", "No artificial colors"], image: "https://picsum.photos/seed/pre-kaged/400/400", rating: 4.8, reviews: 3800 },
  { id: 15, name: "Mutant Mass", brand: "Mutant", category: "Mass Gainer", price: 4599, originalPrice: 5699, discount: 19, description: "Designed specifically for the strongest, most dedicated bodybuilders and weightlifters.", features: ["1100 Calories", "56g Protein", "Whole Food Carbs", "Gourmet Taste"], image: "https://picsum.photos/seed/mutant-mass/400/400", rating: 4.7, reviews: 4200 },
  { id: 16, name: "Creatine Drive", brand: "Nutrex", category: "Creatine", price: 1199, originalPrice: 1599, discount: 25, description: "Safe, effective and extensively researched pure creatine monohydrate for maximum performance.", features: ["Pure Creatine Monohydrate", "No Loading Required", "Unflavored", "Lab tested purity"], image: "https://picsum.photos/seed/creatine-drive/400/400", rating: 4.5, reviews: 1900 }
];

/* ===== CART ===== */
const CART_KEY = "supplemart_cart";

function getCart() {
  try { return JSON.parse(localStorage.getItem(CART_KEY)) || []; }
  catch { return []; }
}

function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  updateCartBadge();
}

function addToCart(productId, qty = 1) {
  const cart = getCart();
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) return;
  const existing = cart.find(i => i.id === productId);
  if (existing) { existing.qty += qty; }
  else { cart.push({ id: productId, qty }); }
  saveCart(cart);
  showToast("Added to cart", `${product.name} added to your cart.`);
}

function removeFromCart(productId) {
  const cart = getCart().filter(i => i.id !== productId);
  saveCart(cart);
}

function updateCartQty(productId, qty) {
  const cart = getCart();
  if (qty <= 0) { removeFromCart(productId); return; }
  const item = cart.find(i => i.id === productId);
  if (item) { item.qty = qty; saveCart(cart); }
}

function clearCart() {
  localStorage.removeItem(CART_KEY);
  updateCartBadge();
}

function getCartTotals() {
  const cart = getCart();
  const totalItems = cart.reduce((s, i) => s + i.qty, 0);
  const totalPrice = cart.reduce((s, i) => {
    const p = PRODUCTS.find(pr => pr.id === i.id);
    return s + (p ? p.price * i.qty : 0);
  }, 0);
  return { totalItems, totalPrice };
}

function updateCartBadge() {
  const { totalItems } = getCartTotals();
  document.querySelectorAll(".cart-badge").forEach(el => {
    if (totalItems > 0) { el.textContent = totalItems; el.style.display = "flex"; }
    else { el.style.display = "none"; }
  });
}

/* ===== TOAST ===== */
function showToast(title, desc = "") {
  let container = document.getElementById("toast-container");
  if (!container) {
    container = document.createElement("div");
    container.id = "toast-container";
    container.className = "toast-container";
    document.body.appendChild(container);
  }
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#f97316" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
    <div><div class="toast-title">${title}</div>${desc ? `<div class="toast-desc">${desc}</div>` : ""}</div>`;
  container.appendChild(toast);
  setTimeout(() => { toast.style.opacity = "0"; toast.style.transform = "translateX(1rem)"; toast.style.transition = "all 0.3s"; setTimeout(() => toast.remove(), 300); }, 3000);
}

/* ===== NAVBAR ===== */
function initNavbar() {
  updateCartBadge();
  const hamburger = document.querySelector(".hamburger-btn");
  const mobileNav = document.querySelector(".mobile-nav");
  if (hamburger && mobileNav) {
    hamburger.addEventListener("click", () => mobileNav.classList.toggle("open"));
  }
  // Active link
  const currentPage = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".navbar-nav a, .mobile-nav a").forEach(a => {
    if (a.getAttribute("href") === currentPage || (currentPage === "index.html" && a.getAttribute("href") === "index.html")) {
      a.classList.add("active");
    }
  });
}

/* ===== STAR RATING ===== */
function renderStars(rating) {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5;
  let stars = "";
  for (let i = 0; i < 5; i++) {
    if (i < full) stars += "★";
    else if (i === full && half) stars += "½";
    else stars += "☆";
  }
  return stars;
}

/* ===== FORMAT PRICE ===== */
function fmt(n) { return "₹" + n.toLocaleString("en-IN"); }

/* ===== PRODUCT CARD HTML ===== */
function productCardHTML(product, linkPrefix = "") {
  return `
    <div class="product-card" onclick="location.href='${linkPrefix}pages/product-detail.html?id=${product.id}'" data-testid="card-product-${product.id}">
      <div class="product-card-image">
        <img src="${product.image}" alt="${product.name}" loading="lazy">
        <div class="product-card-badges">
          ${product.isBestSeller ? '<span class="badge badge-primary">BEST SELLER</span>' : ""}
          ${product.isNew ? '<span class="badge badge-success">NEW</span>' : ""}
        </div>
        ${product.discount > 0 ? `<span class="product-card-discount">-${product.discount}%</span>` : ""}
      </div>
      <div class="product-card-body">
        <p class="product-card-brand">${product.brand}</p>
        <h3 class="product-card-name">${product.name}</h3>
        <div class="product-card-rating">
          <span class="stars">${renderStars(product.rating)}</span>
          <span class="font-weight-500">${product.rating}</span>
          <span class="count">(${product.reviews.toLocaleString()})</span>
        </div>
        <div class="product-card-pricing">
          <span class="product-card-price">${fmt(product.price)}</span>
          ${product.originalPrice > product.price ? `<span class="product-card-original">${fmt(product.originalPrice)}</span>` : ""}
        </div>
      </div>
      <div class="product-card-footer">
        <button class="btn btn-primary btn-full" onclick="event.stopPropagation(); addToCart(${product.id})" data-testid="button-add-to-cart-${product.id}">
          <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>
          Add to Cart
        </button>
      </div>
    </div>`;
}

/* ===== HOME PAGE ===== */
function initHome() {
  // Render featured products
  const grid = document.getElementById("featured-grid");
  if (grid) {
    const featured = PRODUCTS.filter(p => p.isBestSeller || p.isNew).slice(0, 8);
    grid.innerHTML = featured.map(p => productCardHTML(p, "")).join("");
  }
}

/* ===== PRODUCTS PAGE ===== */
let currentFilters = { category: "All", brand: "All", price: 0, search: "", sort: "default" };

const PRICE_RANGES = [
  { label: "All Prices", min: 0, max: Infinity },
  { label: "Under ₹1,000", min: 0, max: 1000 },
  { label: "₹1,000 – ₹2,500", min: 1000, max: 2500 },
  { label: "₹2,500 – ₹4,000", min: 2500, max: 4000 },
  { label: "Over ₹4,000", min: 4000, max: Infinity },
];

function getFilteredProducts() {
  return PRODUCTS
    .filter(p => {
      const r = PRICE_RANGES[currentFilters.price];
      return (currentFilters.category === "All" || p.category === currentFilters.category) &&
             (currentFilters.brand === "All" || p.brand === currentFilters.brand) &&
             (p.price >= r.min && p.price <= r.max) &&
             (!currentFilters.search || p.name.toLowerCase().includes(currentFilters.search.toLowerCase()) || p.brand.toLowerCase().includes(currentFilters.search.toLowerCase()));
    })
    .sort((a, b) => {
      if (currentFilters.sort === "price-asc") return a.price - b.price;
      if (currentFilters.sort === "price-desc") return b.price - a.price;
      if (currentFilters.sort === "rating") return b.rating - a.rating;
      if (currentFilters.sort === "discount") return b.discount - a.discount;
      return 0;
    });
}

function renderProductsPage() {
  const grid = document.getElementById("products-grid");
  const count = document.getElementById("products-count");
  if (!grid) return;
  const filtered = getFilteredProducts();
  if (count) count.textContent = `${filtered.length} products found`;
  if (filtered.length === 0) {
    grid.innerHTML = `<div class="empty-state" style="grid-column:1/-1"><div class="empty-state-icon">🔍</div><h3>No products found</h3><p>Try adjusting your filters or search term.</p><button class="btn btn-outline" onclick="clearAllFilters()">Clear Filters</button></div>`;
  } else {
    grid.innerHTML = filtered.map(p => productCardHTML(p, "../")).join("");
  }
}

function clearAllFilters() {
  currentFilters = { category: "All", brand: "All", price: 0, search: "", sort: "default" };
  document.querySelectorAll(".filter-chip").forEach(c => c.classList.remove("active"));
  document.querySelectorAll(".filter-chip[data-value='All']").forEach(c => c.classList.add("active"));
  const searchEl = document.getElementById("product-search");
  const sortEl = document.getElementById("sort-select");
  if (searchEl) searchEl.value = "";
  if (sortEl) sortEl.value = "default";
  renderProductsPage();
}

function initProductsPage() {
  const searchEl = document.getElementById("product-search");
  const sortEl = document.getElementById("sort-select");
  const filterBtn = document.getElementById("filter-toggle-btn");
  const filterPanel = document.getElementById("filter-panel");

  if (searchEl) searchEl.addEventListener("input", e => { currentFilters.search = e.target.value; renderProductsPage(); });
  if (sortEl) sortEl.addEventListener("change", e => { currentFilters.sort = e.target.value; renderProductsPage(); });
  if (filterBtn && filterPanel) filterBtn.addEventListener("click", () => filterPanel.classList.toggle("open"));

  // Filter chips
  document.querySelectorAll(".filter-chip").forEach(chip => {
    chip.addEventListener("click", () => {
      const type = chip.dataset.type;
      const value = chip.dataset.value;
      document.querySelectorAll(`.filter-chip[data-type="${type}"]`).forEach(c => c.classList.remove("active"));
      chip.classList.add("active");
      if (type === "category") currentFilters.category = value;
      else if (type === "brand") currentFilters.brand = value;
      else if (type === "price") currentFilters.price = parseInt(value);
      renderProductsPage();
    });
  });

  // URL param for category
  const params = new URLSearchParams(window.location.search);
  const cat = params.get("category");
  if (cat) {
    currentFilters.category = cat;
    const chip = document.querySelector(`.filter-chip[data-type="category"][data-value="${cat}"]`);
    if (chip) { document.querySelectorAll('.filter-chip[data-type="category"]').forEach(c => c.classList.remove("active")); chip.classList.add("active"); }
    document.getElementById("filter-panel")?.classList.add("open");
  }

  renderProductsPage();
}

/* ===== PRODUCT DETAIL PAGE ===== */
function initProductDetail() {
  const params = new URLSearchParams(window.location.search);
  const id = parseInt(params.get("id"));
  const product = PRODUCTS.find(p => p.id === id);
  if (!product) { document.getElementById("detail-content").innerHTML = "<p>Product not found. <a href='products.html'>Browse products</a></p>"; return; }

  let qty = 1;

  document.title = `${product.name} — Supplemart`;
  const savings = product.originalPrice - product.price;

  document.getElementById("detail-content").innerHTML = `
    <div class="product-detail-grid">
      <div class="product-detail-image">
        <img src="${product.image}" alt="${product.name}" data-testid="img-product-detail">
        <div class="product-detail-badges">
          ${product.isBestSeller ? '<span class="badge badge-primary">BEST SELLER</span>' : ""}
          ${product.isNew ? '<span class="badge badge-success">NEW</span>' : ""}
        </div>
        ${product.discount > 0 ? `<div class="product-detail-discount-tag">-${product.discount}% OFF</div>` : ""}
      </div>
      <div>
        <p class="detail-brand">${product.brand}</p>
        <h1 class="detail-title" data-testid="text-product-name">${product.name}</h1>
        <div class="detail-rating">
          <span class="detail-stars">${renderStars(product.rating)}</span>
          <span class="detail-rating-num">${product.rating}</span>
          <span class="detail-rating-count">(${product.reviews.toLocaleString()} reviews)</span>
        </div>
        <div class="detail-pricing">
          <span class="detail-price" data-testid="text-product-price">${fmt(product.price)}</span>
          ${product.originalPrice > product.price ? `<span class="detail-original">${fmt(product.originalPrice)}</span><span class="detail-savings">Save ${fmt(savings)}</span>` : ""}
        </div>
        <p class="detail-desc">${product.description}</p>
        <p class="detail-features-title">Key Features</p>
        <ul class="detail-features">
          ${product.features.map(f => `<li class="detail-feature"><svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>${f}</li>`).join("")}
        </ul>
        <div class="qty-wrap">
          <span class="qty-label">Quantity:</span>
          <div class="qty-control">
            <button class="qty-btn" id="qty-minus" data-testid="button-quantity-decrease">−</button>
            <span class="qty-value" id="qty-value" data-testid="text-quantity">1</span>
            <button class="qty-btn" id="qty-plus" data-testid="button-quantity-increase">+</button>
          </div>
        </div>
        <div class="detail-actions">
          <button class="btn btn-primary btn-lg" id="add-to-cart-btn" data-testid="button-add-to-cart">
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>
            Add to Cart
          </button>
          <a href="../pages/cart.html" class="btn btn-outline btn-lg">View Cart</a>
        </div>
        <div class="trust-badges">
          <div class="trust-badge"><svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><polyline points="9 12 11 14 15 10"/></svg><span class="trust-badge-label">100% Authentic</span></div>
          <div class="trust-badge"><svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg><span class="trust-badge-label">Free Delivery</span></div>
          <div class="trust-badge"><svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/></svg><span class="trust-badge-label">Easy Returns</span></div>
        </div>
      </div>
    </div>`;

  // Qty controls
  document.getElementById("qty-minus").addEventListener("click", () => { qty = Math.max(1, qty - 1); document.getElementById("qty-value").textContent = qty; });
  document.getElementById("qty-plus").addEventListener("click", () => { qty++; document.getElementById("qty-value").textContent = qty; });
  document.getElementById("add-to-cart-btn").addEventListener("click", () => {
    const cart = getCart();
    const existing = cart.find(i => i.id === product.id);
    if (existing) existing.qty += qty; else cart.push({ id: product.id, qty });
    saveCart(cart);
    showToast("Added to cart", `${qty}× ${product.name} added to your cart.`);
  });

  // Related products
  const related = PRODUCTS.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4);
  const relatedGrid = document.getElementById("related-grid");
  if (relatedGrid && related.length > 0) {
    relatedGrid.innerHTML = related.map(p => productCardHTML(p, "../")).join("");
  }
}

/* ===== CART PAGE ===== */
function initCartPage() {
  renderCart();
}

function renderCart() {
  const cart = getCart();
  const wrapper = document.getElementById("cart-content");
  if (!wrapper) return;

  if (cart.length === 0) {
    wrapper.innerHTML = `
      <div class="cart-empty">
        <div class="cart-empty-icon"><svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg></div>
        <h2 data-testid="text-empty-cart">Your cart is empty</h2>
        <p>Browse our top-rated supplements and fuel your training.</p>
        <a href="products.html" class="btn btn-primary btn-lg" data-testid="button-start-shopping">Start Shopping →</a>
      </div>`;
    return;
  }

  const { totalItems, totalPrice } = getCartTotals();
  const shipping = totalPrice > 999 ? 0 : 99;
  const grandTotal = totalPrice + shipping;

  const itemsHTML = cart.map(item => {
    const p = PRODUCTS.find(pr => pr.id === item.id);
    if (!p) return "";
    return `
      <div class="cart-item" data-testid="cart-item-${p.id}">
        <img src="${p.image}" alt="${p.name}" class="cart-item-img" onclick="location.href='product-detail.html?id=${p.id}'">
        <div class="cart-item-info">
          <div class="cart-item-brand">${p.brand}</div>
          <div class="cart-item-name" onclick="location.href='product-detail.html?id=${p.id}'" data-testid="link-cart-item-${p.id}">${p.name}</div>
          <div class="cart-item-discount">${p.discount}% OFF applied</div>
          <div class="cart-item-controls">
            <div class="qty-control">
              <button class="qty-btn" onclick="changeCartQty(${p.id}, ${item.qty - 1})" data-testid="button-decrease-${p.id}">−</button>
              <span class="qty-value" data-testid="text-qty-${p.id}">${item.qty}</span>
              <button class="qty-btn" onclick="changeCartQty(${p.id}, ${item.qty + 1})" data-testid="button-increase-${p.id}">+</button>
            </div>
            <div>
              <div class="cart-item-total" data-testid="text-item-total-${p.id}">${fmt(p.price * item.qty)}</div>
              ${item.qty > 1 ? `<div class="cart-item-each">${fmt(p.price)} each</div>` : ""}
            </div>
            <button class="cart-remove-btn" onclick="removeCartItem(${p.id})" data-testid="button-remove-${p.id}">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg>
            </button>
          </div>
        </div>
      </div>`;
  }).join("");

  wrapper.innerHTML = `
    <div class="cart-layout">
      <div class="cart-items">${itemsHTML}</div>
      <div class="order-summary">
        <div class="order-summary-title">Order Summary</div>
        <div class="summary-row"><span>Subtotal (${totalItems} items)</span><span data-testid="text-subtotal">${fmt(totalPrice)}</span></div>
        <div class="summary-row"><span>Shipping</span><span style="${shipping === 0 ? "color:var(--success);font-weight:600" : ""}">${shipping === 0 ? "FREE" : fmt(shipping)}</span></div>
        ${shipping > 0 ? `<p class="free-shipping-note">Add ${fmt(1000 - totalPrice)} more for free shipping</p>` : ""}
        <div class="summary-row summary-total"><span>Total</span><span data-testid="text-total">${fmt(grandTotal)}</span></div>
        <a href="checkout.html" class="btn btn-primary btn-full btn-lg" style="margin-top:1rem" data-testid="button-checkout">Proceed to Checkout →</a>
        <a href="products.html" class="btn btn-outline btn-full" style="margin-top:0.5rem" data-testid="button-continue-shopping">Continue Shopping</a>
      </div>
    </div>`;
}

function changeCartQty(id, qty) { updateCartQty(id, qty); renderCart(); }
function removeCartItem(id) { removeFromCart(id); renderCart(); }

/* ===== CHECKOUT PAGE ===== */
function initCheckoutPage() {
  const cart = getCart();
  const checkoutContent = document.getElementById("checkout-content");
  const summaryItems = document.getElementById("checkout-summary-items");
  const summaryTotals = document.getElementById("checkout-totals");
  const successSection = document.getElementById("order-success");
  const checkoutSection = document.getElementById("checkout-form-section");

  if (cart.length === 0) {
    if (checkoutContent) checkoutContent.innerHTML = `<div style="text-align:center;padding:4rem 1rem"><h2>Your cart is empty</h2><a href="products.html" class="btn btn-primary" style="margin-top:1rem">Shop Now</a></div>`;
    return;
  }

  const { totalPrice } = getCartTotals();
  const shipping = totalPrice > 999 ? 0 : 99;
  const grandTotal = totalPrice + shipping;

  // Render summary items
  if (summaryItems) {
    summaryItems.innerHTML = cart.map(item => {
      const p = PRODUCTS.find(pr => pr.id === item.id);
      if (!p) return "";
      return `<div class="checkout-item" data-testid="checkout-item-${p.id}">
        <img src="${p.image}" alt="${p.name}" class="checkout-item-img">
        <div class="checkout-item-info"><div class="checkout-item-name">${p.name}</div><div class="checkout-item-qty">Qty: ${item.qty}</div></div>
        <div class="checkout-item-price">${fmt(p.price * item.qty)}</div>
      </div>`;
    }).join("");
  }

  if (summaryTotals) {
    summaryTotals.innerHTML = `
      <div class="summary-row"><span>Subtotal</span><span>${fmt(totalPrice)}</span></div>
      <div class="summary-row"><span>Shipping</span><span style="${shipping === 0 ? "color:var(--success);font-weight:600" : ""}">${shipping === 0 ? "FREE" : fmt(shipping)}</span></div>
      <div class="summary-row summary-total"><span>Total</span><span data-testid="text-checkout-total">${fmt(grandTotal)}</span></div>`;
  }

  // Payment options
  document.querySelectorAll(".payment-option").forEach(opt => {
    opt.addEventListener("click", () => {
      document.querySelectorAll(".payment-option").forEach(o => o.classList.remove("selected"));
      opt.classList.add("selected");
      opt.querySelector("input").checked = true;
    });
  });

  // Form validation & submit
  const form = document.getElementById("checkout-form");
  if (form) {
    form.addEventListener("submit", e => {
      e.preventDefault();
      let valid = true;
      const fields = [
        { id: "full-name", minLen: 2, msg: "Full name is required" },
        { id: "address", minLen: 10, msg: "Please enter a complete address" },
        { id: "city", minLen: 2, msg: "City is required" },
        { id: "pincode", pattern: /^\d{6}$/, msg: "Enter a valid 6-digit PIN code" },
        { id: "phone", pattern: /^[6-9]\d{9}$/, msg: "Enter a valid 10-digit mobile number" },
      ];
      fields.forEach(f => {
        const el = document.getElementById(f.id);
        const errEl = document.getElementById(f.id + "-error");
        const val = el?.value?.trim() || "";
        let ok = true;
        if (f.minLen && val.length < f.minLen) ok = false;
        if (f.pattern && !f.pattern.test(val)) ok = false;
        if (!ok) { valid = false; el.classList.add("error"); if (errEl) { errEl.textContent = f.msg; errEl.classList.add("show"); } }
        else { el.classList.remove("error"); if (errEl) errEl.classList.remove("show"); }
      });
      if (!valid) return;

      // Success
      clearCart();
      const orderId = "SM" + (Math.floor(Math.random() * 900000) + 100000);
      if (checkoutSection) checkoutSection.style.display = "none";
      if (successSection) {
        document.getElementById("order-id-display").textContent = orderId;
        successSection.style.display = "block";
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    });

    // Live validation clear
    form.querySelectorAll(".form-input").forEach(el => {
      el.addEventListener("input", () => {
        el.classList.remove("error");
        const errEl = document.getElementById(el.id + "-error");
        if (errEl) errEl.classList.remove("show");
      });
    });
  }
}

/* ===== CONTACT PAGE ===== */
function initContactPage() {
  const form = document.getElementById("contact-form");
  const successMsg = document.getElementById("contact-success");
  if (!form) return;

  form.addEventListener("submit", e => {
    e.preventDefault();
    let valid = true;
    [["contact-name", 2], ["contact-email", 5], ["contact-subject", 3], ["contact-message", 20]].forEach(([id, min]) => {
      const el = document.getElementById(id);
      const errEl = document.getElementById(id + "-error");
      const val = el?.value?.trim() || "";
      if (val.length < min || (id === "contact-email" && !val.includes("@"))) {
        valid = false; el.classList.add("error");
        if (errEl) errEl.classList.add("show");
      } else { el.classList.remove("error"); if (errEl) errEl.classList.remove("show"); }
    });
    if (!valid) return;
    form.style.display = "none";
    if (successMsg) successMsg.style.display = "flex";
  });
}

/* ===== INIT ON DOM READY ===== */
document.addEventListener("DOMContentLoaded", () => {
  initNavbar();
  const page = window.location.pathname.split("/").pop();
  if (!page || page === "index.html") initHome();
  else if (page === "products.html") initProductsPage();
  else if (page === "product-detail.html") initProductDetail();
  else if (page === "cart.html") initCartPage();
  else if (page === "checkout.html") initCheckoutPage();
  else if (page === "contact.html") initContactPage();
});
