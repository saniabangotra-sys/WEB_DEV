/* =========================================================
   js/script.js
   ShopKart Frontend + PHP/MySQL Backend Integration
   - All forms (Register, Login, Checkout, Admin Add Product, Contact)
     submit directly to PHP & MySQL (shopkart_db)
   - Syncs UI state & displays clear confirmation banners
   ========================================================= */

const KEYS = {
  CART: "shopkart_cart",
  WISHLIST: "shopkart_wishlist",
  ORDERS: "shopkart_orders",
  USER: "shopkart_user",
  USERS_LIST: "shopkart_users_list",
  COUPON: "shopkart_coupon",
  THEME: "shopkart_theme",
  ADMIN_PRODUCTS: "shopkart_admin_products"
};

/* ---------------- HELPER FUNCTIONS ---------------- */

function getStorage(key, defaultValue) {
  try {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : defaultValue;
  } catch (err) {
    return defaultValue;
  }
}

function setStorage(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function formatMoney(amount) {
  return "₹" + Number(amount || 0).toLocaleString("en-IN");
}

function showToast(message) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("show");
  setTimeout(function () {
    toast.classList.remove("show");
  }, 2800);
}

function getAllProducts() {
  const extra = getStorage(KEYS.ADMIN_PRODUCTS, []);
  return PRODUCTS.concat(extra);
}

function getProductById(id) {
  const all = getAllProducts();
  return all.find(function (p) {
    return p.id === Number(id);
  });
}

/* ---------------- PHP REDIRECT SYNC & BANNER ---------------- */

function syncPhpRedirectState() {
  const params = new URLSearchParams(window.location.search);
  let bannerMsg = "";
  let isError = false;

  if (params.get("registered") === "1" && params.get("email")) {
    setStorage(KEYS.USER, {
      name: params.get("name") || "Customer",
      email: params.get("email"),
      phone: params.get("phone") || "",
      role: params.get("role") || "customer"
    });
    bannerMsg = "Account created successfully!";
  } else if (params.get("login") === "1" && params.get("email")) {
    setStorage(KEYS.USER, {
      name: params.get("name") || "Customer",
      email: params.get("email"),
      phone: params.get("phone") || "",
      role: params.get("role") || "customer"
    });
    bannerMsg = "Welcome back, " + (params.get("name") || "User") + "!";
  } else if (params.get("logged_out") === "1") {
    localStorage.removeItem(KEYS.USER);
    bannerMsg = "Logged out successfully.";
  } else if (params.get("order")) {
    bannerMsg = "Order #" + params.get("order") + " placed successfully!";
  } else if (params.get("added") === "1") {
    bannerMsg = "Product added successfully!";
  } else if (params.get("sent") === "1") {
    bannerMsg = "Thank you! Your message has been sent successfully.";
  } else if (params.get("error")) {
    bannerMsg = params.get("error");
    isError = true;
  }

  if (bannerMsg) {
    const header = document.getElementById("siteHeader");
    if (header && header.parentNode) {
      const wrap = document.createElement("div");
      wrap.className = "container";
      const box = document.createElement("div");
      box.className = "php-banner" + (isError ? " error" : "");
      box.textContent = bannerMsg;
      wrap.appendChild(box);
      header.parentNode.insertBefore(wrap, header.nextSibling);
    }
  }
}

/* ---------------- NAVBAR & FOOTER SETUP ---------------- */

function loadHeaderAndFooter() {
  const currentPage = document.body.getAttribute("data-page");
  const user = getStorage(KEYS.USER, null);

  const header = document.getElementById("siteHeader");
  if (header) {
    header.innerHTML = `
      <div class="container nav-bar">
        <a href="index.html" class="brand">
          <span class="brand-logo">S</span>
          <span>ShopKart</span>
        </a>

        <nav class="nav-links">
          <a href="index.html" class="${currentPage === "home" ? "active" : ""}">Home</a>
          <a href="products.html" class="${currentPage === "products" ? "active" : ""}">Products</a>
          <a href="about.html" class="${currentPage === "about" ? "active" : ""}">About</a>
          <a href="contact.html" class="${currentPage === "contact" ? "active" : ""}">Contact</a>
          ${user && user.role === "admin" ? `<a href="admin.html" class="${currentPage === "admin" ? "active" : ""}">Admin</a>` : ""}
        </nav>

        <div class="nav-actions">
          <a href="login.html" class="nav-btn">${user ? "Hi, " + user.name.split(" ")[0] : "Login"}</a>
          <a href="orders.html" class="nav-btn">Orders <span class="badge-count" id="navOrderCount">0</span></a>
          <a href="wishlist.html" class="nav-btn">Wishlist <span class="badge-count" id="navWishCount">0</span></a>
          <a href="cart.html" class="nav-btn">Cart <span class="badge-count" id="navCartCount">0</span></a>
          <button type="button" class="nav-btn" id="themeBtn" title="Toggle Dark Mode">◐</button>
        </div>
      </div>
    `;
  }

  const footer = document.getElementById("siteFooter");
  if (footer) {
    footer.innerHTML = `
      <div class="container">
        <div class="footer-grid">
          <div class="footer-col">
            <a href="index.html" class="brand">
              <span class="brand-logo">S</span>
              <span>ShopKart</span>
            </a>
            <p>Simple, clean online shopping project built with HTML, CSS, JavaScript, PHP, and MySQL.</p>
          </div>
          <div class="footer-col">
            <strong>Quick Links</strong>
            <a href="products.html">All Products</a>
            <a href="cart.html">Shopping Cart</a>
            <a href="wishlist.html">My Wishlist</a>
            <a href="orders.html">Order History</a>
          </div>
          <div class="footer-col">
            <strong>Account & Info</strong>
            <a href="login.html">Login / Register</a>
            <a href="admin.html">Admin Panel</a>
            <a href="about.html">About Us</a>
            <a href="contact.html">Contact Us</a>
          </div>
        </div>
        <div class="footer-bottom">
          <span>© ${new Date().getFullYear()} ShopKart. All rights reserved.</span>
          <span>HTML, CSS, JavaScript · Connected to PHP & MySQL (shopkart_db)</span>
        </div>
      </div>
    `;
  }

  if (!document.getElementById("toast")) {
    const div = document.createElement("div");
    div.id = "toast";
    div.className = "toast";
    document.body.appendChild(div);
  }

  const savedTheme = getStorage(KEYS.THEME, "light");
  if (savedTheme === "dark") {
    document.body.classList.add("dark");
  }

  const themeBtn = document.getElementById("themeBtn");
  if (themeBtn) {
    themeBtn.addEventListener("click", function () {
      document.body.classList.toggle("dark");
      const isDark = document.body.classList.contains("dark");
      setStorage(KEYS.THEME, isDark ? "dark" : "light");
    });
  }

  updateNavbarCounts();
}

