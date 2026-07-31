const IMG = {
  skincare: "https://images.unsplash.com/photo-1556228578-8c89e6adf883?auto=format&fit=crop&w=800&q=85",
  serum: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=800&q=85",
  makeup: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=800&q=85",
  hair: "https://images.unsplash.com/photo-1527799820374-dcf8d9d4a388?auto=format&fit=crop&w=800&q=85",
  clean: "https://images.unsplash.com/photo-1612817288484-6f916006741a?auto=format&fit=crop&w=800&q=85",
  perfume: "https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=800&q=85",
  lipstick: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=800&q=85",
  dropper: "https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?auto=format&fit=crop&w=800&q=85"
};

const PRODUCTS = [
  { id: 1, brand: "Rhode", name: "Pocket Blush Krem Ənlik", category: "Makiyaj", price: 68, badge: "🔥 YENİ VİRAL", viral: true, image: IMG.makeup },
  { id: 2, brand: "Rhode", name: "Glazing Milk Essence", category: "Dəriyə qulluq", price: 72, badge: "🔥 2026 TREND", viral: true, image: IMG.serum },
  { id: 3, brand: "Rhode", name: "Peptide Lip Tint — Honey Mango", category: "Dodaq", price: 46, badge: "VİRAL", viral: true, image: IMG.lipstick },
  { id: 4, brand: "Rare Beauty", name: "Soft Pinch Maye Ənlik", category: "Makiyaj", price: 54, badge: "TIKTOK FAVORİTİ", viral: true, image: IMG.makeup },
  { id: 5, brand: "e.l.f.", name: "Halo Glow Liquid Filter", category: "Makiyaj", price: 35, badge: "VİRAL GLOW", viral: true, image: IMG.makeup },
  { id: 6, brand: "Byoma", name: "Phyto Mucin Glow Serum", category: "Dəriyə qulluq", price: 42, badge: "YENİ VİRAL", viral: true, image: IMG.serum },
  { id: 7, brand: "Byoma", name: "Balancing Face Mist", category: "Dəriyə qulluq", price: 32, badge: "SUMMER TREND", viral: true, image: IMG.skincare },
  { id: 8, brand: "COSRX", name: "Advanced Snail 96 Mucin Essence", category: "Dəriyə qulluq", price: 39, badge: "K-BEAUTY VİRAL", viral: true, image: IMG.clean },
  { id: 9, brand: "Sol de Janeiro", name: "Cheirosa 62 Ətirli Bədən Spreyi", category: "Ətir", price: 59, badge: "VİRAL QOXU", viral: true, image: IMG.perfume },
  { id: 10, brand: "Laneige", name: "Lip Sleeping Mask — Berry", category: "Dodaq", price: 38, badge: "GECƏ RUTİNİ", viral: true, image: IMG.lipstick },
  { id: 11, brand: "Saie", name: "Glow Sculpt Multi-Use Blush", category: "Makiyaj", price: 52, badge: "GLOW TREND", viral: true, image: IMG.makeup },
  { id: 12, brand: "By Terry", name: "Tea to Tan Hydra Bronze Mist", category: "Makiyaj", price: 89, badge: "İNDİ VİRAL", viral: true, image: IMG.skincare },
  { id: 13, brand: "Beauty of Joseon", name: "Relief Sun SPF50+ Günəş Kremi", category: "Dəriyə qulluq", price: 34, oldPrice: 39, badge: "BESTSELLER", viral: true, image: IMG.skincare },
  { id: 14, brand: "Anua", name: "Heartleaf 77% Sakitləşdirici Tonik", category: "Dəriyə qulluq", price: 41, badge: "K-BEAUTY TOP", viral: true, image: IMG.serum },
  { id: 15, brand: "The Ordinary", name: "Niacinamide 10% + Zinc 1%", category: "Dəriyə qulluq", price: 26, badge: "TOP SEÇİM", image: IMG.dropper },
  { id: 16, brand: "The Ordinary", name: "UV Filters SPF 45 Serum", category: "Dəriyə qulluq", price: 36, badge: "2026 YENİ", viral: true, image: IMG.serum },
  { id: 17, brand: "Charlotte Tilbury", name: "Pillow Talk Matte Pomada", category: "Dodaq", price: 62, badge: "İKONİK", image: IMG.lipstick },
  { id: 18, brand: "Dior", name: "Addict Lip Glow Oil", category: "Dodaq", price: 78, badge: "LUXE FAVORİT", viral: true, image: IMG.lipstick },
  { id: 19, brand: "Fenty Beauty", name: "Gloss Bomb Universal Lip Luminizer", category: "Dodaq", price: 55, badge: "BESTSELLER", image: IMG.lipstick },
  { id: 20, brand: "Maybelline", name: "Lifter Gloss + Hyaluronic Acid", category: "Dodaq", price: 22, oldPrice: 27, badge: "BÜDCƏ DOSTU", image: IMG.lipstick },
  { id: 21, brand: "Yves Saint Laurent", name: "Libre Eau de Parfum 90 ml", category: "Ətir", price: 229, badge: "PREMİUM", image: IMG.perfume },
  { id: 22, brand: "Kayali", name: "Vanilla 28 Eau de Parfum", category: "Ətir", price: 195, badge: "VİRAL ƏTİR", viral: true, image: IMG.perfume },
  { id: 23, brand: "Burberry", name: "Goddess Eau de Parfum", category: "Ətir", price: 214, badge: "ÇOX SEVİLƏN", image: IMG.perfume },
  { id: 24, brand: "Carolina Herrera", name: "Good Girl Blush Elixir", category: "Ətir", price: 248, badge: "LUXE", image: IMG.perfume },
  { id: 25, brand: "Kérastase", name: "Elixir Ultime Saç Yağı", category: "Saç baxımı", price: 76, oldPrice: 84, badge: "−10%", image: IMG.hair },
  { id: 26, brand: "Ouai", name: "Detox Shampoo", category: "Saç baxımı", price: 59, badge: "SUMMER RESET", viral: true, image: IMG.hair },
  { id: 27, brand: "Olaplex", name: "No.7 Bonding Oil", category: "Saç baxımı", price: 61, badge: "SALON FAVORİTİ", image: IMG.hair },
  { id: 28, brand: "Color Wow", name: "Dream Coat Supernatural Spray", category: "Saç baxımı", price: 72, badge: "VİRAL SAÇ", viral: true, image: IMG.hair },
  { id: 29, brand: "TIRTIR", name: "Mask Fit Red Cushion SPF40", category: "Makiyaj", price: 47, badge: "K-BEAUTY VİRAL", viral: true, image: IMG.makeup },
  { id: 30, brand: "Huda Beauty", name: "Easy Bake Loose Powder", category: "Makiyaj", price: 67, badge: "BAKING FAVORİTİ", image: IMG.makeup },
  { id: 31, brand: "Milk Makeup", name: "Hydro Grip Primer", category: "Makiyaj", price: 64, badge: "UZUNMÜDDƏTLİ", image: IMG.makeup },
  { id: 32, brand: "One/Size", name: "On 'Til Dawn Setting Spray", category: "Makiyaj", price: 71, badge: "VİRAL FİKSATOR", viral: true, image: IMG.skincare },
  { id: 33, brand: "CeraVe", name: "Hydrating Facial Cleanser", category: "Dəriyə qulluq", price: 31, badge: "DERMA FAVORİT", image: IMG.clean },
  { id: 34, brand: "La Roche-Posay", name: "Cicaplast Baume B5+", category: "Dəriyə qulluq", price: 37, badge: "BARRIER CARE", image: IMG.skincare },
  { id: 35, brand: "Medicube", name: "Age-R Booster Pro", category: "Dəriyə qulluq", price: 489, badge: "VİRAL BEAUTY TECH", viral: true, image: IMG.clean },
  { id: 36, brand: "Dyson", name: "Airwrap Multi-Styler Complete", category: "Saç baxımı", price: 1499, badge: "18 AY KREDİT", image: IMG.hair },
  { id: 37, brand: "NARS", name: "Light Reflecting Foundation", category: "Makiyaj", price: 86, badge: "İPƏK KİMİ DƏRİ", viral: true, image: IMG.makeup },
  { id: 38, brand: "Hourglass", name: "Ambient Lighting Palette", category: "Makiyaj", price: 139, badge: "LUXE GLOW", image: IMG.makeup },
  { id: 39, brand: "Patrick Ta", name: "Major Headlines Blush Duo", category: "Makiyaj", price: 82, badge: "VİRAL DUO", viral: true, image: IMG.makeup },
  { id: 40, brand: "Summer Fridays", name: "Lip Butter Balm", category: "Dodaq", price: 49, badge: "VİRAL BALM", viral: true, image: IMG.lipstick },
  { id: 41, brand: "Drunk Elephant", name: "D-Bronzi Bronzing Drops", category: "Dəriyə qulluq", price: 69, badge: "TIKTOK VİRAL", viral: true, image: IMG.serum },
  { id: 42, brand: "Glow Recipe", name: "Watermelon Glow Dew Drops", category: "Dəriyə qulluq", price: 64, badge: "GLASS SKIN", viral: true, image: IMG.serum },
  { id: 43, brand: "K18", name: "Leave-In Molecular Repair Mask", category: "Saç baxımı", price: 109, badge: "SAÇ XİLASI", viral: true, image: IMG.hair },
  { id: 44, brand: "Gisou", name: "Honey Infused Hair Oil", category: "Saç baxımı", price: 78, badge: "VİRAL PARLAQLIQ", viral: true, image: IMG.hair },
  { id: 45, brand: "Giorgio Armani", name: "Sì Eau de Parfum", category: "Ətir", price: 245, badge: "İKONİK ƏTİR", image: IMG.perfume },
  { id: 46, brand: "Valentino", name: "Donna Born In Roma", category: "Ətir", price: 239, badge: "ÇOX SEVİLƏN", image: IMG.perfume },
  { id: 47, brand: "Ole Henriksen", name: "Pout Preserve Peptide Lip Treatment", category: "Dodaq", price: 39, badge: "VİRAL PEPTİD", viral: true, image: IMG.lipstick },
  { id: 48, brand: "Tower 28", name: "LipSoftie Tinted Lip Treatment", category: "Dodaq", price: 36, badge: "YUMŞAQ DODAQ", viral: true, image: IMG.lipstick }
];

