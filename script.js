// ============================================================
// PRODUCT DATA — real category images from unsplash/placehold
// ============================================================
const PRODUCTS = [
  // Electronics / Deals
  { id:1,  name:"Wireless Headphones",  price:1999,  mrp:3999,  rating:5, cat:"Electronics", img:"https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&q=80" },
  { id:2,  name:"Gaming Mouse",         price:799,   mrp:1499,  rating:4, cat:"Electronics", img:"https://images.unsplash.com/photo-1527814050087-3793815479db?w=400&q=80" },
  { id:3,  name:"Smart Watch",          price:2499,  mrp:4999,  rating:5, cat:"Electronics", img:"https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&q=80" },
  { id:4,  name:"Bluetooth Speaker",    price:1299,  mrp:2499,  rating:4, cat:"Electronics", img:"https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400&q=80" },
  { id:5,  name:"DSLR Camera",          price:54999, mrp:74999, rating:5, cat:"Electronics", img:"https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=400&q=80" },
  { id:6,  name:"Mechanical Keyboard",  price:2999,  mrp:4999,  rating:4, cat:"Electronics", img:"https://images.unsplash.com/photo-1541140532154-b024d705b90a?w=400&q=80" },
  { id:7,  name:"4K Monitor",           price:18999, mrp:27999, rating:5, cat:"Electronics", img:"https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=400&q=80" },
  { id:8,  name:"Earbuds Pro",          price:1499,  mrp:2999,  rating:4, cat:"Electronics", img:"https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=400&q=80" },
  // Laptops
  { id:9,  name:"Gaming Laptop",        price:68999, mrp:89999, rating:5, cat:"Laptops",     img:"https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=400&q=80" },
  { id:10, name:"MacBook Air",          price:99999, mrp:119999,rating:5, cat:"Laptops",     img:"https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400&q=80" },
  { id:11, name:"Budget Laptop",        price:34999, mrp:44999, rating:4, cat:"Laptops",     img:"https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400&q=80" },
  // Mobiles
  { id:12, name:"iPhone 15",            price:74999, mrp:84999, rating:5, cat:"Mobiles",     img:"https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?w=400&q=80" },
  { id:13, name:"Samsung Galaxy S24",   price:64999, mrp:79999, rating:5, cat:"Mobiles",     img:"https://images.unsplash.com/photo-1709744722656-9b850470293f?q=80&w=627&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" },
  { id:14, name:"Tablet Pro",           price:22999, mrp:29999, rating:4, cat:"Mobiles",     img:"https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=400&q=80" },
  // Fashion
  { id:15, name:"Running Shoes",        price:2499,  mrp:4999,  rating:5, cat:"Fashion",     img:"https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&q=80" },
  { id:16, name:"Casual Sneakers",      price:1499,  mrp:2999,  rating:4, cat:"Fashion",     img:"https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=400&q=80" },
  { id:17, name:"Leather Bag",          price:1999,  mrp:3499,  rating:4, cat:"Fashion",     img:"https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=400&q=80" },
  { id:18, name:"Sunglasses",           price:799,   mrp:1599,  rating:4, cat:"Fashion",     img:"https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=400&q=80" },
  // Kitchen
  { id:19, name:"Microwave Oven",       price:7999,  mrp:12999, rating:4, cat:"Kitchen",     img:"https://images.unsplash.com/photo-1574269909862-7e1d70bb8078?w=400&q=80" },
  { id:20, name:"Coffee Maker",         price:3499,  mrp:5999,  rating:5, cat:"Kitchen",     img:"https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400&q=80" },
];

const DEALS_IDS       = [1,2,3,4,5,6,7,8];
const RECOMMENDED_IDS = [9,10,12,15,16,17,19,20];

// ============================================================
// STATE
// ============================================================
let cart     = [];
let wishlist = [];

// ============================================================
// HELPERS
// ============================================================
function fmt(n) {
  return "₹" + n.toLocaleString("en-IN");
}
function stars(r) {
  return "★".repeat(r) + "☆".repeat(5 - r);
}
function disc(p) {
  return Math.round((p.mrp - p.price) / p.mrp * 100);
}
function toast(msg) {
  const t = document.getElementById("toast");
  t.textContent = msg;
  t.classList.add("show");
  setTimeout(() => t.classList.remove("show"), 2500);
}