function updateNavbarCounts() {
  const cart = getStorage(KEYS.CART, []);
  const wishlist = getStorage(KEYS.WISHLIST, []);
  const orders = getStorage(KEYS.ORDERS, []);

  let totalCartItems = 0;
  for (let i = 0; i < cart.length; i++) {
    totalCartItems += cart[i].qty;
  }

  const cartEl = document.getElementById("navCartCount");
  const wishEl = document.getElementById("navWishCount");
  const orderEl = document.getElementById("navOrderCount");

  if (cartEl) cartEl.textContent = totalCartItems;
  if (wishEl) wishEl.textContent = wishlist.length;
  if (orderEl) orderEl.textContent = orders.length;
}

/* ---------------- PRODUCT CARD & ACTIONS ---------------- */

function createProductCardHTML(product) {
  const wishlist = getStorage(KEYS.WISHLIST, []);
  const isSaved = wishlist.includes(product.id);
  const outOfStock = product.stock <= 0;

  return `
    <div class="product-card">
      <div class="product-img-wrap">
        <a href="product-details.html?id=${product.id}">
          <img src="${product.image}" alt="${product.name}" onerror="this.src='images/image-fallback.svg'">
        </a>
        <span class="product-tag">${outOfStock ? "Out of Stock" : product.tag}</span>
        <button type="button" class="wish-icon-btn ${isSaved ? "saved" : ""}" onclick="toggleWishlist(${product.id})">
          ${isSaved ? "♥" : "♡"}
        </button>
      </div>
      <div class="product-body">
        <span class="product-meta">${product.category} · ${product.brand} · ★ ${product.rating}</span>
        <h3><a href="product-details.html?id=${product.id}">${product.name}</a></h3>
        <p class="product-desc">${product.description}</p>
        <div class="price-row">
          <strong>${formatMoney(product.price)}</strong>
          <s>${formatMoney(product.oldPrice)}</s>
        </div>
        <div class="card-buttons">
          <a href="product-details.html?id=${product.id}" class="btn btn-outline">Details</a>
          <button type="button" class="btn btn-primary" ${outOfStock ? "disabled" : ""} onclick="addToCart(${product.id}, 1)">
            ${outOfStock ? "Sold Out" : "Add to Cart"}
          </button>
        </div>
      </div>
    </div>
  `;
}

function addToCart(productId, qty, selectedSize, selectedColor) {
  const product = getProductById(productId);
  if (!product) return;

  if (product.stock <= 0) {
    showToast("Sorry, this product is out of stock.");
    return;
  }

  const size = selectedSize || (product.sizes ? product.sizes[0] : "Standard");
  const color = selectedColor || (product.colors ? product.colors[0] : "Default");
  const cart = getStorage(KEYS.CART, []);

  const existingIndex = cart.findIndex(function (item) {
    return item.id === product.id && item.size === size && item.color === color;
  });

  if (existingIndex > -1) {
    if (cart[existingIndex].qty + qty > product.stock) {
      showToast("Only " + product.stock + " units available in stock.");
      return;
    }
    cart[existingIndex].qty += qty;
  } else {
    cart.push({
      id: product.id,
      qty: qty,
      size: size,
      color: color
    });
  }

  setStorage(KEYS.CART, cart);
  updateNavbarCounts();
  showToast(product.name + " added to cart!");
}

function toggleWishlist(productId) {
  let wishlist = getStorage(KEYS.WISHLIST, []);
  const id = Number(productId);

  if (wishlist.includes(id)) {
    wishlist = wishlist.filter(function (item) {
      return item !== id;
    });
    showToast("Removed from wishlist");
  } else {
    wishlist.push(id);
    showToast("Saved to wishlist!");
  }

  setStorage(KEYS.WISHLIST, wishlist);
  updateNavbarCounts();

  const page = document.body.getAttribute("data-page");
  if (page === "home") initHomePage();
  if (page === "products") filterProducts();
  if (page === "wishlist") initWishlistPage();
}