const PRODUCT_SLUGS = [
  "rhode-pocket-blush", "rhode-glazing-milk", "rhode-peptide-lip-tint", "rare-beauty-soft-pinch",
  "elf-halo-glow", "byoma-phyto-mucin", "byoma-face-mist", "cosrx-snail-essence",
  "sol-de-janeiro-62", "laneige-lip-mask", "saie-glow-sculpt", "by-terry-tea-to-tan",
  "beauty-of-joseon-relief-sun", "anua-heartleaf-toner", "ordinary-niacinamide", "ordinary-uv-serum",
  "charlotte-tilbury-pillow-talk", "dior-lip-glow-oil", "fenty-gloss-bomb", "maybelline-lifter-gloss",
  "ysl-libre", "kayali-vanilla-28", "burberry-goddess", "good-girl-blush",
  "kerastase-elixir", "ouai-detox-shampoo", "olaplex-no7", "color-wow-dream-coat",
  "tirtir-red-cushion", "huda-easy-bake", "milk-hydro-grip", "one-size-setting-spray",
  "cerave-hydrating-cleanser", "lrp-cicaplast", "medicube-booster-pro", "dyson-airwrap",
  "nars-light-reflecting", "hourglass-ambient-palette", "patrick-ta-blush-duo", "summer-fridays-lip-butter",
  "drunk-elephant-bronzi", "glow-recipe-dew-drops", "k18-leave-in-mask", "gisou-hair-oil",
  "armani-si", "valentino-born-in-roma", "ole-henriksen-pout-preserve", "tower28-lipsoftie"
];

PRODUCTS.forEach((product, index) => {
  const slug = PRODUCT_SLUGS[index];
  const catalog = window.PRODUCT_IMAGES?.[slug];
  product.slug = slug;
  if (!catalog) return;
  product.image = catalog.image;
  product.name = catalog.matchedName;
  product.brand = catalog.brand;
  product.rating = catalog.rating;
  product.reviews = catalog.reviews;
  product.source = catalog.source;
});

const state = {
  category: "Hamısı",
  query: "",
  visible: 12,
  cart: JSON.parse(localStorage.getItem("beauty-shop-cart") || "{}"),
  builder: [],
  orderDiscount: 0
};