// ============================================================
// CARD BUILDER
// ============================================================
function card(p) {
  const inCart     = cart.find(c => c.id === p.id);
  const inWishlist = wishlist.find(w => w.id === p.id);
  return `
  <div class="product-card" id="card-${p.id}">
    <div class="card-img-wrap">
      <img src="${p.img}" alt="${p.name}" loading="lazy" onerror="this.src='https://placehold.co/400x300/eee/999?text=Image'">
      <span class="disc-badge">-${disc(p)}%</span>
      <button class="heart-btn ${inWishlist?'active':''}" onclick="toggleWishlist(${p.id})" title="Wishlist">
        <i class="fa-${inWishlist?'solid':'regular'} fa-heart"></i>
      </button>
    </div>
    <div class="card-body">
      <h3 class="card-title">${p.name}</h3>
      <div class="card-stars">${stars(p.rating)}</div>
      <div class="card-price-row">
        <span class="card-price">${fmt(p.price)}</span>
        <span class="card-mrp">${fmt(p.mrp)}</span>
      </div>
      <button class="cart-btn ${inCart?'added':''}" onclick="addToCart(${p.id})">
        ${inCart
          ? `<i class="fa-solid fa-check"></i> In Cart (${inCart.qty})`
          : `<i class="fa-solid fa-cart-plus"></i> Add to Cart`}
      </button>
    </div>
  </div>`;
}

// ============================================================
// RENDER GRIDS
// ============================================================
function renderDeals() {
  document.getElementById("deals-grid").innerHTML =
    DEALS_IDS.map(id => card(PRODUCTS.find(p=>p.id===id))).join("");
}
function renderRecommended() {
  document.getElementById("recommended-grid").innerHTML =
    RECOMMENDED_IDS.map(id => card(PRODUCTS.find(p=>p.id===id))).join("");
}
function renderAll() {
  renderDeals();
  renderRecommended();
  // re-render search results if open
  const sec = document.getElementById("search-results-section");
  if (sec.style.display !== "none") {
    const title = document.getElementById("search-result-title").textContent;
    const query = document.getElementById("search-input").value.trim().toLowerCase();
    if (query) doSearch(query);
  }
}

// ============================================================
// SEARCH — works on name + category
// ============================================================
function doSearch(query) {
  const cat = document.getElementById("search-category").value;
  let results = PRODUCTS.filter(p => {
    const matchQuery = p.name.toLowerCase().includes(query) || p.cat.toLowerCase().includes(query);
    const matchCat   = cat === "all" || p.cat === cat;
    return matchQuery && matchCat;
  });

  const sec = document.getElementById("search-results-section");
  const grid = document.getElementById("search-results-grid");
  const title = document.getElementById("search-result-title");

  sec.style.display = "block";
  title.textContent = results.length
    ? `Results for "${query}" (${results.length} found)`
    : `No results for "${query}"`;

  grid.innerHTML = results.length
    ? results.map(p => card(p)).join("")
    : `<div class="no-result"><i class="fa-solid fa-magnifying-glass"></i><p>No products found. Try a different keyword.</p></div>`;

  sec.scrollIntoView({ behavior:"smooth" });
  hideSections(true);
}

function clearSearch() {
  document.getElementById("search-input").value = "";
  document.getElementById("search-results-section").style.display = "none";
  hideSections(false);
}

function hideSections(hide) {
  ["deals-section","recommended-section"].forEach(id => {
    document.getElementById(id).style.display = hide ? "none" : "block";
  });
}

// ============================================================
// FILTER BY CATEGORY (menu + category boxes)
// ============================================================
function filterCat(cat) {
  if (cat === "all") { clearSearch(); return; }
  document.getElementById("search-input").value = "";
  const results = PRODUCTS.filter(p => p.cat === cat);
  const sec   = document.getElementById("search-results-section");
  const grid  = document.getElementById("search-results-grid");
  const title = document.getElementById("search-result-title");

  sec.style.display = "block";
  title.textContent = `Category: ${cat} (${results.length} products)`;
  grid.innerHTML = results.map(p => card(p)).join("");
  sec.scrollIntoView({ behavior:"smooth" });
  hideSections(true);
}

// ============================================================
// CART
// ============================================================
function addToCart(id) {
  const p = PRODUCTS.find(x => x.id === id);
  const ex = cart.find(c => c.id === id);
  if (ex) ex.qty++;
  else cart.push({...p, qty:1});
  updateCartUI();
  renderAll();
  toast(`${p.name} added to cart!`);
}
function removeFromCart(id) {
  cart = cart.filter(c => c.id !== id);
  updateCartUI();
  renderAll();
}
function changeQty(id, d) {
  const item = cart.find(c => c.id === id);
  if (!item) return;
  item.qty += d;
  if (item.qty <= 0) return removeFromCart(id);
  updateCartUI();
  renderAll();
}
function clearCart() {
  cart = [];
  updateCartUI();
  renderAll();
}
function checkout() {
  toast("Order placed! Thank you 🎉");
  clearCart();
  toggleCartSidebar();
}