/* ---------------- PAGE 1: HOME PAGE ---------------- */

function initHomePage() {
  const all = getAllProducts();

  // 1. Featured Products Carousel (2 picks from each of the 5 categories = 10 items)
  const featuredBox = document.getElementById("featuredProducts");
  if (featuredBox) {
    const featuredIds = [3, 1, 5, 7, 10, 16, 20, 29, 35, 42];
    const featured = featuredIds
      .map(function (id) { return getProductById(id); })
      .filter(Boolean);
    featuredBox.innerHTML = featured.map(createProductCardHTML).join("");
  }

  // 2. New Arrivals & Everyday Picks Carousel (10 items across all 5 categories)
  const arrivalsBox = document.getElementById("newArrivalsSlider");
  if (arrivalsBox) {
    const arrivalIds = [13, 22, 27, 36, 48, 15, 24, 30, 40, 43];
    const arrivals = arrivalIds
      .map(function (id) { return getProductById(id); })
      .filter(Boolean);
    arrivalsBox.innerHTML = arrivals.map(createProductCardHTML).join("");
  }

  // 3. Hero Banner Slider Controls & Auto-Slide
  const slides = document.querySelectorAll("#heroSlides .hero-slide");
  const dots = document.querySelectorAll("#heroDots .slider-dot");
  const prevBtn = document.getElementById("heroPrev");
  const nextBtn = document.getElementById("heroNext");
  const sliderWrap = document.getElementById("heroSlider");

  if (slides.length > 0 && !sliderWrap.dataset.bound) {
    sliderWrap.dataset.bound = "1";
    let current = 0;

    function goToSlide(index) {
      current = (index + slides.length) % slides.length;
      slides.forEach(function (s, idx) {
        s.classList.toggle("active", idx === current);
      });
      dots.forEach(function (d, idx) {
        d.classList.toggle("active", idx === current);
      });
    }

    if (prevBtn) prevBtn.addEventListener("click", function () { goToSlide(current - 1); });
    if (nextBtn) nextBtn.addEventListener("click", function () { goToSlide(current + 1); });

    dots.forEach(function (dot) {
      dot.addEventListener("click", function () {
        goToSlide(Number(dot.getAttribute("data-slide")));
      });
    });

    let timer = setInterval(function () { goToSlide(current + 1); }, 4500);
    sliderWrap.addEventListener("mouseenter", function () { clearInterval(timer); });
    sliderWrap.addEventListener("mouseleave", function () {
      timer = setInterval(function () { goToSlide(current + 1); }, 4500);
    });
  }

  // 4. Horizontal Product Carousel Arrow Buttons
  document.querySelectorAll(".carousel-btn").forEach(function (btn) {
    if (btn.dataset.bound) return;
    btn.dataset.bound = "1";
    btn.addEventListener("click", function () {
      const targetId = btn.getAttribute("data-carousel-target");
      const dir = Number(btn.getAttribute("data-dir") || 1);
      const track = document.getElementById(targetId);
      if (track) {
        track.scrollBy({ left: dir * 560, behavior: "smooth" });
      }
    });
  });
}

/* ---------------- PAGE 2: PRODUCTS CATALOG ---------------- */

function initProductsPage() {
  const grid = document.getElementById("productGrid");
  if (!grid) return;

  const params = new URLSearchParams(window.location.search);
  const catParam = params.get("category");
  if (catParam && document.getElementById("categoryFilter")) {
    document.getElementById("categoryFilter").value = catParam;
  }

  document.getElementById("searchInput").addEventListener("input", filterProducts);
  document.getElementById("categoryFilter").addEventListener("change", filterProducts);
  document.getElementById("priceFilter").addEventListener("change", filterProducts);
  document.getElementById("sortFilter").addEventListener("change", filterProducts);

  document.getElementById("resetBtn").addEventListener("click", function () {
    document.getElementById("searchInput").value = "";
    document.getElementById("categoryFilter").value = "all";
    document.getElementById("priceFilter").value = "all";
    document.getElementById("sortFilter").value = "default";
    filterProducts();
  });

  filterProducts();
}

function filterProducts() {
  const grid = document.getElementById("productGrid");
  if (!grid) return;

  const search = document.getElementById("searchInput").value.toLowerCase().trim();
  const category = document.getElementById("categoryFilter").value;
  const maxPrice = document.getElementById("priceFilter").value;
  const sortBy = document.getElementById("sortFilter").value;

  let list = getAllProducts().filter(function (p) {
    const matchSearch =
      p.name.toLowerCase().includes(search) ||
      p.brand.toLowerCase().includes(search) ||
      p.category.toLowerCase().includes(search);
    const matchCategory = category === "all" || p.category === category;
    const matchPrice = maxPrice === "all" || p.price <= Number(maxPrice);
    return matchSearch && matchCategory && matchPrice;
  });

  if (sortBy === "low-high") {
    list.sort(function (a, b) { return a.price - b.price; });
  } else if (sortBy === "high-low") {
    list.sort(function (a, b) { return b.price - a.price; });
  } else if (sortBy === "rating") {
    list.sort(function (a, b) { return b.rating - a.rating; });
  }

  document.getElementById("resultCount").textContent = "Showing " + list.length + " product(s)";

  if (list.length === 0) {
    grid.innerHTML = `<div class="empty-box" style="grid-column: 1 / -1;"><h3>No products found</h3><p>Try clearing your search or changing filters.</p></div>`;
  } else {
    grid.innerHTML = list.map(createProductCardHTML).join("");
  }
}