const quizState = {
  step: 1,
  skinType: "Qarışıq",
  skinGoal: "Parlaq və canlı görünüş",
  skinBudget: "150–250 ₼"
};

const SOCIAL_SIGNALS = [
  "Bu həftə Instagramda 520+ paylaşım",
  "Viral Məhsul · reels favoriti",
  "Story-lərdə ən çox saxlanan",
  "Beauty creator-ların seçimi",
  "Glass skin rutininə əlavə edilir",
  "Səbətlərdə trend olan məhsul"
];

const HEART_ICON = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20s-7-4.3-7-10a4 4 0 0 1 7-2.4A4 4 0 0 1 19 10c0 5.7-7 10-7 10z"/></svg>`;

const BUNDLES = {
  glow: {
    title: "Glass Skin Glow Set",
    tag: "🔥 TikTok viral",
    vibe: "glass",
    slugs: ["rhode-glazing-milk", "glow-recipe-dew-drops", "beauty-of-joseon-relief-sun", "laneige-lip-mask"],
    note: "Parlaq, canlı və baxımlı dəri effekti üçün səhər/axşam rutin."
  },
  luxe: {
    title: "Luxe Gift Set",
    tag: "Premium hədiyyə",
    vibe: "dark",
    slugs: ["ysl-libre", "dior-lip-glow-oil", "hourglass-ambient-palette"],
    note: "Ətir, dodaq parlaqlığı və luxe glow — hədiyyə üçün hazır kombin."
  },
  barrier: {
    title: "Clean Barrier Routine",
    tag: "Sızanaq / bariyer",
    vibe: "soft",
    slugs: ["cerave-hydrating-cleanser", "anua-heartleaf-toner", "lrp-cicaplast", "byoma-face-mist"],
    note: "Həssas, qızarmış və bariyeri zəifləmiş dəri üçün sakit rutin."
  },
  thinHair: {
    title: "Nazik Saçlar üçün Həcm Seti",
    tag: "Saç baxımı",
    vibe: "hair",
    slugs: ["ouai-detox-shampoo", "color-wow-dream-coat", "gisou-hair-oil", "olaplex-no7"],
    note: "Ağırlaşdırmadan parıltı, həcm və daha baxımlı saç görünüşü."
  },
  makeupBag: {
    title: "Bir Qızın Makiyaj Çantası",
    tag: "Daily makeup",
    vibe: "makeup",
    slugs: ["rare-beauty-soft-pinch", "charlotte-tilbury-pillow-talk", "milk-hydro-grip", "one-size-setting-spray", "fenty-gloss-bomb"],
    note: "Gündəlik çantada lazım olan primer, ənlik, dodaq və fiksator kombini."
  },
  dateNight: {
    title: "Date Night Glow Set",
    tag: "Gecə görünüşü",
    vibe: "date",
    slugs: ["kayali-vanilla-28", "dior-lip-glow-oil", "patrick-ta-blush-duo", "nars-light-reflecting"],
    note: "Qoxu, parıltı və yumşaq glam görünüşü üçün romantik seçim."
  },
  miniSpa: {
    title: "Ev Spa Rutin Seti",
    tag: "Self-care",
    vibe: "spa",
    slugs: ["laneige-lip-mask", "cosrx-snail-essence", "lrp-cicaplast", "k18-leave-in-mask"],
    note: "Axşam özünə qulluq ritualı: dodaq, dəri və saç baxımı bir yerdə."
  },
  summerBag: {
    title: "Yay Çantası Seti",
    tag: "Summer essentials",
    vibe: "summer",
    slugs: ["beauty-of-joseon-relief-sun", "sol-de-janeiro-62", "tower28-lipsoftie", "by-terry-tea-to-tan"],
    note: "SPF, bədən qoxusu, dodaq baxımı və yay glow-u üçün mini çanta seti."
  }
};

const grid = document.querySelector("#productGrid");
const emptyState = document.querySelector(".empty-state");
const drawer = document.querySelector(".cart-drawer");
const overlay = document.querySelector(".overlay");
const cartItems = document.querySelector(".cart-items");
const cartEmpty = document.querySelector(".cart-empty");
const cartSummary = document.querySelector(".cart-summary");
const toast = document.querySelector(".toast");

function formatPrice(value) {
  return `${value.toFixed(0)} ₼`;
}

function productBySlug(slug) {
  return PRODUCTS.find(product => product.slug === slug);
}

function bundleProducts(bundle) {
  return bundle.slugs.map(productBySlug).filter(Boolean);
}

function bundleTotal(bundle) {
  return bundleProducts(bundle).reduce((sum, product) => sum + product.price, 0);
}

function productMiniHtml(product) {
  return `
    <figure class="mini-product">
      <img src="${product.image}" alt="${product.name}" loading="lazy" />
      <figcaption>
        <b>${product.brand}</b>
        <span>${product.name}</span>
      </figcaption>
    </figure>
  `;
}

function socialSignal(product) {
  if (product.viral) return product.badge?.includes("VİRAL") ? product.badge : "Viral Məhsul";
  return SOCIAL_SIGNALS[product.id % SOCIAL_SIGNALS.length];
}

function socialCount(product) {
  const base = product.reviews ? Math.max(180, Math.min(980, Math.round(product.reviews / 9))) : 240 + product.id * 13;
  return `${base.toLocaleString("az-AZ")} dəfə paylaşıldı`;
}

function renderBundleCard(key, compact = false) {
  const bundle = BUNDLES[key];
  const products = bundleProducts(bundle);
  const total = bundleTotal(bundle);
  const discountedTotal = total * 0.95;
  return `
    <article class="bundle-card ${bundle.vibe === "dark" ? "dark" : ""} vibe-${bundle.vibe}">
      <div class="bundle-3d" aria-hidden="true"><i></i><i></i><i></i></div>
      <span>${bundle.tag}</span>
      <b class="set-discount-badge">SETƏ ƏLAVƏ −5%</b>
      <h3>${bundle.title}</h3>
      <p>${bundle.note}</p>
      <div class="bundle-products ${compact ? "compact" : ""}">
        ${products.map(productMiniHtml).join("")}
      </div>
      <div class="bundle-price"><small>Daxili kredit</small><strong>3 və ya 6 ay</strong><em>İlk ödəniş 2 ay sonra</em><div class="set-price"><del>${formatPrice(total)}</del><b>${formatPrice(discountedTotal)}</b></div></div>
      <div class="bundle-actions">
        <button data-bundle-add="${key}">İndi al</button>
        <button data-bundle-whatsapp="${key}">Kreditlə al</button>
      </div>
    </article>
  `;
}