function updateCartUI() {
  const count = cart.reduce((s,i) => s+i.qty, 0);
  document.getElementById("cart-badge").textContent = count;

  const body   = document.getElementById("cart-body");
  const footer = document.getElementById("cart-footer");

  if (!cart.length) {
    body.innerHTML = `<div class="empty-msg"><i class="fa-solid fa-cart-shopping"></i><p>Your cart is empty</p></div>`;
    footer.style.display = "none";
    return;
  }

  let total = 0;
  body.innerHTML = cart.map(item => {
    total += item.price * item.qty;
    return `
    <div class="sidebar-item">
      <img src="${item.img}" alt="${item.name}">
      <div class="si-info">
        <p class="si-name">${item.name}</p>
        <p class="si-price">${fmt(item.price)}</p>
        <div class="qty-row">
          <button onclick="changeQty(${item.id},-1)">−</button>
          <span>${item.qty}</span>
          <button onclick="changeQty(${item.id},1)">+</button>
        </div>
      </div>
      <button class="del-btn" onclick="removeFromCart(${item.id})"><i class="fa-solid fa-trash"></i></button>
    </div>`;
  }).join("");

  document.getElementById("cart-total").textContent = fmt(total);
  footer.style.display = "block";
}

// ============================================================
// WISHLIST
// ============================================================
function toggleWishlist(id) {
  const p   = PRODUCTS.find(x => x.id === id);
  const idx = wishlist.findIndex(w => w.id === id);
  if (idx === -1) { wishlist.push(p); toast(`${p.name} added to wishlist ❤️`); }
  else            { wishlist.splice(idx,1); toast(`${p.name} removed from wishlist`); }
  updateWishlistUI();
  renderAll();
}
function updateWishlistUI() {
  const body = document.getElementById("wishlist-body");
  if (!wishlist.length) {
    body.innerHTML = `<div class="empty-msg"><i class="fa-regular fa-heart"></i><p>Your wishlist is empty</p></div>`;
    return;
  }
  body.innerHTML = wishlist.map(p => `
    <div class="sidebar-item">
      <img src="${p.img}" alt="${p.name}">
      <div class="si-info">
        <p class="si-name">${p.name}</p>
        <p class="si-price">${fmt(p.price)}</p>
        <button class="cart-btn small" onclick="addToCart(${p.id})">Add to Cart</button>
      </div>
      <button class="del-btn" onclick="toggleWishlist(${p.id})"><i class="fa-solid fa-trash"></i></button>
    </div>`).join("");
}

// ============================================================
// SIDEBAR TOGGLES
// ============================================================
function toggleCartSidebar() {
  document.getElementById("cart-sidebar").classList.toggle("open");
  document.getElementById("cart-overlay").classList.toggle("active");
}
function toggleWishlistSidebar() {
  document.getElementById("wishlist-sidebar").classList.toggle("open");
  document.getElementById("wishlist-overlay").classList.toggle("active");
}

function scrollToProducts() {
  document.getElementById("deals-section").scrollIntoView({ behavior:"smooth" });
}

// ============================================================
// EVENT LISTENERS
// ============================================================
document.addEventListener("DOMContentLoaded", () => {
  // Search button
  document.getElementById("search-btn").addEventListener("click", () => {
    const q = document.getElementById("search-input").value.trim().toLowerCase();
    if (q) doSearch(q);
  });

  // Search on Enter key
  document.getElementById("search-input").addEventListener("keydown", e => {
    if (e.key === "Enter") {
      const q = document.getElementById("search-input").value.trim().toLowerCase();
      if (q) doSearch(q);
    }
  });

  // Live search as user types
  document.getElementById("search-input").addEventListener("input", () => {
    const q = document.getElementById("search-input").value.trim().toLowerCase();
    if (q.length >= 2) doSearch(q);
    else if (q.length === 0) clearSearch();
  });

  // Cart
  document.getElementById("cart-nav-btn").addEventListener("click", toggleCartSidebar);
  document.getElementById("cart-close").addEventListener("click", toggleCartSidebar);
  document.getElementById("cart-overlay").addEventListener("click", toggleCartSidebar);

  // Wishlist
  document.getElementById("wishlist-nav-btn").addEventListener("click", toggleWishlistSidebar);
  document.getElementById("wishlist-close").addEventListener("click", toggleWishlistSidebar);
  document.getElementById("wishlist-overlay").addEventListener("click", toggleWishlistSidebar);

  // Category boxes
  document.querySelectorAll(".cat-box").forEach(box => {
    box.addEventListener("click", () => filterCat(box.dataset.cat));
  });

  // Menu links
  document.querySelectorAll(".menu a[data-cat]").forEach(a => {
    a.addEventListener("click", e => {
      e.preventDefault();
      filterCat(a.dataset.cat);
    });
  });

  // Initial render
  renderAll();
});