/* ---------------- PAGE 3: PRODUCT DETAILS PAGE ---------------- */

function initProductDetailsPage() {
  const container = document.getElementById("productDetailsBox");
  if (!container) return;

  const params = new URLSearchParams(window.location.search);
  const id = params.get("id") || 1;
  const product = getProductById(id);

  if (!product) {
    container.innerHTML = `<div class="empty-box"><h3>Product not found</h3><a href="products.html" class="btn btn-primary">Back to Products</a></div>`;
    return;
  }

  let specsRows = "";
  if (product.specs) {
    for (const key in product.specs) {
      specsRows += `<tr><th>${key}</th><td>${product.specs[key]}</td></tr>`;
    }
  }

  const sizeOptions = (product.sizes || ["Standard"])
    .map(function (s) { return `<option value="${s}">${s}</option>`; })
    .join("");

  const colorOptions = (product.colors || ["Classic"])
    .map(function (c) { return `<option value="${c}">${c}</option>`; })
    .join("");

  container.innerHTML = `
    <div class="details-layout">
      <div class="details-img">
        <img src="${product.image}" alt="${product.name}" onerror="this.src='images/image-fallback.svg'">
      </div>
      <div class="details-info">
        <span class="product-meta">${product.category} · ${product.brand}</span>
        <h1>${product.name}</h1>
        <div>
          <span class="stock-badge ${product.stock <= 0 ? "out" : ""}">
            ${product.stock > 0 ? "In Stock (" + product.stock + " available)" : "Out of Stock"}
          </span>
          <span style="margin-left: 10px; font-weight: bold;">★ ${product.rating} / 5</span>
        </div>

        <div class="price-row" style="margin-top: 4px;">
          <strong style="font-size: 1.6rem;">${formatMoney(product.price)}</strong>
          <s>${formatMoney(product.oldPrice)}</s>
        </div>

        <p>${product.description}</p>

        <div class="variant-row">
          <label>Select Size / Option
            <select id="detailSize">${sizeOptions}</select>
          </label>
          <label>Select Color
            <select id="detailColor">${colorOptions}</select>
          </label>
          <label>Quantity
            <input type="number" id="detailQty" value="1" min="1" max="${Math.max(1, product.stock)}" style="width: 80px;">
          </label>
        </div>

        <div style="display: flex; gap: 12px; margin-top: 8px;">
          <button type="button" class="btn btn-primary" id="detailAddBtn" ${product.stock <= 0 ? "disabled" : ""}>
            Add to Cart
          </button>
          <button type="button" class="btn btn-outline" onclick="toggleWishlist(${product.id})">
            ♡ Save to Wishlist
          </button>
        </div>

        <h3 style="margin-top: 16px;">Product Specifications</h3>
        <table class="specs-table">
          <tbody>${specsRows}</tbody>
        </table>
      </div>
    </div>
  `;

  const addBtn = document.getElementById("detailAddBtn");
  if (addBtn) {
    addBtn.addEventListener("click", function () {
      const size = document.getElementById("detailSize").value;
      const color = document.getElementById("detailColor").value;
      const qty = Math.max(1, Number(document.getElementById("detailQty").value));
      addToCart(product.id, qty, size, color);
    });
  }
}

/* ---------------- PAGE 4: SHOPPING CART PAGE ---------------- */

function calculateCartTotals() {
  const cart = getStorage(KEYS.CART, []);
  const coupon = getStorage(KEYS.COUPON, "");
  let subtotal = 0;

  for (let i = 0; i < cart.length; i++) {
    const p = getProductById(cart[i].id);
    if (p) {
      subtotal += p.price * cart[i].qty;
    }
  }

  let discount = 0;
  if (coupon === "SAVE10") {
    discount = Math.round(subtotal * 0.10);
  } else if (coupon === "WELCOME200" && subtotal >= 1500) {
    discount = 200;
  }

  const shipping = subtotal === 0 ? 0 : (subtotal - discount >= 999 ? 0 : 49);
  const total = Math.max(0, subtotal - discount) + shipping;

  return { subtotal: subtotal, discount: discount, shipping: shipping, total: total, coupon: coupon };
}