function renderBundles() {
  const mainGrid = document.querySelector("#bundleGrid");
  const lifestyleGrid = document.querySelector("#lifestyleBundleGrid");
  if (mainGrid) mainGrid.innerHTML = ["glow", "luxe", "barrier"].map(key => renderBundleCard(key)).join("");
  if (lifestyleGrid) lifestyleGrid.innerHTML = ["thinHair", "makeupBag", "dateNight", "miniSpa", "summerBag"].map(key => renderBundleCard(key, true)).join("");
}

function addBundleToCart(key) {
  state.cart = {};
  state.orderDiscount = 0.05;
  bundleProducts(BUNDLES[key]).forEach(product => {
    state.cart[product.id] = (state.cart[product.id] || 0) + 1;
  });
  renderCart();
  openCheckout();
  toast.textContent = "Setə 5% endirim tətbiq edildi";
  toast.classList.add("show");
  clearTimeout(window.toastTimer);
  window.toastTimer = setTimeout(() => {
    toast.classList.remove("show");
    toast.textContent = "Məhsul səbətə əlavə edildi";
  }, 1800);
}

function bundleWhatsappMessage(key) {
  const bundle = BUNDLES[key];
  const products = bundleProducts(bundle);
  const total = bundleTotal(bundle);
  return `Salam, Beauty Shop Platform! "${bundle.title}" setini daxili kreditlə almaq istəyirəm.\n\nTərkib:\n${products.map((product, index) => `${index + 1}. ${product.brand} — ${product.name}`).join("\n")}\n\nÜmumi məbləğ: ${formatPrice(total)}\nMüddət: 3 və ya 6 ay\nİlk ödəniş: 2 ay sonra\n\nZəhmət olmasa kredit şərtləri barədə məlumat verin.`;
}

function renderProducts() {
  const query = state.query.trim().toLocaleLowerCase("az");
  const filtered = PRODUCTS.filter(product => {
    const inCategory = state.category === "Hamısı" || (state.category === "Viral" ? product.viral : product.category === state.category);
    const searchable = `${product.brand} ${product.name} ${product.category}`.toLocaleLowerCase("az");
    return inCategory && searchable.includes(query);
  });
  const visibleProducts = filtered.slice(0, state.visible);

  grid.innerHTML = visibleProducts.map(product => `
    <article class="product-card" data-product="${product.id}">
      <div class="product-image" data-view="${product.id}">
        ${product.badge ? `<span class="product-badge">${product.badge}</span>` : ""}
        <button class="favorite" data-favorite="${product.id}" aria-label="Seçilmişlərə əlavə et">${HEART_ICON}</button>
        <img src="${product.image}" alt="${product.name}" loading="lazy" />
      </div>
      <div class="product-info">
        <p class="product-brand">${product.brand}</p>
        <h3>${product.name}</h3>
        <div class="rating-row"><span>${socialSignal(product)}</span><small>Instagramda ${socialCount(product)}</small></div>
        <div class="price-row">
          <span class="price">${formatPrice(product.price)}</span>
          ${product.oldPrice ? `<span class="old-price">${formatPrice(product.oldPrice)}</span>` : ""}
        </div>
        <div class="product-credit"><b>2 AY</b><span><strong>İndi al, 2 ay sonra ödə</strong><small>3 və 6 aylıq daxili kredit · fərdi hesablanır</small></span></div>
        <div class="product-actions">
          <button class="card-add" data-add="${product.id}">İndi al</button>
          <button class="card-view" data-card-credit="${product.id}">Kreditlə al</button>
        </div>
      </div>
    </article>
  `).join("");
  emptyState.hidden = filtered.length > 0;
  const loadMore = document.querySelector("#loadMore");
  loadMore.hidden = state.visible >= filtered.length;
  loadMore.innerHTML = `Daha çox məhsul göstər <span>↓</span> <small>${Math.min(state.visible, filtered.length)} / ${filtered.length}</small>`;
  mountReveal();
}

function saveCart() {
  localStorage.setItem("beauty-shop-cart", JSON.stringify(state.cart));
}

function cartCount() {
  return Object.values(state.cart).reduce((sum, qty) => sum + qty, 0);
}

function renderCart() {
  const lines = Object.entries(state.cart)
    .filter(([, qty]) => qty > 0)
    .map(([id, qty]) => ({ product: PRODUCTS.find(item => item.id === Number(id)), qty }))
    .filter(line => line.product);

  document.querySelectorAll(".cart-count").forEach(element => {
    element.textContent = cartCount();
  });

  cartItems.innerHTML = lines.map(({ product, qty }) => `
    <div class="cart-line">
      <img src="${product.image}" alt="${product.name}" />
      <div>
        <h4>${product.name}</h4>
        <p>${formatPrice(product.price)}</p>
        <div class="quantity">
          <button data-qty="${product.id}" data-change="-1" aria-label="Azalt">−</button>
          <span>${qty} ədəd</span>
          <button data-qty="${product.id}" data-change="1" aria-label="Artır">+</button>
        </div>
      </div>
      <button class="remove-item" data-remove="${product.id}" aria-label="Sil">×</button>
    </div>
  `).join("");

  const total = lines.reduce((sum, { product, qty }) => sum + product.price * qty, 0);
  document.querySelector(".cart-total").textContent = formatPrice(total);
  cartEmpty.hidden = lines.length > 0;
  cartSummary.hidden = lines.length === 0;
  saveCart();
}

function addToCart(id) {
  state.cart = { [id]: 1 };
  state.orderDiscount = 0;
  renderCart();
  openCheckout();
  toast.classList.add("show");
  clearTimeout(window.toastTimer);
  window.toastTimer = setTimeout(() => toast.classList.remove("show"), 1800);
}

function openCart() {
  drawer.classList.add("open");
  drawer.setAttribute("aria-hidden", "false");
  overlay.hidden = false;
  document.body.style.overflow = "hidden";
}