function initCartPage() {
  const container = document.getElementById("cartPageContainer");
  if (!container) return;

  const cart = getStorage(KEYS.CART, []);
  if (cart.length === 0) {
    container.innerHTML = `
      <div class="empty-box">
        <h3>Your cart is empty</h3>
        <p>Looks like you haven't added any items to your cart yet.</p>
        <a href="products.html" class="btn btn-primary">Browse Products</a>
      </div>
    `;
    return;
  }

  let itemsHTML = "";
  for (let i = 0; i < cart.length; i++) {
    const item = cart[i];
    const p = getProductById(item.id);
    if (!p) continue;

    itemsHTML += `
      <div class="cart-item">
        <img src="${p.image}" alt="${p.name}" onerror="this.src='images/image-fallback.svg'">
        <div class="cart-item-info">
          <h3><a href="product-details.html?id=${p.id}">${p.name}</a></h3>
          <p class="product-meta">Size: ${item.size} · Color: ${item.color}</p>
          <p><strong>${formatMoney(p.price)}</strong> each</p>
          <div class="qty-box">
            <button type="button" onclick="changeCartQty(${i}, -1)">−</button>
            <span>${item.qty}</span>
            <button type="button" onclick="changeCartQty(${i}, 1)">+</button>
            <button type="button" class="btn btn-outline btn-sm" style="width: auto; margin-left: 10px;" onclick="removeCartItem(${i})">Remove</button>
          </div>
        </div>
        <div>
          <strong>${formatMoney(p.price * item.qty)}</strong>
        </div>
      </div>
    `;
  }

  const totals = calculateCartTotals();

  container.innerHTML = `
    <div class="two-col-layout">
      <div class="box-card">
        <h2>Cart Items (${cart.length})</h2>
        ${itemsHTML}
      </div>

      <div class="box-card">
        <h2>Order Summary</h2>
        <div class="summary-row" style="margin-top: 14px;">
          <span>Subtotal</span>
          <strong>${formatMoney(totals.subtotal)}</strong>
        </div>
        <div class="summary-row">
          <span>Discount ${totals.coupon ? "(" + totals.coupon + ")" : ""}</span>
          <strong style="color: var(--accent);">−${formatMoney(totals.discount)}</strong>
        </div>
        <div class="summary-row">
          <span>Shipping (Free above ₹999)</span>
          <strong>${totals.shipping === 0 ? "FREE" : formatMoney(totals.shipping)}</strong>
        </div>
        <div class="summary-row summary-total">
          <span>Total Payable</span>
          <strong>${formatMoney(totals.total)}</strong>
        </div>

        <div class="coupon-box">
          <input type="text" id="couponInput" placeholder="Coupon (SAVE10 / WELCOME200)" value="${totals.coupon}">
          <button type="button" class="btn btn-outline" onclick="applyCoupon()">Apply</button>
        </div>

        <a href="checkout.html" class="btn btn-primary btn-full">Proceed to Checkout →</a>
      </div>
    </div>
  `;
}

function changeCartQty(index, delta) {
  const cart = getStorage(KEYS.CART, []);
  if (!cart[index]) return;

  const product = getProductById(cart[index].id);
  const newQty = cart[index].qty + delta;

  if (newQty <= 0) {
    cart.splice(index, 1);
  } else if (product && newQty > product.stock) {
    showToast("Maximum available stock reached.");
    return;
  } else {
    cart[index].qty = newQty;
  }

  setStorage(KEYS.CART, cart);
  updateNavbarCounts();
  initCartPage();
}

function removeCartItem(index) {
  const cart = getStorage(KEYS.CART, []);
  cart.splice(index, 1);
  setStorage(KEYS.CART, cart);
  updateNavbarCounts();
  showToast("Item removed from cart");
  initCartPage();
}

function applyCoupon() {
  const code = document.getElementById("couponInput").value.trim().toUpperCase();
  const totals = calculateCartTotals();

  if (code === "") {
    setStorage(KEYS.COUPON, "");
    showToast("Coupon removed");
  } else if (code === "SAVE10") {
    setStorage(KEYS.COUPON, "SAVE10");
    showToast("SAVE10 applied (10% off)!");
  } else if (code === "WELCOME200" && totals.subtotal >= 1500) {
    setStorage(KEYS.COUPON, "WELCOME200");
    showToast("WELCOME200 applied (₹200 off)!");
  } else {
    showToast("Invalid code or minimum ₹1,500 order not met.");
    return;
  }
  initCartPage();
}

/* ---------------- PAGE 5: WISHLIST PAGE ---------------- */

function initWishlistPage() {
  const container = document.getElementById("wishlistPageContainer");
  if (!container) return;

  const wishlist = getStorage(KEYS.WISHLIST, []);
  if (wishlist.length === 0) {
    container.innerHTML = `
      <div class="empty-box">
        <h3>Your wishlist is empty</h3>
        <p>Click the heart icon (♡) on any product to save it here.</p>
        <a href="products.html" class="btn btn-primary">Explore Products</a>
      </div>
    `;
    return;
  }

  let cardsHTML = "";
  for (let i = 0; i < wishlist.length; i++) {
    const p = getProductById(wishlist[i]);
    if (!p) continue;
    cardsHTML += `
      <div class="product-card">
        <div class="product-img-wrap">
          <a href="product-details.html?id=${p.id}">
            <img src="${p.image}" alt="${p.name}" onerror="this.src='images/image-fallback.svg'">
          </a>
        </div>
        <div class="product-body">
          <span class="product-meta">${p.category} · ${p.brand}</span>
          <h3>${p.name}</h3>
          <div class="price-row">
            <strong>${formatMoney(p.price)}</strong>
            <s>${formatMoney(p.oldPrice)}</s>
          </div>
          <div class="card-buttons">
            <button type="button" class="btn btn-primary" ${p.stock <= 0 ? "disabled" : ""} onclick="moveWishlistToCart(${p.id})">
              Move to Cart
            </button>
            <button type="button" class="btn btn-outline" onclick="toggleWishlist(${p.id})">
              Remove
            </button>
          </div>
        </div>
      </div>
    `;
  }

  container.innerHTML = `<div class="product-grid">${cardsHTML}</div>`;
}

function moveWishlistToCart(productId) {
  addToCart(productId, 1);
  let wishlist = getStorage(KEYS.WISHLIST, []);
  wishlist = wishlist.filter(function (id) { return id !== Number(productId); });
  setStorage(KEYS.WISHLIST, wishlist);
  updateNavbarCounts();
  initWishlistPage();
}

/* ---------------- PAGE 6: CHECKOUT & PAYMENT PAGE ---------------- */

function initCheckoutPage() {
  const container = document.getElementById("checkoutPageContainer");
  if (!container) return;

  const user = getStorage(KEYS.USER, null);
  if (!user) {
    window.location.href = "login.html?redirect=checkout.html";
    return;
  }

  const cart = getStorage(KEYS.CART, []);
  if (cart.length === 0) {
    container.innerHTML = `
      <div class="empty-box">
        <h3>Your cart is empty</h3>
        <p>Add some products to your cart before proceeding to checkout.</p>
        <a href="products.html" class="btn btn-primary">Shop Now</a>
      </div>
    `;
    return;
  }

  const totals = calculateCartTotals();

  container.innerHTML = `
    <div class="two-col-layout">
      <form class="box-card form-box" id="checkoutForm" action="checkout.php" method="POST">
        <h2>1. Delivery Address</h2>
        <input type="hidden" name="total_amount" value="${totals.total}">
        <div class="form-row">
          <label class="form-field">Full Name *
            <input type="text" name="customer_name" required value="${user.name || ""}">
          </label>
          <label class="form-field">Mobile Number *
            <input type="tel" name="phone" required maxlength="10" value="${user.phone || ""}">
          </label>
        </div>

        <label class="form-field">Email Address *
          <input type="email" name="email" required value="${user.email || ""}">
        </label>

        <label class="form-field">Complete Address *
          <textarea name="address" rows="2" required placeholder="House No, Street, Locality"></textarea>
        </label>

        <div class="form-row">
          <label class="form-field">City *
            <input type="text" name="city" required>
          </label>
          <label class="form-field">PIN Code (6 digits) *
            <input type="text" name="pincode" required maxlength="6">
          </label>
        </div>

        <h2 style="margin-top: 10px;">2. Payment Method</h2>
        <label class="form-field">Choose Payment Option *
          <select name="payment_method" id="paymentSelect" required>
            <option value="UPI">UPI (Google Pay / PhonePe / Paytm)</option>
            <option value="Card">Credit / Debit Card</option>
            <option value="COD">Cash on Delivery (COD)</option>
          </select>
        </label>

        <div id="upiInputBox" class="form-field">
          <label class="form-field">Enter UPI ID (Demo)
            <input type="text" name="upi_id" placeholder="yourname@upi">
          </label>
        </div>

        <p class="error-text" id="checkoutError"></p>
        <button type="submit" class="btn btn-primary btn-full">Pay ${formatMoney(totals.total)} & Place Order</button>
      </form>

      <div class="box-card">
        <h2>Order Summary</h2>
        <p class="product-meta" style="margin: 8px 0;">${cart.length} item(s) in order</p>
        <div class="summary-row"><span>Subtotal</span><strong>${formatMoney(totals.subtotal)}</strong></div>
        <div class="summary-row"><span>Discount</span><strong>−${formatMoney(totals.discount)}</strong></div>
        <div class="summary-row"><span>Shipping</span><strong>${totals.shipping === 0 ? "FREE" : formatMoney(totals.shipping)}</strong></div>
        <div class="summary-row summary-total"><span>Total Payable</span><strong>${formatMoney(totals.total)}</strong></div>
      </div>
    </div>
  `;

  document.getElementById("paymentSelect").addEventListener("change", function (e) {
    document.getElementById("upiInputBox").style.display = e.target.value === "UPI" ? "flex" : "none";
  });

  document.getElementById("checkoutForm").addEventListener("submit", function (e) {
    const form = e.target;
    const name = form.customer_name.value.trim();
    const phone = form.phone.value.trim();
    const address = form.address.value.trim();
    const city = form.city.value.trim();
    const pincode = form.pincode.value.trim();
    const payment = form.payment_method.value;

    if (name.length < 2 || !/^\d{10}$/.test(phone) || address.length < 5 || !/^\d{6}$/.test(pincode)) {
      e.preventDefault();
      document.getElementById("checkoutError").textContent = "Please fill all fields properly (10-digit phone & 6-digit PIN).";
      return;
    }

    // Save local order copy for Orders page UI, then let form POST directly to checkout.php
    const orderItems = [];
    for (let i = 0; i < cart.length; i++) {
      const p = getProductById(cart[i].id);
      if (p) {
        orderItems.push({
          name: p.name,
          qty: cart[i].qty,
          size: cart[i].size,
          color: cart[i].color,
          price: p.price
        });
      }
    }

    const orders = getStorage(KEYS.ORDERS, []);
    orders.unshift({
      orderId: "ORD" + Date.now().toString().slice(-6),
      userEmail: user.email,
      customerName: name,
      phone: phone,
      address: address + ", " + city + " - " + pincode,
      paymentMethod: payment,
      items: orderItems,
      total: totals.total,
      status: "Processing",
      date: new Date().toLocaleDateString("en-IN")
    });
    setStorage(KEYS.ORDERS, orders);
    setStorage(KEYS.CART, []);
    setStorage(KEYS.COUPON, "");
  });
}

/* ---------------- PAGE 7: LOGIN & REGISTER PAGE ---------------- */