function closeCart() {
  drawer.classList.remove("open");
  drawer.setAttribute("aria-hidden", "true");
  overlay.hidden = true;
  document.body.style.overflow = "";
}

function whatsappUrl(message) {
  const sellerNumber = String(window.STORE_CONFIG?.whatsappNumber || "994702250125").replace(/\D/g, "");
  return `https://wa.me/${sellerNumber}?text=${encodeURIComponent(message)}`;
}

const whatsappConfirm = document.querySelector(".whatsapp-confirm");
let pendingWhatsappUrl = "";

function requestWhatsApp(url) {
  pendingWhatsappUrl = url;
  whatsappConfirm.classList.add("open");
  whatsappConfirm.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeWhatsAppConfirm() {
  whatsappConfirm.classList.remove("open");
  whatsappConfirm.setAttribute("aria-hidden", "true");
  pendingWhatsappUrl = "";
  document.body.style.overflow = "";
}

document.querySelectorAll('a[href*="wa.me"], .whatsapp-link').forEach(link => {
  link.addEventListener("click", event => {
    event.preventDefault();
    requestWhatsApp(link.href);
  });
});
document.querySelector(".close-whatsapp-confirm").addEventListener("click", closeWhatsAppConfirm);
document.querySelector(".cancel-whatsapp").addEventListener("click", closeWhatsAppConfirm);
document.querySelector(".confirm-whatsapp").addEventListener("click", () => {
  if (!pendingWhatsappUrl) return closeWhatsAppConfirm();
  const url = pendingWhatsappUrl;
  closeWhatsAppConfirm();
  window.open(url, "_blank", "noopener,noreferrer");
});
whatsappConfirm.addEventListener("click", event => { if (event.target === whatsappConfirm) closeWhatsAppConfirm(); });

document.querySelectorAll(".chip").forEach(chip => {
  chip.addEventListener("click", () => {
    state.category = chip.dataset.category;
    state.visible = 12;
    document.querySelectorAll(".chip").forEach(item => item.classList.toggle("active", item === chip));
    renderProducts();
  });
});

document.querySelector(".view-all").addEventListener("click", () => {
  state.category = "Hamısı";
  state.visible = PRODUCTS.length;
  document.querySelectorAll(".chip").forEach(item => item.classList.toggle("active", item.dataset.category === "Hamısı"));
  renderProducts();
});

document.querySelector("#searchInput").addEventListener("input", event => {
  state.query = event.target.value;
  state.visible = 12;
  renderProducts();
});

document.querySelector("#loadMore").addEventListener("click", () => {
  state.visible += 12;
  renderProducts();
});

grid.addEventListener("click", event => {
  const addButton = event.target.closest("[data-add]");
  const favoriteButton = event.target.closest("[data-favorite]");
  const viewButton = event.target.closest("[data-view]");
  const creditButton = event.target.closest("[data-card-credit]");
  if (addButton) addToCart(addButton.dataset.add);
  if (creditButton) {
    creditProduct = PRODUCTS.find(item => item.id === Number(creditButton.dataset.cardCredit)) || null;
    openCredit();
  }
  if (viewButton && !addButton && !favoriteButton && !creditButton) openProduct(Number(viewButton.dataset.view));
  if (favoriteButton) {
    favoriteButton.classList.toggle("active");
    favoriteButton.textContent = favoriteButton.classList.contains("active") ? "♥" : "♡";
  }
});

cartItems.addEventListener("click", event => {
  const quantityButton = event.target.closest("[data-qty]");
  const removeButton = event.target.closest("[data-remove]");
  if (quantityButton) {
    const id = quantityButton.dataset.qty;
    state.cart[id] = Math.max(0, (state.cart[id] || 0) + Number(quantityButton.dataset.change));
    if (!state.cart[id]) delete state.cart[id];
    renderCart();
  }
  if (removeButton) {
    delete state.cart[removeButton.dataset.remove];
    renderCart();
  }
});

document.querySelectorAll(".cart-button, .mobile-cart-trigger").forEach(button => button.addEventListener("click", openCart));
document.querySelector(".close-cart").addEventListener("click", closeCart);
overlay.addEventListener("click", closeCart);
const checkoutModal = document.querySelector(".checkout-modal");
const orderForm = document.querySelector(".order-form");

function cartLines() {
  return Object.entries(state.cart).filter(([, qty]) => qty > 0).map(([id, qty]) => {
    const product = PRODUCTS.find(item => item.id === Number(id));
    return product ? { id: product.id, name: `${product.brand} — ${product.name}`, price: product.price, qty } : null;
  }).filter(Boolean);
}

function openCheckout() {
  if (!cartLines().length) return;
  closeCart();
  const status = orderForm.querySelector(".order-status");
  if (status.classList.contains("success")) {
    orderForm.reset();
    orderForm.classList.remove("order-complete");
    status.classList.remove("success", "error");
    status.textContent = "";
    orderForm.querySelector(".place-order").hidden = false;
    orderForm.querySelector(".checkout-total").hidden = false;
  }
  updateCheckoutTotal();
  checkoutModal.classList.add("open");
  checkoutModal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function checkoutAmounts() {
  const rawSubtotal = cartLines().reduce((sum, item) => sum + item.price * item.qty, 0);
  const discount = rawSubtotal * state.orderDiscount;
  const subtotal = rawSubtotal - discount;
  const urgent = orderForm.elements.delivery?.value === "urgent";
  return { rawSubtotal, discount, subtotal, deliveryFee: urgent ? 10 : 0, total: subtotal + (urgent ? 10 : 0) };
}

function updateCheckoutTotal() {
  const amounts = checkoutAmounts();
  document.querySelector(".checkout-total span").textContent = amounts.discount
    ? `Yekun məbləğ · Set endirimi −${formatPrice(amounts.discount)}`
    : "Yekun məbləğ";
  document.querySelector(".checkout-total-value").textContent = formatPrice(amounts.total);
}

orderForm.querySelectorAll('[name="delivery"]').forEach(input => input.addEventListener("change", updateCheckoutTotal));

function closeCheckout() {
  checkoutModal.classList.remove("open");
  checkoutModal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

document.querySelector(".checkout-button").addEventListener("click", openCheckout);
document.querySelector(".close-checkout").addEventListener("click", closeCheckout);
checkoutModal.addEventListener("click", event => { if (event.target === checkoutModal) closeCheckout(); });

orderForm.addEventListener("submit", async event => {
  event.preventDefault();
  const button = orderForm.querySelector(".place-order");
  const status = orderForm.querySelector(".order-status");
  const data = new FormData(orderForm);
  const payload = {
    customer: { name: data.get("name").trim(), phone: data.get("phone").trim(), address: data.get("address").trim(), note: data.get("note").trim() },
    payment: data.get("payment"),
    delivery: data.get("delivery"),
    discountRate: state.orderDiscount,
    items: cartLines()
  };
  const amounts = checkoutAmounts();
  const saveLocalOrder = () => {
    const orderId = `BB-${Date.now().toString(36).toUpperCase()}`;
    const orders = JSON.parse(localStorage.getItem("beauty-shop-orders") || "[]");
    orders.push({ ...payload, ...amounts, orderId, createdAt: new Date().toISOString(), status: "new" });
    localStorage.setItem("beauty-shop-orders", JSON.stringify(orders));
    return orderId;
  };
  const showSuccess = orderId => {
    status.classList.remove("error");
    status.classList.add("success");
    status.textContent = payload.delivery === "urgent"
      ? `Sifarişiniz qeydə alındı — ${orderId}. Təcili sifarişiniz prioritet hazırlanır, kuryer qısa zamanda sizinlə əlaqə saxlayacaq.`
      : `Sifarişiniz qeydə alındı — ${orderId}. Gün ərzində kuryer sizinlə əlaqə saxlayacaq.`;
    orderForm.classList.add("order-complete");
    state.cart = {};
    renderCart();
    button.hidden = true;
    orderForm.querySelector(".checkout-total").hidden = true;
  };
  if (window.location.protocol === "file:") {
    if (payload.payment === "card") {
      status.classList.add("error");
      status.textContent = "Onlayn kart ödənişi üçün saytın ödəniş sistemi aktiv olmalıdır. Hələlik çatdırılma zamanı ödənişi seçin.";
      button.disabled = false;
      return;
    }
    showSuccess(saveLocalOrder());
    return;
  }
  button.disabled = true;
  status.classList.remove("error");
  status.textContent = "Sifarişiniz göndərilir…";
  try {
    const response = await fetch("/api/orders", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
    const result = await response.json();
    if (!response.ok) throw new Error(result.message || "Sifariş göndərilmədi.");
    showSuccess(result.orderId);
    if (result.paymentUrl) window.location.href = result.paymentUrl;
  } catch (error) {
    if (payload.payment === "card") {
      status.classList.add("error");
      status.textContent = error.message || "Kart ödənişi hazırda aktiv deyil. Çatdırılma zamanı ödənişi seçin.";
    } else {
      showSuccess(saveLocalOrder());
    }
  } finally {
    button.disabled = false;
  }
});

document.querySelector(".whatsapp-link").href = whatsappUrl("Salam, Beauty Shop Platform! Məhsul seçimi üçün məsləhət almaq istəyirəm.");

document.addEventListener("click", event => {
  const addBundle = event.target.closest("[data-bundle-add]");
  const whatsappBundle = event.target.closest("[data-bundle-whatsapp]");
  if (addBundle) addBundleToCart(addBundle.dataset.bundleAdd);
  if (whatsappBundle) requestWhatsApp(whatsappUrl(bundleWhatsappMessage(whatsappBundle.dataset.bundleWhatsapp)));
});

const quiz = document.querySelector(".skin-quiz");
const quizResult = document.querySelector(".quiz-result");
const routineMap = {
  "Parlaq və canlı görünüş": {
    title: "Glow rutin",
    slugs: ["rhode-glazing-milk", "glow-recipe-dew-drops", "beauty-of-joseon-relief-sun", "laneige-lip-mask"],
    tip: "Səhər SPF, axşam nəmləndirici/glow serum ilə başla."
  },
  "Sızanaq və qızartı": {
    title: "Sakitləşdirici rutin",
    slugs: ["cerave-hydrating-cleanser", "anua-heartleaf-toner", "byoma-face-mist", "lrp-cicaplast"],
    tip: "Dərini yormadan bariyeri qoruyan məhsullar seç."
  },
  "Ləkə və ton bərabərliyi": {
    title: "Ton bərabərləşdirici rutin",
    slugs: ["ordinary-niacinamide", "beauty-of-joseon-relief-sun", "drunk-elephant-bronzi", "cosrx-snail-essence"],
    tip: "SPF bu rutinin əsas hissəsidir — ləkə rutinində gündəlik istifadə vacibdir."
  },
  "Quruluq və bariyer bərpası": {
    title: "Bariyer bərpa rutini",
    slugs: ["rhode-glazing-milk", "lrp-cicaplast", "cosrx-snail-essence", "laneige-lip-mask"],
    tip: "Aktivləri azaldıb nəmləndirmə və bariyer dəstəyinə fokuslan."
  }
};

if (quiz) {
  const stepElements = [...quiz.querySelectorAll(".quiz-step")];
  const progressElements = [...quiz.querySelectorAll(".quiz-progress span")];
  const prevButton = quiz.querySelector(".quiz-prev");
  const nextButton = quiz.querySelector(".quiz-next");

  function updateQuizStep() {
    stepElements.forEach(step => step.classList.toggle("active", Number(step.dataset.step) === quizState.step));
    progressElements.forEach((step, index) => step.classList.toggle("active", index < quizState.step));
    quiz.classList.toggle("final-step", quizState.step === 3);
    prevButton.disabled = quizState.step === 1;
  }

  quiz.querySelectorAll(".quiz-option").forEach(option => {
    option.addEventListener("click", () => {
      quizState[option.dataset.field] = option.dataset.value;
      option.closest(".visual-options").querySelectorAll(".quiz-option").forEach(item => item.classList.toggle("active", item === option));
    });
  });

  prevButton.addEventListener("click", () => {
    quizState.step = Math.max(1, quizState.step - 1);
    updateQuizStep();
  });

  nextButton.addEventListener("click", () => {
    quizState.step = Math.min(3, quizState.step + 1);
    updateQuizStep();
  });

  quiz.addEventListener("submit", event => {
    event.preventDefault();
    const skinType = quizState.skinType;
    const goal = quizState.skinGoal;
    const budget = quizState.skinBudget;
    const routine = routineMap[goal] || routineMap["Parlaq və canlı görünüş"];
    const products = routine.slugs.map(productBySlug).filter(Boolean);
    const total = products.reduce((sum, product) => sum + product.price, 0);
    quizResult.hidden = false;
    quizResult.innerHTML = `
      <span>Şəxsi rutin təklifi</span>
      <h3>Sizin üçün Seçilən Set: ${routine.title}</h3>
      <p><b>Dəri tipi:</b> ${skinType} · <b>Büdcə:</b> ${budget}</p>
      <div class="routine-products">${products.map(productMiniHtml).join("")}</div>
      <div class="routine-paybox"><small>Daxili kredit</small><strong>3 və ya 6 ay</strong><em>İlk ödəniş 2 ay sonra · fərdi hesablanır</em></div>
      <p>${routine.tip}</p>
      <div class="quiz-actions">
        <button class="quiz-add" type="button">Rutini indi al</button>
        <button class="quiz-whatsapp" type="button">Kreditlə al</button>
      </div>
    `;
    quizResult.querySelector(".quiz-add").addEventListener("click", () => {
      state.cart = {};
      state.orderDiscount = 0;
      products.forEach(product => {
        state.cart[product.id] = (state.cart[product.id] || 0) + 1;
      });
      renderCart();
      openCheckout();
    });
    quizResult.querySelector(".quiz-whatsapp").addEventListener("click", () => {
      const message = `Salam, Beauty Shop Platform! Dəri testindən sonra təklif edilən "${routine.title}" rutinini daxili kreditlə almaq istəyirəm.\n\nDəri tipim: ${skinType}\nMəqsədim: ${goal}\nBüdcəm: ${budget}\nTövsiyə olunan məhsullar:\n${products.map((product, index) => `${index + 1}. ${product.brand} — ${product.name}`).join("\n")}\n\nÜmumi məbləğ: ${formatPrice(total)}\nMüddət: 3 və ya 6 ay\nİlk ödəniş: 2 ay sonra\n\nZəhmət olmasa kredit şərtləri barədə məlumat verin.`;
      requestWhatsApp(whatsappUrl(message));
    });
    quizResult.scrollIntoView({ behavior: "smooth", block: "center" });
  });

  updateQuizStep();
}

const storyTargets = {
  glow: { bundle: "glow" },
  lip: { category: "Dodaq", query: "glow" },
  barrier: { bundle: "barrier" },
  date: { bundle: "dateNight" },
  hair: { bundle: "thinHair" }
};

document.querySelectorAll("[data-story-target]").forEach(button => {
  button.addEventListener("click", () => {
    const target = storyTargets[button.dataset.storyTarget];
    if (!target) return;
    if (target.bundle) {
      document.querySelector("#sets").scrollIntoView({ behavior: "smooth" });
      setTimeout(() => {
        document.querySelector(`[data-bundle-add="${target.bundle}"]`)?.closest(".bundle-card")?.classList.add("story-focus");
      }, 500);
      return;
    }
    state.category = target.category || "Hamısı";
    state.query = target.query || "";
    state.visible = 12;
    document.querySelector("#searchInput").value = state.query;
    document.querySelectorAll(".chip").forEach(item => item.classList.toggle("active", item.dataset.category === state.category));
    renderProducts();
    document.querySelector("#shop").scrollIntoView({ behavior: "smooth" });
  });
});

const builderProducts = document.querySelector("#builderProducts");
const builderSlots = document.querySelector("#builderSlots");
const builderTotal = document.querySelector("#builderTotal");
const builderSaving = document.querySelector("#builderSaving");
const builderAdd = document.querySelector("#builderAdd");
const BUILDER_SLUGS = [
  "rhode-glazing-milk",
  "glow-recipe-dew-drops",
  "dior-lip-glow-oil",
  "rare-beauty-soft-pinch",
  "beauty-of-joseon-relief-sun",
  "laneige-lip-mask",
  "kayali-vanilla-28",
  "gisou-hair-oil",
  "lrp-cicaplast"
];

function renderBuilder() {
  if (!builderProducts || !builderSlots) return;
  const products = BUILDER_SLUGS.map(productBySlug).filter(Boolean);
  builderProducts.innerHTML = products.map(product => `
    <button type="button" class="builder-product ${state.builder.includes(product.id) ? "selected" : ""}" data-builder="${product.id}">
      <img src="${product.image}" alt="${product.name}">
      <b>${product.brand}</b>
      <span>${product.name}</span>
      <small>${formatPrice(product.price)}</small>
    </button>
  `).join("");

  const selectedProducts = state.builder.map(id => PRODUCTS.find(product => product.id === id)).filter(Boolean);
  builderSlots.innerHTML = [0, 1, 2].map(index => {
    const product = selectedProducts[index];
    return product
      ? `<div class="builder-slot"><img src="${product.image}" alt=""><b>${product.brand}</b></div>`
      : `<div class="builder-slot"><span>${index + 1}. məhsul seç</span></div>`;
  }).join("");

  const total = selectedProducts.reduce((sum, product) => sum + product.price, 0);
  const discounted = selectedProducts.length >= 3 ? total * 0.85 : total;
  builderTotal.textContent = formatPrice(discounted);
  builderSaving.textContent = selectedProducts.length >= 3
    ? `${formatPrice(total - discounted)} qənaət + kosmetika çantası hədiyyə`
    : `${3 - selectedProducts.length} məhsul daha seç, 15% endirim açılsın`;
  builderAdd.disabled = selectedProducts.length < 3;
}

if (builderProducts) {
  builderProducts.addEventListener("click", event => {
    const button = event.target.closest("[data-builder]");
    if (!button) return;
    const id = Number(button.dataset.builder);
    if (state.builder.includes(id)) {
      state.builder = state.builder.filter(item => item !== id);
    } else if (state.builder.length < 3) {
      state.builder.push(id);
    }
    renderBuilder();
  });
}

if (builderAdd) {
  builderAdd.addEventListener("click", () => {
    state.cart = {};
    state.orderDiscount = 0;
    state.builder.forEach(id => {
      state.cart[id] = (state.cart[id] || 0) + 1;
    });
    renderCart();
    toast.textContent = "Öz setin 15% endirimlə səbətə əlavə edildi";
    toast.classList.add("show");
    clearTimeout(window.toastTimer);
    window.toastTimer = setTimeout(() => {
      toast.classList.remove("show");
      toast.textContent = "Məhsul səbətə əlavə edildi";
    }, 2200);
    openCheckout();
  });
}

const productModal = document.querySelector(".product-modal");
let activeProduct = null;
const benefitMap = {
  "Dəriyə qulluq": ["Gündəlik rutində rahat istifadə", "Dərinin daha baxımlı görünüşünə dəstək", "Orijinal məhsul zəmanəti"],
  "Makiyaj": ["Rahat tətbiq və müasir finish", "Gündəlik və xüsusi gün makiyajına uyğun", "Trend görünüşü daha asan yarat"],
  "Dodaq": ["Rahat və baxımlı hiss", "Çantada daşımaq üçün ideal", "Tək istifadə və ya makiyaj üzərinə uyğun"],
  "Ətir": ["Günün imza qoxusunu tamamla", "Hədiyyə üçün premium seçim", "Orijinal məhsul zəmanəti"],
  "Saç baxımı": ["Evdə salon rutini yarat", "Saçın baxımlı görünüşünə dəstək", "İstifadəsi rahat formula"]
};

function openProduct(id) {
  const product = PRODUCTS.find(item => item.id === id);
  if (!product) return;
  activeProduct = product;
  productModal.querySelector("img").src = product.image;
  productModal.querySelector("img").alt = product.name;
  productModal.querySelector(".modal-product-brand").textContent = product.brand;
  productModal.querySelector(".modal-product-name").textContent = product.name;
  productModal.querySelector(".modal-rating").innerHTML = `<b>${socialSignal(product)}</b><span>Instagramda ${socialCount(product)}</span>`;
  productModal.querySelector(".modal-description").textContent =
    `${product.brand} seçimini ${product.category.toLocaleLowerCase("az")} rutinində aydın nəticə istəyəndə rahat əlavə edə bilərsən.`;
  productModal.querySelector(".modal-benefits").innerHTML = (benefitMap[product.category] || benefitMap.Makiyaj)
    .map(benefit => `<li><span aria-hidden="true">•</span>${benefit}</li>`).join("");
  productModal.querySelector(".modal-price").textContent = formatPrice(product.price);
  productModal.querySelector(".modal-installment").innerHTML = `<b>2 AY</b> İlk ödəniş 2 ay sonra · 3 və ya 6 aylıq daxili kredit`;
  productModal.classList.add("open");
  productModal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeProduct() {
  productModal.classList.remove("open");
  productModal.setAttribute("aria-hidden", "true");
  activeProduct = null;
  document.body.style.overflow = "";
}

document.querySelector(".close-product").addEventListener("click", closeProduct);
productModal.addEventListener("click", event => {
  if (event.target === productModal) closeProduct();
});
document.querySelector(".modal-add").addEventListener("click", () => {
  if (!activeProduct) return;
  const productId = activeProduct.id;
  closeProduct();
  addToCart(productId);
});

const creditModal = document.querySelector(".credit-modal");
let creditProduct = null;
function openCredit() {
  creditModal.classList.add("open");
  creditModal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeCredit() {
  creditModal.classList.remove("open");
  creditModal.setAttribute("aria-hidden", "true");
  if (!drawer.classList.contains("open")) document.body.style.overflow = "";
}

document.querySelectorAll(".credit-open").forEach(button => button.addEventListener("click", () => {
  creditProduct = null;
  closeCart();
  openCredit();
}));
document.querySelector(".modal-credit").addEventListener("click", () => {
  creditProduct = activeProduct;
  productModal.classList.remove("open");
  productModal.setAttribute("aria-hidden", "true");
  activeProduct = null;
  openCredit();
});
document.querySelector(".close-credit").addEventListener("click", closeCredit);
creditModal.addEventListener("click", event => {
  if (event.target === creditModal) closeCredit();
});
document.querySelector(".callback-form").addEventListener("submit", event => {
  event.preventDefault();
  const form = event.currentTarget;
  const name = form.elements.name.value.trim();
  const phone = form.elements.phone.value.trim();
  const productLine = creditProduct ? `${creditProduct.brand} — ${creditProduct.name} (${formatPrice(creditProduct.price)})` : "Səbətdəki məhsullar";
  const message = `Salam, Beauty Shop Platform! Ferrum Kapital daxili krediti ilə alış etmək istəyirəm.\n\nAd: ${name}\nTelefon: ${phone}\nMəhsul: ${productLine}\nMüddət: 3 və ya 6 ay\nİlk ödəniş: 2 ay sonra\n\nZəhmət olmasa kredit şərtləri və növbəti addımlar barədə məlumat verin.`;
  requestWhatsApp(whatsappUrl(message));
  form.querySelector(".callback-status").textContent = "Müraciət hazırlandı. WhatsApp pəncərəsində göndərərək tamamlayın.";
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    closeCart();
    closeCredit();
    closeProduct();
    closeCheckout();
    closeWhatsAppConfirm();
  }
});

document.querySelector(".search-toggle").addEventListener("click", () => {
  document.querySelector("#shop").scrollIntoView({ behavior: "smooth" });
  setTimeout(() => document.querySelector("#searchInput").focus(), 500);
});

document.querySelectorAll(".mobile-nav a").forEach(link => {
  link.addEventListener("click", () => {
    document.querySelectorAll(".mobile-nav a").forEach(item => item.classList.remove("active"));
    link.classList.add("active");
  });
});

const revealObserver = "IntersectionObserver" in window
  ? new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      });
    }, { threshold: 0.14, rootMargin: "0px 0px -40px 0px" })
  : null;

function mountReveal() {
  const targets = document.querySelectorAll([
    ".campaign-push",
    ".social-proof",
    ".credit-showcase",
    ".bundle-card",
    ".quiz-section",
    ".bundle-builder",
    ".visual-set-section",
    ".product-card",
    ".consultation",
    ".steps article",
    ".location"
  ].join(","));
  targets.forEach(target => {
    if (target.classList.contains("is-visible")) return;
    target.classList.add("reveal");
    if (revealObserver) {
      revealObserver.observe(target);
    } else {
      target.classList.add("is-visible");
    }
  });
}

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => navigator.serviceWorker.register("/sw.js").catch(() => {}));
}

renderBundles();
renderProducts();
renderBuilder();
renderCart();
mountReveal();