function initLoginPage() {
  const container = document.getElementById("loginPageContainer");
  if (!container) return;

  const user = getStorage(KEYS.USER, null);

  if (user) {
    container.innerHTML = `
      <div class="box-card" style="max-width: 500px; margin: 0 auto;">
        <p class="eyebrow">Logged In</p>
        <h2>Welcome, ${user.name}</h2>
        <p class="product-meta" style="margin: 8px 0;">Email: ${user.email} · Phone: ${user.phone}</p>
        <p>Account Role: <strong>${user.role.toUpperCase()}</strong></p>
        <div style="display: flex; gap: 10px; margin-top: 20px;">
          <a href="orders.html" class="btn btn-primary">My Orders</a>
          ${user.role === "admin" ? `<a href="admin.html" class="btn btn-outline">Admin Panel</a>` : ""}
          <a href="logout.php" class="btn btn-danger">Logout</a>
        </div>
      </div>
    `;
    return;
  }

  container.innerHTML = `
    <div class="two-col-layout" style="grid-template-columns: 1fr 1fr;">
      <form class="box-card form-box" id="loginForm" action="login.php" method="POST">
        <h2>Sign In</h2>
        <p class="product-meta">Demo Admin: <strong>admin@shopkart.com</strong> / <strong>admin123</strong></p>
        <label class="form-field">Email Address *
          <input type="email" name="email" required placeholder="Enter your email">
        </label>
        <label class="form-field">Password *
          <input type="password" name="password" required placeholder="Enter password">
        </label>
        <p class="error-text" id="loginError"></p>
        <button type="submit" class="btn btn-primary btn-full">Login</button>
      </form>

      <form class="box-card form-box" id="registerForm" action="register.php" method="POST">
        <h2>Create New Account</h2>
        <label class="form-field">Full Name *
          <input type="text" name="name" required placeholder="Your full name">
        </label>
        <label class="form-field">Email Address *
          <input type="email" name="email" required placeholder="you@example.com">
        </label>
        <label class="form-field">Mobile Number (10 digits) *
          <input type="tel" name="phone" required maxlength="10" placeholder="9876543210">
        </label>
        <label class="form-field">Password *
          <input type="password" name="password" required minlength="4" placeholder="Create password">
        </label>
        <p class="error-text" id="registerError"></p>
        <button type="submit" class="btn btn-outline btn-full">Register</button>
      </form>
    </div>
  `;

  // Validate only on error; otherwise submit directly to register.php
  document.getElementById("registerForm").addEventListener("submit", function (e) {
    const phone = e.target.phone.value.trim();
    if (!/^\d{10}$/.test(phone)) {
      e.preventDefault();
      document.getElementById("registerError").textContent = "Enter a valid 10-digit mobile number.";
    }
  });
}

/* ---------------- PAGE 8: ORDER HISTORY PAGE ---------------- */

function initOrdersPage() {
  const container = document.getElementById("ordersPageContainer");
  if (!container) return;

  const user = getStorage(KEYS.USER, null);
  if (!user) {
    window.location.href = "login.html?redirect=orders.html";
    return;
  }

  const allOrders = getStorage(KEYS.ORDERS, []);
  const myOrders = allOrders.filter(function (o) {
    return user.role === "admin" || o.userEmail === user.email;
  });

  if (myOrders.length === 0) {
    container.innerHTML = `
      <div class="empty-box">
        <h3>No orders placed yet</h3>
        <p>When you buy items from ShopKart, your orders will appear here.</p>
        <a href="products.html" class="btn btn-primary">Start Shopping</a>
      </div>
    `;
    return;
  }

  let html = "";
  for (let i = 0; i < myOrders.length; i++) {
    const o = myOrders[i];
    const itemsText = o.items.map(function (it) {
      return it.name + " (" + it.size + ") × " + it.qty;
    }).join(", ");

    html += `
      <div class="order-card">
        <div class="order-top">
          <div>
            <strong>Order #${o.orderId}</strong>
            <span class="product-meta"> · Date: ${o.date}</span>
          </div>
          <span class="status-pill ${o.status === "Cancelled" ? "cancelled" : ""}">${o.status}</span>
        </div>
        <p><strong>Items:</strong> ${itemsText}</p>
        <p><strong>Delivery Address:</strong> ${o.address}</p>
        <p><strong>Total Amount:</strong> ${formatMoney(o.total)} (${o.paymentMethod})</p>
        <div style="margin-top: 12px; display: flex; gap: 10px;">
          ${o.status === "Processing" ? `<button type="button" class="btn btn-danger btn-sm" onclick="cancelOrder('${o.orderId}')">Cancel Order</button>` : ""}
          <button type="button" class="btn btn-outline btn-sm" onclick="window.print()">Print Receipt</button>
        </div>
      </div>
    `;
  }

  container.innerHTML = html;
}

function cancelOrder(orderId) {
  const orders = getStorage(KEYS.ORDERS, []);
  for (let i = 0; i < orders.length; i++) {
    if (orders[i].orderId === orderId && orders[i].status === "Processing") {
      orders[i].status = "Cancelled";
      break;
    }
  }
  setStorage(KEYS.ORDERS, orders);
  showToast("Order #" + orderId + " cancelled");
  initOrdersPage();
}

/* ---------------- PAGE 9: ADMIN PANEL PAGE ---------------- */

function initAdminPage() {
  const container = document.getElementById("adminPageContainer");
  if (!container) return;

  const user = getStorage(KEYS.USER, null);
  if (!user || user.role !== "admin") {
    container.innerHTML = `
      <div class="empty-box">
        <h3>Admin Access Only</h3>
        <p>Please login using <strong>admin@shopkart.com</strong> / <strong>admin123</strong> to open the Admin Dashboard.</p>
        <a href="login.html?redirect=admin.html" class="btn btn-primary">Go to Login</a>
      </div>
    `;
    return;
  }

  const orders = getStorage(KEYS.ORDERS, []);
  const products = getAllProducts();

  let orderRows = orders.map(function (o) {
    return `
      <tr>
        <td>#${o.orderId}</td>
        <td>${o.customerName}</td>
        <td>${formatMoney(o.total)}</td>
        <td>
          <select onchange="updateOrderStatus('${o.orderId}', this.value)">
            <option value="Processing" ${o.status === "Processing" ? "selected" : ""}>Processing</option>
            <option value="Shipped" ${o.status === "Shipped" ? "selected" : ""}>Shipped</option>
            <option value="Delivered" ${o.status === "Delivered" ? "selected" : ""}>Delivered</option>
            <option value="Cancelled" ${o.status === "Cancelled" ? "selected" : ""}>Cancelled</option>
          </select>
        </td>
      </tr>
    `;
  }).join("");

  container.innerHTML = `
    <div class="two-col-layout" style="grid-template-columns: 1fr 1fr;">
      <form class="box-card form-box" id="adminAddProductForm" action="add_product.php" method="POST">
        <h2>Add New Product</h2>
        <label class="form-field">Product Name *
          <input type="text" name="name" required placeholder="e.g. Leather Wallet">
        </label>
        <div class="form-row">
          <label class="form-field">Brand *
            <input type="text" name="brand" required value="ShopKart">
          </label>
          <label class="form-field">Category *
            <select name="category">
              <option>Fashion</option>
              <option>Electronics</option>
              <option>Footwear</option>
              <option>Home</option>
              <option>Accessories</option>
            </select>
          </label>
        </div>
        <div class="form-row">
          <label class="form-field">Price (₹) *
            <input type="number" name="price" required min="1" placeholder="999">
          </label>
          <label class="form-field">Stock Quantity *
            <input type="number" name="stock" required min="1" value="10">
          </label>
        </div>
        <label class="form-field">Description *
          <textarea name="description" rows="2" required placeholder="Short product description"></textarea>
        </label>
        <button type="submit" class="btn btn-primary">Add Product to Store</button>
      </form>

      <div class="box-card">
        <h2>Customer Orders (${orders.length})</h2>
        ${orders.length === 0 ? `<p class="product-meta" style="margin-top: 10px;">No orders placed yet.</p>` : `
          <table class="specs-table">
            <thead>
              <tr><th>Order ID</th><th>Customer</th><th>Total</th><th>Status</th></tr>
            </thead>
            <tbody>${orderRows}</tbody>
          </table>
        `}
        <p class="product-meta" style="margin-top: 16px;">Total Products in Store: <strong>${products.length}</strong></p>
      </div>
    </div>
  `;

  // Save to localStorage for instant UI preview, then allow normal POST to add_product.php
  document.getElementById("adminAddProductForm").addEventListener("submit", function (e) {
    const f = e.target;
    const extra = getStorage(KEYS.ADMIN_PRODUCTS, []);
    extra.push({
      id: getAllProducts().length + 1,
      name: f.name.value.trim(),
      brand: f.brand.value.trim(),
      category: f.category.value,
      price: Number(f.price.value),
      oldPrice: Math.round(Number(f.price.value) * 1.25),
      stock: Number(f.stock.value),
      rating: 4.5,
      tag: "New",
      image: "images/product-01.jpg",
      sizes: ["Standard"],
      colors: ["Classic"],
      description: f.description.value.trim(),
      specs: { Condition: "New", Warranty: "1 Year" }
    });
    setStorage(KEYS.ADMIN_PRODUCTS, extra);
  });
}

function updateOrderStatus(orderId, newStatus) {
  const orders = getStorage(KEYS.ORDERS, []);
  for (let i = 0; i < orders.length; i++) {
    if (orders[i].orderId === orderId) {
      orders[i].status = newStatus;
      break;
    }
  }
  setStorage(KEYS.ORDERS, orders);
  showToast("Order #" + orderId + " updated to " + newStatus);
}

/* ---------------- PAGE 10: CONTACT FORM ---------------- */

function initContactPage() {
  // contactForm submits directly to contact.php (no e.preventDefault)
}

/* ---------------- INITIALIZE ON PAGE LOAD ---------------- */

document.addEventListener("DOMContentLoaded", function () {
  syncPhpRedirectState();
  loadHeaderAndFooter();

  const page = document.body.getAttribute("data-page");
  if (page === "home") initHomePage();
  if (page === "products") initProductsPage();
  if (page === "product-details") initProductDetailsPage();
  if (page === "cart") initCartPage();
  if (page === "wishlist") initWishlistPage();
  if (page === "checkout") initCheckoutPage();
  if (page === "login") initLoginPage();
  if (page === "orders") initOrdersPage();
  if (page === "admin") initAdminPage();
  if (page === "contact") initContactPage();
});
