/* ===== Karoron ki Dukaan — app.js (English Luxury E-Commerce Edition) ===== */
const IMG = p => 'assets/' + p;

const CATS = {
  essentials: 'Consecrated Essentials',
  fragrances: 'Sacred Fragrances',
  ritual: 'Ritual Water & Tilak',
  books: 'Sacred Books',
};

const DEFAULT_PRODUCTS = [
  // ===== CONSECRATED ESSENTIALS =====
  {
    id: 'wallet',
    name: 'Karodon Ka Wallet',
    cat: 'essentials',
    badge: 'SIGNATURE BESTSELLER',
    badgeTone: 'gold',
    price: 4000,
    mrp: null,
    rating: 5.0,
    reviews: 380,
    img: IMG('wallet.jpg'),
    tagline: 'Divine Blessing & Sacred Geometry Leather Abundance Anchor',
    desc: 'The flagship piece of Karoron ki Dukaan, Karodon Ka Wallet is crafted in alignment with sacred geometry and intentional prosperity principles. Made from rich forest-green leather with gold-tone hardware, it includes dedicated compartments arranged for mindful wealth retention and daily gratitude.',
    feats: [
      'Rich forest-green genuine leather with brushed-gold accents',
      'Sacred geometry compartment layout for disciplined wealth habits',
      'Includes matching consecrated abundance sleeve & token slot',
      'Flagship signature piece of Karoron ki Dukaan',
    ],
  },
  {
    id: 'dollar',
    name: 'Karodon Ka Dollar',
    cat: 'essentials',
    badge: 'SACRED ANCHOR',
    badgeTone: 'teal',
    price: 888,
    mrp: null,
    rating: 5.0,
    reviews: 460,
    img: IMG('dollar.jpg'),
    tagline: 'Golden Abundance Energy Anchor & Goal Manifestation Token',
    desc: 'Carry a tangible reminder of clarity and financial intention with the authentically energized Karodon Ka Dollar. Crafted with fine gold-foil detailing and housed in an emerald keepsake sleeve for your wallet, safe, or workspace.',
    feats: [
      'Precision gold-foil embossed prosperity token',
      'Presented in a signature emerald keepsake folder',
      'Ideal abundance anchor for wallet, home vault, or cash counter',
    ],
  },
  {
    id: 'hamper',
    name: 'Karodon Ka Hamper',
    cat: 'essentials',
    badge: 'ROYAL VAULT',
    badgeTone: 'gold',
    price: 15000,
    mrp: null,
    rating: 5.0,
    reviews: 197,
    img: IMG('hamper.jpeg'),
    tagline: 'The Complete Consecrated Prosperity Vault & Gift Ensemble',
    desc: 'The complete curated ensemble bringing together the flagship Karodon Ka Wallet, a bifold companion wallet, consecrated Karodon Ka Dollar tokens, and sacred fragrance accents in a luxury keepsake box.',
    feats: [
      'Signature Karodon Ka Wallet & companion pocket bifold',
      'Multiple consecrated Karodon Ka Dollar prosperity tokens',
      'Curated sacred fragrance & ritual accents',
      'Packaged in a presentation-ready luxury gift box',
    ],
  },
  {
    id: 'cup',
    name: 'Karodon Ka Cup',
    cat: 'essentials',
    badge: 'MORNING RITUAL',
    badgeTone: 'teal',
    price: 1300,
    mrp: null,
    rating: 5.0,
    reviews: 150,
    img: IMG('cup.jpg'),
    tagline: 'Sacred Morning Ritual Mug for Wealth Consciousness',
    desc: 'Begin every morning with calm, high-frequency intention. Each sip from Karodon Ka Cup reinforces grounded affirmations of abundance, gratitude, and clarity. Crafted from durable, glossy high-grade ceramic.',
    feats: [
      'High-frequency morning affirmation design',
      'Reinforces gratitude and mindful wealth habits daily',
      'Dishwasher and microwave safe high-grade ceramic',
    ],
  },
  {
    id: 'passport',
    name: 'Karodon Ki Yatra Passport Cover',
    cat: 'essentials',
    badge: 'GLOBAL TRAVELER',
    badgeTone: 'teal',
    price: 1300,
    mrp: null,
    rating: 5.0,
    reviews: 110,
    img: IMG('passport.jpg'),
    tagline: 'Prosperity Travel Armor for Global Horizons & Smooth Journeys',
    desc: 'Protect your most important travel document with the Karodon Ki Yatra Passport Cover. Thoughtfully designed with golden stitching and global motifs to serve as a calm, confident companion across every border.',
    feats: [
      'Durable textured black leatherette with contrast gold stitching',
      'Embossed global map artwork & snug passport pocket',
      'Designed as an intentional travel companion for business & leisure',
    ],
  },

  // ===== SACRED FRAGRANCES =====
  {
    id: 'shivshakti-dhoopbatti-tulsi',
    name: 'ShivShakti Dhoopbatti – Tulsi',
    cat: 'fragrances',
    badge: 'NEW ARRIVAL',
    badgeTone: 'teal',
    price: 300,
    mrp: null,
    rating: 5.0,
    reviews: 0,
    img: IMG('shivshakti-dhoopbatti-tulsi.jpg'),
    tagline: 'Sacred Tulsi Fragrance for Daily Pooja & Positive Vibes',
    desc: 'Bring divine fragrance and positive vibes to your home with ShivShakti Dhoopbatti – Tulsi. Let the sacred aroma of Tulsi create a peaceful, positive, and devotional atmosphere in your home and spiritual space every day.',
    feats: [
      'Premium Tulsi fragrance crafted for daily pooja',
      'Creates a peaceful, positive, and devotional atmosphere at home',
      'Adds a serene, divine touch to your spiritual space',
    ],
  },
  {
    id: 'khushboo',
    name: 'Karodon Ki Khushboo',
    cat: 'fragrances',
    badge: 'LIMITED RESERVE',
    badgeTone: 'gold',
    price: 6000,
    mrp: 9999,
    rating: 5.0,
    reviews: 245,
    img: IMG('khushboo.jpg'),
    tagline: 'Vedic High-Frequency Aura & Prosperity Spatial Mist',
    desc: 'Karodon Ki Khushboo is a rare divine fragrance formulated with 100% pure natural extracts. Long-lasting high-vibration aroma designed for spiritual aura cleansing and shifting personal and living spaces toward luxury, peace, and abundance.',
    feats: [
      '100% pure natural botanical extracts',
      'Long-lasting high-vibration aroma for aura & space cleansing',
      'Shifts home and workspace atmosphere toward calm abundance',
    ],
  },
  {
    id: 'perfume',
    name: 'Karodon Ka Itr (Attar)',
    cat: 'fragrances',
    badge: 'ROYAL CONSECRATION',
    badgeTone: 'gold',
    price: 8000,
    mrp: 11001,
    rating: 5.0,
    reviews: 192,
    img: IMG('perfume.jpeg'),
    tagline: 'Pure Royal Concentrated Spirit-Free Botanical Attar',
    desc: 'A traditional royal alcohol-free pure ittar crafted via traditional distillation with pure botanicals and energizing compounds to keep your personal aura vibrant throughout the day.',
    feats: [
      '100% alcohol-free traditional royal botanical distillation',
      'Enriched with pure botanicals and energizing resin compounds',
      'Long-lasting vibrant aura from morning ritual through evening',
    ],
  },
  {
    id: 'dhoopbatti',
    name: 'Consecrated Dhoopbatti',
    cat: 'fragrances',
    badge: 'DEEP CLEANSING',
    badgeTone: 'teal',
    price: 2350,
    mrp: 5500,
    rating: 4.9,
    reviews: 172,
    img: IMG('dhoop.jpg'),
    tagline: 'Organic Temple-Grade Energy Purifying Dhoop Sticks (40-Day Set)',
    desc: 'Devotional dhoopbatti for creating a clean, fragrant, and intentional atmosphere at home during morning or evening prayer and the 40-Day Mahalakshmi Preparation Journey.',
    feats: [
      '40-day preparation set of organic temple-grade dhoop sticks',
      'Creates a clean, fragrant, devotional home atmosphere',
      'Ideal for morning and evening prayer rituals with ventilation',
    ],
  },
  {
    id: 'sugandh',
    name: 'Lakshmi Sugandh Set',
    cat: 'fragrances',
    badge: 'PUJA ESSENTIAL',
    badgeTone: 'teal',
    price: 1261,
    mrp: 1549,
    rating: 5.0,
    reviews: 196,
    img: IMG('sugandh.jpg'),
    tagline: 'Complete Divine Aromatherapy Kit for Daily Sadhana',
    desc: 'Divine fragrance set inspired by Maa Lakshmi for daily spiritual rituals, puja, meditation, and consistent daily practice.',
    feats: [
      'Divine fragrance set for home, puja, and meditation',
      'Designed as a daily companion for consistent Sadhana',
      'Packed with care for Pan-India dispatch',
    ],
  },

  // ===== RITUAL WATER & TILAK =====
  {
    id: 'pani',
    name: 'Karodon Ka Pani',
    cat: 'ritual',
    badge: 'DAILY CLEANSING',
    badgeTone: 'teal',
    price: 200,
    mrp: 300,
    rating: 5.0,
    reviews: 420,
    img: IMG('pani.jpg'),
    tagline: 'Consecrated Sacred Water Energizer for Home & Workspace',
    desc: 'Sacred revitalizing water blessed with authentic Vedic mantras in a convenient dispenser—lightly sprinkled in homes, offices, or commercial premises for space and aura cleansing.',
    feats: [
      'Blessed with authentic Vedic mantras',
      'Convenient dispenser for home, office, and commercial spaces',
      'Daily space and aura cleansing ritual',
    ],
  },
  {
    id: 'tilak',
    name: 'Safalta Ka Tilak',
    cat: 'ritual',
    badge: 'VICTORY RITUAL',
    badgeTone: 'teal',
    price: 200,
    mrp: 300,
    rating: 5.0,
    reviews: 318,
    img: IMG('tilak.jpg'),
    tagline: 'Consecrated Sandalwood & Saffron Victory Paste',
    desc: 'Pure herbal formulation with divine scents applied at the Ajna Chakra (forehead) before important meetings, exams, or business ventures to enhance poise, confidence, and triumph.',
    feats: [
      'Pure herbal sandalwood & saffron formulation',
      'Applied at the Ajna Chakra before meetings, exams & ventures',
      'Anchors calm confidence and focus',
    ],
  },

  // ===== SACRED BOOKS (PHYSICAL EDITIONS ONLY — NO E-BOOKS) =====
  {
    id: 'book-karodon',
    name: 'Karodon Ki Baatein',
    cat: 'books',
    badge: 'NATIONAL BESTSELLER',
    badgeTone: 'gold',
    price: 1010,
    mrp: null,
    rating: 5.0,
    reviews: 540,
    img: IMG('book-karodon.jpg'),
    tagline: '180-Page Hardcover Wealth Mindset & Money Philosophy Book',
    desc: 'A 180-page gold-foil hardcover wealth-mindset and personal finance book by Anjanaa Reetoria detailing her inspiring journey from a ₹26 bank balance in Mumbai to building lasting abundance. Printed physical book shipped to your home.',
    feats: [
      '180-page gold-foil hardcover printed physical book',
      'By Anjanaa Reetoria (Hindi & English insights)',
      'Actionable mindset lessons shipped directly to your doorstep',
    ],
  },
  {
    id: 'book-lakshmi',
    name: 'Main Lakshmi Hoon',
    cat: 'books',
    badge: 'COLLECTOR EDITION',
    badgeTone: 'gold',
    price: 1250,
    mrp: 1400,
    rating: 5.0,
    reviews: 286,
    img: IMG('book-lakshmi.jpg'),
    tagline: '320-Page Print Book on Maa Lakshmi’s Philosophy & Devotion',
    desc: 'A 320-page physical print book by Anjanaa Reetoria written for readers seeking to understand Maa Lakshmi and her spiritual philosophy—clarity, grace, cleanliness, and self-worth in daily life.',
    feats: [
      '320-page physical print edition (Hindi) by Anjanaa Reetoria',
      'Deep reflection on devotion, dignity, and prosperity',
      'Available for Pan-India courier dispatch',
    ],
  },
];

const PRODUCTS_KEY = 'kkd_products_v1';
const CATALOG_SYNC_KEY = 'kkd_catalog_sync_20261219_2';

function loadProducts() {
  try {
    const raw = localStorage.getItem(PRODUCTS_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length) {
        if (!localStorage.getItem(CATALOG_SYNC_KEY)) {
          const updatedIds = new Set(['shivshakti-dhoopbatti-tulsi']);
          const defaultMap = new Map(DEFAULT_PRODUCTS.map(item => [item.id, item]));
          const existingIds = new Set(parsed.map(item => item.id));
          let changed = false;
          const synced = parsed.map(item => {
            if (updatedIds.has(item.id) && defaultMap.has(item.id)) {
              changed = true;
              const fresh = defaultMap.get(item.id);
              return { ...fresh, feats: Array.isArray(fresh.feats) ? [...fresh.feats] : [] };
            }
            return item;
          });
          const additions = DEFAULT_PRODUCTS
            .filter(item => !existingIds.has(item.id))
            .map(p => ({ ...p, feats: Array.isArray(p.feats) ? [...p.feats] : [] }));
          if (additions.length) changed = true;
          const merged = additions.length ? [...synced, ...additions] : synced;
          localStorage.setItem(CATALOG_SYNC_KEY, '1');
          if (changed) localStorage.setItem(PRODUCTS_KEY, JSON.stringify(merged));
          return merged;
        }
        return parsed;
      }
    }
  } catch {}
  localStorage.setItem(CATALOG_SYNC_KEY, '1');
  return DEFAULT_PRODUCTS.map(p => ({ ...p, feats: Array.isArray(p.feats) ? [...p.feats] : [] }));
}

function saveProducts() {
  localStorage.setItem(PRODUCTS_KEY, JSON.stringify(PRODUCTS));
}

let PRODUCTS = loadProducts();

function esc(s) {
  return String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/* ---------- Storage & Helpers ---------- */
const store = {
  get cart() {
    try { return JSON.parse(localStorage.getItem('kkd_cart')) || {}; } catch { return {}; }
  },
  set cart(v) {
    localStorage.setItem('kkd_cart', JSON.stringify(v));
  },
};

const byId = id => PRODUCTS.find(p => p.id === id);
const inr = n => '₹' + Number(n).toLocaleString('en-IN');

function toast(msg, withCart = false) {
  const t = document.getElementById('toast');
  t.innerHTML = msg + (withCart ? ' <a onclick="openCart()">View Cart &rarr;</a>' : '');
  t.classList.add('show');
  clearTimeout(t._h);
  t._h = setTimeout(() => t.classList.remove('show'), 2600);
}

/* ---------- Cart Logic ---------- */
function addToCart(id, qty = 1) {
  const c = store.cart;
  c[id] = (c[id] || 0) + qty;
  store.cart = c;
  updateCartUI();
  toast('Added to your ritual shelf', true);
}

function chQty(id, delta) {
  const c = store.cart;
  c[id] = (c[id] || 0) + delta;
  if (c[id] <= 0) delete c[id];
  store.cart = c;
  updateCartUI();
  renderCart();
}

function rmItem(id) {
  const c = store.cart;
  delete c[id];
  store.cart = c;
  updateCartUI();
  renderCart();
}

function clearCart() {
  store.cart = {};
  updateCartUI();
  renderCart();
}

function cartCount() {
  return Object.values(store.cart).reduce((a, b) => a + b, 0);
}

function cartTotal() {
  return Object.entries(store.cart).reduce((sum, [id, q]) => {
    const p = byId(id);
    return p ? sum + p.price * q : sum;
  }, 0);
}

function updateCartUI() {
  const cnt = cartCount();
  document.getElementById('cartCount').textContent = cnt;
  const dc = document.getElementById('drawerCount');
  if (dc) dc.textContent = cnt;
}

function renderCart() {
  const c = store.cart;
  const box = document.getElementById('cartItems');
  const ids = Object.keys(c).filter(id => byId(id));
  const total = cartTotal();

  if (!ids.length) {
    box.innerHTML = `
      <div class="empty">
        <p style="font-family:var(--serif);font-size:1.35rem;color:var(--ink);margin-bottom:6px">Your cart is empty</p>
        <p style="font-size:0.86rem">Explore our collection to select a daily prosperity anchor.</p>
        <button class="btn btn-teal" style="margin-top:18px" onclick="closeCart();location.hash='#/products'">Browse Collection</button>
      </div>`;
  } else {
    box.innerHTML = ids.map(id => {
      const p = byId(id);
      const thumb = p.img
        ? `<img src="${p.img}" alt="${p.name}">`
        : `<div class="citem-thumb">${p.name.charAt(0)}</div>`;
      return `
        <div class="citem">
          ${thumb}
          <div>
            <div class="n">${p.name}</div>
            <div class="p">${inr(p.price)}</div>
            <div class="citem-actions">
              <div class="qty">
                <button onclick="chQty('${id}',-1)" aria-label="Decrease quantity">&minus;</button>
                <span>${c[id]}</span>
                <button onclick="chQty('${id}',1)" aria-label="Increase quantity">+</button>
              </div>
              <button class="rm" onclick="rmItem('${id}')" title="Remove item">Remove</button>
            </div>
          </div>
          <div style="font-weight:700;font-size:0.9rem">${inr(p.price * c[id])}</div>
        </div>`;
    }).join('');
  }

  document.getElementById('cartTotal').textContent = inr(total);
  document.getElementById('clearCartBtn').style.display = ids.length ? 'block' : 'none';
}

function openCart() {
  renderCart();
  document.getElementById('cartDrawer').classList.add('open');
  document.getElementById('overlay').classList.add('open');
}

function closeCart() {
  document.getElementById('cartDrawer').classList.remove('open');
  document.getElementById('overlay').classList.remove('open');
}

function checkout() {
  if (!cartCount()) {
    toast('Please add at least one item to your cart');
    return;
  }
  closeCart();
  document.getElementById('orderBox').innerHTML = `
    <button class="modal-close" onclick="closeOrderModal()" aria-label="Close">✕</button>
    <h3>Leave your details</h3>
    <p style="font-size:0.86rem;color:var(--muted);margin-bottom:20px">No online payment here. We will confirm availability and delivery with you directly.</p>
    <div class="field"><label>Full name</label><input id="ckName" placeholder="Your full name"></div>
    <div class="field"><label>Email address</label><input id="ckEmail" type="email" placeholder="you@example.com"></div>
    <div class="field"><label>Phone number</label><input id="ckPhone" placeholder="+91 98765 43210"></div>
    <div class="field"><label>Delivery address</label><textarea id="ckAddr" rows="3" placeholder="House/flat, street, city, PIN code"></textarea></div>
    <div class="totrow" style="margin:16px 0 18px;padding-top:12px;border-top:1px solid var(--line)">
      <span>Order Subtotal</span>
      <span>${inr(cartTotal())}</span>
    </div>
    <button class="btn btn-teal btn-full" onclick="placeOrder()">Place order intention &rarr;</button>`;
  document.getElementById('orderModal').classList.add('open');
}

function closeOrderModal() {
  document.getElementById('orderModal').classList.remove('open');
}

function placeOrder() {
  const name = document.getElementById('ckName').value.trim();
  const email = document.getElementById('ckEmail').value.trim();
  const phone = document.getElementById('ckPhone').value.trim();
  const addr = document.getElementById('ckAddr').value.trim();
  if (!name || !phone || !addr) {
    toast('Please enter your name, phone number, and delivery address');
    return;
  }
  const oid = 'KKD-' + Date.now().toString().slice(-7);
  const items = Object.entries(store.cart)
    .filter(([id]) => byId(id))
    .map(([id, q]) => `${byId(id).name} × ${q}`)
    .join(', ');
  const total = inr(cartTotal());
  store.cart = {};
  updateCartUI();
  document.getElementById('orderBox').innerHTML = `
    <button class="modal-close" onclick="closeOrderModal()" aria-label="Close">✕</button>
    <div class="ok-ic">✓</div>
    <h3 style="text-align:center">Thank you, ${name}</h3>
    <p style="text-align:center;color:var(--muted);font-size:0.9rem;margin-bottom:18px">Your order request has been recorded.</p>
    <div style="background:var(--bg);border:1px solid var(--line);border-radius:14px;padding:16px;font-size:0.86rem;display:grid;gap:8px">
      <div><strong>Order Reference:</strong> ${oid}</div>
      <div><strong>Items:</strong> ${items}</div>
      <div><strong>Total:</strong> ${total}</div>
      <div><strong>Contact:</strong> ${phone}${email ? ' · ' + email : ''}</div>
      <div><strong>Delivery Address:</strong> ${addr}</div>
      <div style="color:var(--muted);margin-top:4px">Our concierge desk will reach out within 24 hours to confirm dispatch.</div>
    </div>
    <button class="btn btn-gold btn-full" style="margin-top:18px" onclick="closeOrderModal();location.hash='#/products'">Continue Shopping</button>`;
}

function renderVisual(p) {
  if (p.img) {
    return `<img src="${p.img}" alt="${p.name}" loading="lazy">`;
  }
  const lightClass = p.tone === 'light' ? ' light' : '';
  return `
    <div class="ph-typo${lightClass}">
      <span class="pt-kicker">${CATS[p.cat] || 'CURATED PIECE'}</span>
      <div class="pt-name">${p.name}</div>
    </div>`;
}

/* ---------- Card Template (Matching Emergent Video) ---------- */
function cardHTML(p) {
  return `
    <article class="card">
      <div class="ph" onclick="location.hash='#/product/${p.id}'">
        ${p.badge ? `<span class="badge ${p.badgeTone === 'gold' ? 'gold' : ''}">${esc(p.badge)}</span>` : ''}
        ${renderVisual(p)}
      </div>
      <div class="body">
        <div class="rating-line">
          <span class="star">★</span>
          <strong>${Number(p.rating || 5).toFixed(1)}</strong>
          <span>· ${p.reviews || 0} reviews</span>
        </div>
        <h3 onclick="location.hash='#/product/${p.id}'">${esc(p.name)}</h3>
        <p class="tagline">${esc(p.tagline || '')}</p>
        <div class="card-foot">
          <div class="price-wrap">
            <span class="price">${inr(p.price)}</span>
            ${p.mrp ? `<span class="mrp">${inr(p.mrp)}</span>` : ''}
          </div>
          <button class="add-pill" onclick="addToCart('${p.id}')">+ Add</button>
        </div>
      </div>
    </article>`;
}

/* ---------- Router ---------- */
const app = document.getElementById('app');
let shopFilter = 'all';
let shopQuery = '';
let shopSort = 'featured';

function setShopCat(cat) {
  shopFilter = cat;
}

function go() {
  const pathClean = location.pathname.replace(/\/+$/, '');
  const hash = location.hash || (pathClean.endsWith('/admin') ? '#/admin' : '#/home');
  const parts = hash.split('/');
  const page = parts[1] || 'home';
  const arg = parts[2];

  window.scrollTo(0, 0);
  document.querySelectorAll('nav.links a').forEach(a => {
    const target = a.dataset.page;
    const isActive = target === page || (page === 'product' && target === 'products');
    a.classList.toggle('active', isActive);
  });
  document.getElementById('navLinks').classList.remove('open');

  if (page === 'product' && arg) renderProduct(arg);
  else if (page === 'products') renderShop();
  else if (page === 'about') renderAbout();
  else if (page === 'contact') renderContact();
  else if (page === 'admin') renderAdmin();
  else renderHome();
}

/* ---------- HOME (Anjana Reetoria Biography & Collections) ---------- */
function renderHome() {
  app.innerHTML = `
    <section class="hero">
      <div class="wrap hero-in">
        <div>
          <span class="eyebrow">AUTHOR · LIFE COACH · SPIRITUAL &amp; ABUNDANCE MENTOR</span>
          <h1>Anjana Reetoria — <em>storytelling, mindset</em>, and conscious abundance.</h1>
          <p class="lead">
            Anjana Reetoria is an author, life coach, spiritual mentor, and abundance-focused educator whose journey brings together storytelling, media, personal transformation, and financial mindset—from her roots in Gwalior to Mumbai and Indore.
          </p>
          <div class="hero-cta">
            <a class="btn btn-gold" href="#/about">Read Full Story &rarr;</a>
          </div>
        </div>
        <div class="hero-card">
          <img src="${IMG('anjana-portrait.jpg')}" alt="Anjana Reetoria — Author, Life Coach &amp; Spiritual Mentor">
          <div class="hero-caption">
            <span><strong>Anjana Reetoria</strong> · Founder, Karoron ki Dukaan</span>
            <span>Author &amp; Mentor</span>
          </div>
        </div>
      </div>
    </section>

    <section class="block">
      <div class="wrap">
        <div class="about-grid">
          <img src="${IMG('anjana-stage.jpg')}" alt="Anjana Reetoria — Television, Authorship &amp; Mentorship Journey" style="object-position:top center">
          <div>
            <span class="eyebrow">ABOUT ANJANA REETORIA · GWALIOR · MUMBAI · INDORE</span>
            <h2>“Meaningful change begins with the way a person thinks, chooses and acts.”</h2>
            <p>
              Anjana Reetoria built her professional foundation across nearly two decades in the television and media industry—working in creative leadership, production, and content direction, including associations with <strong>MX Player</strong> and the <strong>Times Group</strong> as a creative consultant. That storytelling background shaped how she communicates ideas about mindset, money, and personal growth.
            </p>
            <p>
              A defining chapter began with her book <em><strong>40 se 40 Crore: Lockdown ke woh 40 din</strong></em>, sharing her personal journey of starting anew in Mumbai as a single parent and shifting her relationship with money and opportunity—followed by <em><strong>Karodon Ki Baatein: My Million Dollar Advice</strong></em> on beliefs, action, and abundance.
            </p>
            <p>
              Beyond books, her work as a life coach, spiritual mentor, and abundance coach integrates discipline, leadership, and conscious daily habits over shortcuts—alongside community service such as starting the <strong>Happiness Centre in Indore</strong> for senior citizens and supporting students and families.
            </p>
            <p>
              <strong>Karoron ki Dukaan</strong> reflects this wider vision: bringing together prosperity-oriented essentials, books, spiritual education, and practical guidance in one purposeful space.
            </p>
          </div>
        </div>

        <div class="grid-3" style="margin-top:34px">
          <div class="phil-card">
            <div class="phil-num">01 · AUTHOR</div>
            <h3>Author</h3>
            <p>Books on mindset, money and abundance — including <em>40 se 40 Crore</em> and <em>Karodon Ki Baatein</em>.</p>
          </div>
          <div class="phil-card">
            <div class="phil-num">02 · MENTOR</div>
            <h3>Mentor</h3>
            <p>Personal growth, conscious discipline, leadership and spiritual guidance through coaching and webinars.</p>
          </div>
          <div class="phil-card">
            <div class="phil-num">03 · COMMUNITY &amp; STORE</div>
            <h3>Karoron ki Dukaan</h3>
            <p>Prosperity essentials, books, spiritual education and community initiatives including the Indore Happiness Centre.</p>
          </div>
        </div>
      </div>
    </section>

    <section class="block block-soft">
      <div class="wrap">
        <div class="sec-top">
          <div>
            <span class="eyebrow">KARORON KI DUKAAN · ALL ${PRODUCTS.length} PRODUCTS</span>
            <h2>Explore the complete Shop collection.</h2>
            <p>Swipe sideways to browse every consecrated essential, fragrance, ritual water, and printed book.</p>
          </div>
          <div class="rv-toolbar">
            <a class="btn btn-outline" href="#/products">Open Full Shop &rarr;</a>
          </div>
        </div>
        <div class="prod-rail" id="homeProdRail" aria-label="Scrollable Shop products">
          ${PRODUCTS.map(cardHTML).join('')}
        </div>
      </div>
    </section>

    <section class="block">
      <div class="wrap">
        <div class="sec-top">
          <div>
            <span class="eyebrow">ACCOMPLISHMENT SAGAS</span>
            <h2>Success Stories &amp; Clients’ Positive Feedback.</h2>
            <p>Swipe sideways or tap any review card to open and zoom in clearly.</p>
          </div>
          <div class="rv-toolbar">
            <button class="btn btn-outline" id="rvToggleAll" onclick="toggleReviewGrid()">View All ${REVIEWS.length}</button>
          </div>
        </div>
        <div class="rv-wrap">
          <div class="rv-track" id="rvTrack" aria-label="Scrollable client reviews"></div>
        </div>
      </div>
    </section>
  `;

  renderReviewGallery();
}

/* ---------- SHOP ---------- */
function renderShop() {
  app.innerHTML = `
    <section class="shop-header">
      <div class="wrap">
        <span class="eyebrow">THE FULL COLLECTION</span>
        <h1>Choose your anchor.</h1>
        <p>Prosperity essentials, sacred fragrances, physical books, and gentle reminders for your everyday practice.</p>

        <div class="shop-toolbar">
          <div class="search-box">
            <input id="shopSearch" type="search" placeholder="Search the collection...">
          </div>
          <div class="sort-wrap">
            <span>Sort</span>
            <select id="shopSort">
              <option value="featured">Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Top Rated</option>
            </select>
          </div>
        </div>

        <div class="pills" id="shopPills">
          <button class="pill ${shopFilter === 'all' ? 'active' : ''}" data-cat="all">All</button>
          ${Object.entries(CATS).map(([key, label]) => `
            <button class="pill ${shopFilter === key ? 'active' : ''}" data-cat="${key}">${label}</button>
          `).join('')}
        </div>

        <div class="count-label" id="shopCount">${PRODUCTS.length} PIECES</div>
        <div class="grid" id="shopGrid"></div>
      </div>
    </section>
  `;

  const searchEl = document.getElementById('shopSearch');
  const sortEl = document.getElementById('shopSort');
  searchEl.value = shopQuery;
  sortEl.value = shopSort;

  const draw = () => {
    let list = PRODUCTS.filter(p => {
      const catMatch = shopFilter === 'all' || p.cat === shopFilter;
      const q = shopQuery.trim().toLowerCase();
      const textMatch = !q || (p.name + ' ' + p.tagline + ' ' + p.desc).toLowerCase().includes(q);
      return catMatch && textMatch;
    });

    if (shopSort === 'price-asc') list = [...list].sort((a, b) => a.price - b.price);
    else if (shopSort === 'price-desc') list = [...list].sort((a, b) => b.price - a.price);
    else if (shopSort === 'rating') list = [...list].sort((a, b) => b.rating - a.rating || b.reviews - a.reviews);

    document.getElementById('shopCount').textContent = `${list.length} ${list.length === 1 ? 'PIECE' : 'PIECES'}`;
    document.getElementById('shopGrid').innerHTML = list.length
      ? list.map(cardHTML).join('')
      : '<p style="grid-column:1/-1;text-align:center;color:var(--muted);padding:48px 0">No matching pieces found. Try another search or category.</p>';
  };

  searchEl.oninput = e => { shopQuery = e.target.value; draw(); };
  sortEl.onchange = e => { shopSort = e.target.value; draw(); };
  document.querySelectorAll('#shopPills .pill').forEach(btn => {
    btn.onclick = () => {
      shopFilter = btn.dataset.cat;
      document.querySelectorAll('#shopPills .pill').forEach(x => x.classList.toggle('active', x === btn));
      draw();
    };
  });

  draw();
}

/* ---------- PRODUCT DETAIL ---------- */
function renderProduct(id) {
  const p = byId(id);
  if (!p) { renderShop(); return; }
  const off = p.mrp ? Math.round((1 - p.price / p.mrp) * 100) : 0;
  const related = PRODUCTS.filter(x => x.cat === p.cat && x.id !== p.id).slice(0, 4);

  app.innerHTML = `
    <section class="block" style="padding-top:34px">
      <div class="wrap">
        <div class="crumb"><a href="#/home">Home</a> / <a href="#/products">Shop</a> / ${p.name}</div>
        <div class="detail">
          <div class="big">${renderVisual(p)}</div>
          <div>
            <span class="eyebrow">${CATS[p.cat] || ''}</span>
            <h1>${p.name}</h1>
            <div class="rating-line" style="margin-bottom:14px">
              <span class="star">★★★★★</span>
              <strong>${p.rating.toFixed(1)}</strong>
              <span>· ${p.reviews} verified reviews</span>
            </div>
            <div class="price-wrap" style="margin-bottom:10px">
              <span class="price" style="font-size:1.75rem">${inr(p.price)}</span>
              ${p.mrp ? `<span class="mrp" style="font-size:1rem">${inr(p.mrp)}</span><span style="color:var(--emerald);font-weight:700;font-size:0.88rem">${off}% OFF</span>` : ''}
            </div>
            <p style="color:var(--emerald);font-weight:600;font-size:0.86rem">✓ In Stock · Pan-India Dispatch</p>
            <p class="desc">${p.desc}</p>
            ${p.feats ? `<ul class="feat">${p.feats.map(f => `<li>${f}</li>`).join('')}</ul>` : ''}
            <div class="buy-row">
              <div class="qty">
                <button id="qMinus" aria-label="Decrease">&minus;</button>
                <span id="qVal">1</span>
                <button id="qPlus" aria-label="Increase">+</button>
              </div>
              <button class="btn btn-teal" style="flex:1;min-width:180px" id="pAdd">Add to Cart</button>
              <button class="btn btn-gold" style="flex:1;min-width:160px" id="pBuy">Buy Now &rarr;</button>
            </div>
          </div>
        </div>

        ${related.length ? `
          <div style="margin-top:68px">
            <div class="sec-top">
              <div>
                <span class="eyebrow">SIMILAR PIECES</span>
                <h2>Complete your ritual shelf.</h2>
              </div>
            </div>
            <div class="grid">${related.map(cardHTML).join('')}</div>
          </div>` : ''}
      </div>
    </section>
  `;

  let q = 1;
  document.getElementById('qPlus').onclick = () => { q++; document.getElementById('qVal').textContent = q; };
  document.getElementById('qMinus').onclick = () => { if (q > 1) q--; document.getElementById('qVal').textContent = q; };
  document.getElementById('pAdd').onclick = () => addToCart(p.id, q);
  document.getElementById('pBuy').onclick = () => { addToCart(p.id, q); openCart(); };
}

/* ---------- OUR STORY (ABOUT) ---------- */
function renderAbout() {
  app.innerHTML = `
    <section class="story-hero">
      <div class="wrap">
        <span class="eyebrow">THE STORY BEHIND THE SANKALP</span>
        <h1>
          Destiny is not written <em>on</em> your hand.
          <span class="gold-line">It is written from your hand.</span>
        </h1>
        <p>
          Karoron ki Dukaan is an English-language curation of sacred prosperity essentials, fragrances, and printed literature prepared with care and daily intention.
        </p>
      </div>
    </section>

    <section class="block">
      <div class="wrap note-desk">
        <div class="note-quote-panel">
          <span class="eyebrow">A NOTE FROM THE CURATION DESK</span>
          <blockquote>“Objects can become reminders.”</blockquote>
          <p style="color:var(--muted);font-size:0.86rem;margin-top:14px">
            Thoughtfully crafted essentials for conscious daily practice — no empty promises, only steady intention.
          </p>
        </div>
        <div>
          <span class="eyebrow">THE STORY</span>
          <h2 style="font-size:clamp(1.8rem,3vw,2.35rem);margin-bottom:14px">Grounded practice for everyday living.</h2>
          <p style="color:#3E524D;margin-bottom:14px">
            A wallet can remind you to meet money with dignity. A cup can give a morning a grounded beginning. A printed book can interrupt an inherited belief. These are not promises of instant outcomes — they are thoughtfully crafted objects for conscious practice.
          </p>
          <p style="color:#3E524D">
            Our collection is inspired by the journey of Anjanaa Reetoria: a media professional turned author, Sanatan mentor, and wealth-mindset coach. Her work brings together practical financial clarity, disciplined habits, respectful speech, and devotional practice.
          </p>
        </div>
      </div>
    </section>

    <section class="block block-soft">
      <div class="wrap">
        <div class="sec-top">
          <div>
            <span class="eyebrow">THE CHRONICLE</span>
            <h2>A practice built in real life</h2>
          </div>
        </div>
        <div class="chronicle-grid">
          <div class="chron-card">
            <span class="eyebrow">THE BEGINNING</span>
            <h3>A life that asked better questions</h3>
            <p>Long before writing books or curating ritual pieces, Anjanaa Reetoria worked across media and storytelling—observing how deeply mindset shapes every choice.</p>
          </div>
          <div class="chron-card">
            <span class="eyebrow">THE TURNING POINT</span>
            <h3>The moment of reckoning</h3>
            <p>Arriving in Mumbai with just ₹26 in her account, she rebuilt step by step through discipline, clarity, and refusing to accept scarcity as permanent.</p>
          </div>
          <div class="chron-card">
            <span class="eyebrow">THE AWAKENING</span>
            <h3>From scarcity to conscious action</h3>
            <p>Years of disciplined speech, daily habits, gratitude, and practical action became an operational blueprint for living with dignity and abundance.</p>
          </div>
          <div class="chron-card">
            <span class="eyebrow">TODAY</span>
            <h3>A wider circle of practice</h3>
            <p>Karoron ki Dukaan brings that philosophy into tangible daily objects, fragrances, Vastu pieces, and physical books designed for mindful homes.</p>
          </div>
        </div>
      </div>
    </section>

    <section class="block">
      <div class="wrap">
        <div class="sec-top">
          <div>
            <span class="eyebrow">THE PHILOSOPHY</span>
            <h2>Four ideas we return to</h2>
          </div>
        </div>
        <div class="phil-grid">
          <div class="phil-card">
            <div class="phil-num">01</div>
            <h3>Speech calibration</h3>
            <p>A small, repeatable way to bring awareness into the words we speak around work, money, and gratitude.</p>
          </div>
          <div class="phil-card">
            <div class="phil-num">02</div>
            <h3>Daily discipline</h3>
            <p>Consistent morning and evening rituals that replace anxious rushing with steady, deliberate focus.</p>
          </div>
          <div class="phil-card">
            <div class="phil-num">03</div>
            <h3>Space &amp; reverence</h3>
            <p>Clean desks, calm altars, and welcoming fragrance that honor the environments where we live and build.</p>
          </div>
          <div class="phil-card">
            <div class="phil-num">04</div>
            <h3>Zero shortcuts</h3>
            <p>Real prosperity grows from character, craftsmanship, and steady effort—never empty guarantees.</p>
          </div>
        </div>
      </div>
    </section>

    <section class="block" style="padding-top:0">
      <div class="wrap">
        <div class="promise-box">
          <div>
            <span class="eyebrow">BEFORE IT REACHES YOU</span>
            <h2 style="font-size:clamp(1.75rem,3vw,2.3rem);margin-bottom:12px">Prepared with care, not a guarantee.</h2>
            <p style="color:var(--muted);margin-bottom:22px">
              Every object in our catalog is selected for quality, sacred aesthetic balance, and daily utility—sent with clear instructions so it integrates naturally into your routine.
            </p>
            <a class="btn btn-teal" href="#/products">Explore the collection &rarr;</a>
          </div>
          <div class="promise-list">
            <div class="promise-item">Thoughtful sourcing &amp; quality inspection</div>
            <div class="promise-item">A clear daily ritual prompt</div>
            <div class="promise-item">Practical care instructions</div>
            <div class="promise-item">A concierge desk when you need guidance</div>
          </div>
        </div>
      </div>
    </section>
  `;
}

/* ---------- CONTACT ---------- */
function renderContact() {
  const faqs = [
    ['How does delivery work?', 'Orders are dispatched across India within 24–48 hours of confirmation. Applicable shipping details are shared directly by our concierge desk.'],
    ['How are pieces prepared before dispatch?', 'Each item is inspected, packed cleanly with care instructions, and prepared with devotional intention before leaving our desk.'],
    ['Do you offer bulk or corporate gifting orders?', 'Yes. Festive hampers, Karodon Ka Wallet sets, and hardcover books can be arranged for family milestones or team gifting—write to us with quantities.'],
    ['Is this a promise of guaranteed wealth?', 'No. We never make financial guarantees. These pieces are crafted as meaningful physical anchors for mindset, discipline, and mindful living.'],
  ];

  app.innerHTML = `
    <section class="block" style="padding-top:52px">
      <div class="wrap">
        <div style="margin-bottom:36px">
          <span class="eyebrow">CONCIERGE DESK</span>
          <h1 style="font-size:clamp(2.2rem,4.2vw,3.35rem);margin-bottom:10px">Let’s make space for your question.</h1>
          <p style="color:var(--muted);max-width:540px">For product guidance, gifting, dispatch questions, or a quick hello — write to us.</p>
        </div>

        <div class="contact-grid">
          <div>
            <span class="eyebrow" style="color:var(--muted)">REACH US DIRECTLY</span>
            <div class="info-card">
              <div class="ic">💬</div>
              <div><strong>WhatsApp guidance desk</strong><br><small>+91 97553 65523</small></div>
            </div>
            <div class="info-card">
              <div class="ic">✉️</div>
              <div><strong>Email the desk</strong><br><small>support@karoronkidukaan.com</small></div>
            </div>
            <div class="info-card">
              <div class="ic">📞</div>
              <div><strong>Support line</strong><br><small>+91 97553 65523 · Mon–Sat, 10 AM – 7 PM IST</small></div>
            </div>

            <div class="faq-list">
              <span class="eyebrow" style="color:var(--muted);margin-top:8px">FREQUENTLY ASKED</span>
              ${faqs.map(([q, a], idx) => `
                <div class="faq-item ${idx === 0 ? 'open' : ''}">
                  <button class="faq-q" onclick="this.parentElement.classList.toggle('open')">
                    <span>${q}</span>
                    <span>+</span>
                  </button>
                  <div class="faq-a">${a}</div>
                </div>
              `).join('')}
            </div>
          </div>

          <div class="form-card" id="contactFormCard">
            <h3>Write to us</h3>
            <div class="form-2col">
              <div class="field"><label>Your name</label><input id="ctName" placeholder="Full name"></div>
              <div class="field"><label>Email address</label><input id="ctEmail" type="email" placeholder="you@example.com"></div>
            </div>
            <div class="form-2col">
              <div class="field"><label>Phone number</label><input id="ctPhone" placeholder="+91"></div>
              <div class="field">
                <label>What can we help with?</label>
                <select id="ctTopic">
                  <option>Product guidance</option>
                  <option>Order &amp; dispatch status</option>
                  <option>Bulk or festive gifting</option>
                  <option>General inquiry</option>
                </select>
              </div>
            </div>
            <div class="field"><label>Your message</label><textarea id="ctMsg" rows="5" placeholder="Tell us what you are looking for..."></textarea></div>
            <button class="btn btn-teal" style="min-width:180px" onclick="sendContactMsg()">Send message</button>
          </div>
        </div>
      </div>
    </section>
  `;
}

function sendContactMsg() {
  const n = document.getElementById('ctName').value.trim();
  const m = document.getElementById('ctMsg').value.trim();
  if (!n || !m) {
    toast('Please enter your name and message');
    return;
  }
  document.getElementById('contactFormCard').innerHTML = `
    <div class="ok-ic">✓</div>
    <h3 style="text-align:center">Thank you, ${n}</h3>
    <p style="text-align:center;color:var(--muted);margin-top:8px">Your message has been received by our concierge desk. We will reply within 24 hours.</p>
    <button class="btn btn-outline btn-full" style="margin-top:20px" onclick="renderContact()">Send another message</button>`;
  toast('Message sent successfully');
}

function joinCircle(e) {
  e.preventDefault();
  const input = document.getElementById('circleEmail');
  if (!input.value.trim()) return;
  input.value = '';
  toast('Welcome to the Karoron ki Dukaan circle');
}

/* ---------- ADMIN PANEL (Full Catalog CRUD, Direct /admin Route) ---------- */
const ADMIN_PASSWORD = ''; // Leave empty while password lock is disabled; set a non-numeric/custom password here later when ready.
let adminUnlocked = !ADMIN_PASSWORD;
let adminEditId = null;
let adminQuery = '';
let adminDraftImg = '';

function renderAdminFormMarkup() {
  const p = adminEditId ? byId(adminEditId) : null;
  if (adminEditId && !p) adminEditId = null;
  const editing = Boolean(p);
  const imgVal = adminDraftImg || (p ? p.img : '');
  const featsVal = p && Array.isArray(p.feats) ? p.feats.join('\n') : '';

  return `
    <span class="eyebrow">${editing ? 'EDITING PRODUCT' : 'CREATE PRODUCT'}</span>
    <h2 style="font-size:1.35rem;margin-bottom:6px">${editing ? 'Edit: ' + esc(p.name) : 'Add New Product'}</h2>
    <p style="font-size:0.86rem;color:var(--muted);margin-bottom:18px">
      ${editing ? 'Modify any field below and save changes. Updates appear immediately across Home, Shop, and Cart.' : 'Add a new piece or book to the catalog. Changes are saved automatically in your browser.'}
    </p>

    <div class="admin-preview-row">
      <div class="admin-preview-box">
        ${imgVal ? `<img id="apImgPreview" src="${esc(imgVal)}" alt="Product preview">` : `<span id="apImgPlaceholder" style="font-size:0.75rem;color:var(--muted);text-align:center;padding:8px">No image</span>`}
      </div>
      <div style="min-width:0">
        <div class="field" style="margin-bottom:10px">
          <label for="apImg">Photo URL or Asset Path</label>
          <input id="apImg" value="${esc(imgVal)}" placeholder="assets/wallet.jpg or https://...">
        </div>
        <div class="field" style="margin-bottom:0">
          <label for="apFile">Or Upload Photo From Device</label>
          <input id="apFile" type="file" accept="image/*" style="padding:8px">
        </div>
      </div>
    </div>

    <div class="field">
      <label for="apName">Product Name *</label>
      <input id="apName" value="${esc(p ? p.name : '')}" placeholder="e.g. Karodon Ka Diya">
    </div>

    <div class="form-2col">
      <div class="field">
        <label for="apCat">Category</label>
        <select id="apCat">
          ${Object.entries(CATS).map(([k, v]) => `<option value="${k}" ${(p && p.cat === k) ? 'selected' : ''}>${esc(v)}</option>`).join('')}
        </select>
      </div>
      <div class="field">
        <label for="apBadge">Badge Label</label>
        <input id="apBadge" value="${esc(p ? (p.badge || '') : '')}" placeholder="e.g. SIGNATURE BESTSELLER">
      </div>
    </div>

    <div class="form-2col">
      <div class="field">
        <label for="apTone">Badge Style</label>
        <select id="apTone">
          <option value="teal" ${(!p || p.badgeTone === 'teal') ? 'selected' : ''}>Blue-Green (Teal)</option>
          <option value="gold" ${(p && p.badgeTone === 'gold') ? 'selected' : ''}>Royal Gold</option>
          <option value="dark" ${(p && p.badgeTone === 'dark') ? 'selected' : ''}>Deep Ink</option>
        </select>
      </div>
      <div class="field">
        <label for="apRating">Rating (1.0 – 5.0)</label>
        <input id="apRating" type="number" step="0.1" min="1" max="5" value="${esc(p ? p.rating : 5.0)}">
      </div>
    </div>

    <div class="form-2col">
      <div class="field">
        <label for="apPrice">Sale Price (₹) *</label>
        <input id="apPrice" type="number" min="1" value="${esc(p ? p.price : '')}" placeholder="e.g. 1499">
      </div>
      <div class="field">
        <label for="apMrp">Compare-at MRP (₹, optional)</label>
        <input id="apMrp" type="number" min="0" value="${esc(p && p.mrp ? p.mrp : '')}" placeholder="e.g. 2499">
      </div>
    </div>

    <div class="form-2col">
      <div class="field">
        <label for="apReviews">Verified Reviews Count</label>
        <input id="apReviews" type="number" min="0" value="${esc(p ? p.reviews : 0)}">
      </div>
      <div class="field">
        <label for="apTagline">Short Tagline</label>
        <input id="apTagline" value="${esc(p ? (p.tagline || '') : '')}" placeholder="Short one-line subtitle for Shop card">
      </div>
    </div>

    <div class="field">
      <label for="apDesc">Full Description *</label>
      <textarea id="apDesc" rows="4" placeholder="Detailed product description...">${esc(p ? (p.desc || '') : '')}</textarea>
    </div>

    <div class="field">
      <label for="apFeats">Key Features (one per line)</label>
      <textarea id="apFeats" rows="4" placeholder="Feature 1&#10;Feature 2&#10;Feature 3">${esc(featsVal)}</textarea>
    </div>

    <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:8px">
      <button type="button" class="btn btn-teal" style="flex:1;min-width:160px" onclick="saveAdminProduct()">
        ${editing ? 'Save Changes' : 'Add Product'}
      </button>
      ${editing ? `<a class="btn btn-outline" href="#/product/${esc(p.id)}">View Live</a>` : ''}
      <button type="button" class="btn btn-outline" onclick="startNewProduct()">
        ${editing ? 'Cancel Edit' : 'Clear Form'}
      </button>
    </div>
  `;
}

function bindAdminFormEvents() {
  const imgInput = document.getElementById('apImg');
  const fileInput = document.getElementById('apFile');
  const previewWrap = document.querySelector('.admin-preview-box');

  const updatePreview = src => {
    adminDraftImg = src;
    if (!previewWrap) return;
    if (src) {
      previewWrap.innerHTML = `<img id="apImgPreview" src="${esc(src)}" alt="Product preview">`;
    } else {
      previewWrap.innerHTML = `<span id="apImgPlaceholder" style="font-size:0.75rem;color:var(--muted);text-align:center;padding:8px">No image</span>`;
    }
  };

  if (imgInput) {
    imgInput.oninput = e => updatePreview(e.target.value.trim());
  }
  if (fileInput) {
    fileInput.onchange = e => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = ev => {
        const dataUrl = String(ev.target.result || '');
        if (imgInput) imgInput.value = dataUrl;
        updatePreview(dataUrl);
        toast('Photo loaded — click Save to apply');
      };
      reader.readAsDataURL(file);
    };
  }
}

function drawAdminList() {
  const container = document.getElementById('adminItems');
  const countEl = document.getElementById('apCount');
  if (!container) return;
  const q = adminQuery.trim().toLowerCase();
  const list = PRODUCTS.filter(p => !q || (p.name + ' ' + (CATS[p.cat] || '') + ' ' + (p.tagline || '') + ' ' + (p.desc || '')).toLowerCase().includes(q));

  if (countEl) countEl.textContent = `${list.length} ${list.length === 1 ? 'ITEM' : 'ITEMS'}`;
  container.innerHTML = list.length
    ? list.map(p => `
      <div class="admin-item ${p.id === adminEditId ? 'editing' : ''}">
        ${p.img
          ? `<img class="admin-thumb" src="${esc(p.img)}" alt="${esc(p.name)}" loading="lazy">`
          : `<div class="admin-thumb" style="display:flex;align-items:center;justify-content:center;font-weight:700;color:var(--teal-700)">${esc(p.name.charAt(0))}</div>`}
        <div class="admin-item-meta">
          <strong>${esc(p.name)}</strong>
          <div class="admin-item-sub">${esc(CATS[p.cat] || p.cat)}${p.badge ? ' · ' + esc(p.badge) : ''}</div>
          <div class="admin-item-price">${inr(p.price)}${p.mrp ? ` <span class="mrp">${inr(p.mrp)}</span>` : ''}</div>
        </div>
        <div class="admin-actions">
          <button type="button" class="act-btn edit" onclick="editAdminProduct('${esc(p.id)}')">Edit</button>
          <button type="button" class="act-btn del" onclick="deleteAdminProduct('${esc(p.id)}')">Delete</button>
        </div>
      </div>
    `).join('')
    : '<p style="text-align:center;color:var(--muted);padding:28px 0">No matching products found.</p>';
}

function unlockAdmin(e) {
  e.preventDefault();
  const input = document.getElementById('adminPassInput');
  if (!input) return;
  if (input.value === ADMIN_PASSWORD) {
    adminUnlocked = true;
    renderAdmin();
  } else {
    toast('Incorrect password');
  }
}

function renderAdmin() {
  if (ADMIN_PASSWORD && !adminUnlocked) {
    app.innerHTML = `
      <section class="shop-header">
        <div class="wrap" style="max-width:460px">
          <div class="form-card">
            <span class="eyebrow">RESTRICTED ACCESS</span>
            <h1 style="font-size:1.7rem;margin-bottom:8px">Admin Access</h1>
            <p style="font-size:0.88rem;color:var(--muted);margin-bottom:18px">Enter your admin password to manage Shop products.</p>
            <form onsubmit="unlockAdmin(event)">
              <div class="field">
                <label for="adminPassInput">Password</label>
                <input id="adminPassInput" type="password" autocomplete="current-password" placeholder="Enter password" required>
              </div>
              <button type="submit" class="btn btn-teal btn-full">Unlock Admin Studio</button>
            </form>
          </div>
        </div>
      </section>
    `;
    return;
  }

  app.innerHTML = `
    <section class="shop-header">
      <div class="wrap">
        <span class="eyebrow">STORE CATALOG MANAGER</span>
        <h1>Admin Product Studio</h1>
        <p>Edit existing products, rewrite descriptions, update prices or photos, and add new items to the Shop.</p>

        <div class="admin-toolbar">
          <div class="search-box">
            <input id="apSearch" type="search" placeholder="Search products by name, category, or description...">
          </div>
          <div class="admin-toolbar-actions">
            <button type="button" class="btn btn-teal admin-btn-sm" onclick="startNewProduct()">+ Add New Product</button>
            <button type="button" class="btn btn-outline admin-btn-sm" onclick="exportProducts()">Export JSON</button>
            <button type="button" class="btn btn-outline admin-btn-sm" onclick="resetProducts()">Reset Defaults</button>
          </div>
        </div>

        <div class="admin-grid">
          <div class="form-card admin-form-card" id="adminFormCard">
            ${renderAdminFormMarkup()}
          </div>
          <div class="admin-list-card">
            <div class="admin-list-head">
              <h2 style="font-size:1.25rem;margin:0">All Shop Products</h2>
              <span class="count-label" id="apCount">${PRODUCTS.length} ITEMS</span>
            </div>
            <div class="admin-items" id="adminItems"></div>
          </div>
        </div>
      </div>
    </section>
  `;

  const searchEl = document.getElementById('apSearch');
  if (searchEl) {
    searchEl.value = adminQuery;
    searchEl.oninput = e => {
      adminQuery = e.target.value;
      drawAdminList();
    };
  }
  bindAdminFormEvents();
  drawAdminList();
}

function startNewProduct() {
  adminEditId = null;
  adminDraftImg = '';
  const card = document.getElementById('adminFormCard');
  if (card) {
    card.innerHTML = renderAdminFormMarkup();
    bindAdminFormEvents();
  }
  drawAdminList();
  if (card && window.innerWidth <= 860) {
    card.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

function editAdminProduct(id) {
  const p = byId(id);
  if (!p) return;
  adminEditId = id;
  adminDraftImg = '';
  const card = document.getElementById('adminFormCard');
  if (card) {
    card.innerHTML = renderAdminFormMarkup();
    bindAdminFormEvents();
    card.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  drawAdminList();
}

function saveAdminProduct() {
  const name = document.getElementById('apName').value.trim();
  const cat = document.getElementById('apCat').value;
  const badge = document.getElementById('apBadge').value.trim();
  const badgeTone = document.getElementById('apTone').value;
  const price = parseInt(document.getElementById('apPrice').value, 10);
  const mrpRaw = parseInt(document.getElementById('apMrp').value, 10);
  const mrp = mrpRaw > 0 ? mrpRaw : null;
  const ratingRaw = parseFloat(document.getElementById('apRating').value);
  const rating = (!Number.isNaN(ratingRaw) && ratingRaw >= 1 && ratingRaw <= 5) ? ratingRaw : 5.0;
  const reviewsRaw = parseInt(document.getElementById('apReviews').value, 10);
  const reviews = (!Number.isNaN(reviewsRaw) && reviewsRaw >= 0) ? reviewsRaw : 0;
  const img = document.getElementById('apImg').value.trim();
  const tagline = document.getElementById('apTagline').value.trim();
  const desc = document.getElementById('apDesc').value.trim();
  const feats = document.getElementById('apFeats').value
    .split(/\r?\n/)
    .map(line => line.trim())
    .filter(Boolean);

  if (!name || !price || price < 1 || !desc) {
    toast('Please enter Product Name, valid Sale Price, and Full Description');
    return;
  }

  const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'item';
  const payload = {
    id: adminEditId || (slug + '-' + Date.now().toString().slice(-4)),
    name,
    cat,
    badge: badge || null,
    badgeTone,
    price,
    mrp,
    rating,
    reviews,
    img: img || IMG('dollar.jpg'),
    tagline: tagline || name,
    desc,
    feats,
  };

  if (adminEditId) {
    const idx = PRODUCTS.findIndex(item => item.id === adminEditId);
    if (idx !== -1) PRODUCTS[idx] = payload;
    else PRODUCTS.unshift(payload);
  } else {
    PRODUCTS.unshift(payload);
    adminEditId = payload.id;
  }

  try {
    saveProducts();
    toast('Product saved to store catalog');
  } catch (err) {
    toast('Storage limit reached (try a smaller uploaded image or URL)');
    return;
  }

  adminDraftImg = '';
  const card = document.getElementById('adminFormCard');
  if (card) {
    card.innerHTML = renderAdminFormMarkup();
    bindAdminFormEvents();
  }
  drawAdminList();
}

function deleteAdminProduct(id) {
  const p = byId(id);
  if (!p) return;
  if (!confirm(`Delete "${p.name}" from the catalog?`)) return;
  PRODUCTS = PRODUCTS.filter(item => item.id !== id);
  if (adminEditId === id) {
    adminEditId = null;
    adminDraftImg = '';
  }
  saveProducts();
  const c = store.cart;
  if (c[id]) {
    delete c[id];
    store.cart = c;
    updateCartUI();
  }
  const card = document.getElementById('adminFormCard');
  if (card) {
    card.innerHTML = renderAdminFormMarkup();
    bindAdminFormEvents();
  }
  drawAdminList();
  toast('Product removed from catalog');
}

function exportProducts() {
  const blob = new Blob([JSON.stringify(PRODUCTS, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'karoron-products.json';
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
  toast('Exported catalog JSON');
}

function resetProducts() {
  if (!confirm('Reset all products back to the default catalog? Any edits will be overwritten.')) return;
  localStorage.removeItem(PRODUCTS_KEY);
  PRODUCTS = loadProducts();
  adminEditId = null;
  adminDraftImg = '';
  const card = document.getElementById('adminFormCard');
  if (card) {
    card.innerHTML = renderAdminFormMarkup();
    bindAdminFormEvents();
  }
  drawAdminList();
  toast('Catalog restored to defaults');
}

/* ---------- Client Reviews Gallery & Zoomable Lightbox ---------- */
const REVIEWS = Array.from({ length: 18 }, (_, i) => ({
  id: i + 1,
  src: `assets/reviews/review-${i + 1}.png`,
  alt: `Client Review ${i + 1}`,
}));

let rvPage = 0;
let rvShowAll = false;
let rvActiveIdx = 0;
let rvZoom = 1;

function rvPerPage() {
  if (window.innerWidth <= 560) return 1;
  if (window.innerWidth <= 860) return 2;
  return 3;
}

function renderReviewGallery() {
  const track = document.getElementById('rvTrack');
  const toggleBtn = document.getElementById('rvToggleAll');
  if (!track) return;

  track.classList.toggle('rv-all', rvShowAll);
  track.innerHTML = REVIEWS.map(r => `
    <div class="rv-card" onclick="openReviewModal(${r.id - 1})" role="button" tabindex="0" aria-label="Open ${r.alt} to zoom" onkeydown="if(event.key==='Enter'||event.key===' ')openReviewModal(${r.id - 1})">
      <img src="${r.src}" alt="${r.alt}" loading="lazy">
      <span class="rv-zoom-pill">🔍 Click to zoom</span>
    </div>
  `).join('');

  if (toggleBtn) {
    toggleBtn.textContent = rvShowAll ? 'Horizontal Scroll' : `View All ${REVIEWS.length}`;
  }
}

function toggleReviewGrid() {
  rvShowAll = !rvShowAll;
  renderReviewGallery();
}

function applyReviewZoom() {
  const stage = document.getElementById('rvStage');
  const img = document.getElementById('rvImg');
  const valEl = document.getElementById('rvZoomVal');
  if (!stage || !img || !valEl) return;

  valEl.textContent = `${Math.round(rvZoom * 100)}%`;
  if (rvZoom > 1) {
    stage.classList.add('zoomed');
    const baseW = Math.min(820, window.innerWidth * 0.85);
    img.style.width = `${Math.round(baseW * rvZoom)}px`;
  } else {
    stage.classList.remove('zoomed');
    img.style.width = '';
    stage.scrollTo(0, 0);
  }
}

function updateReviewModal() {
  const item = REVIEWS[rvActiveIdx];
  const img = document.getElementById('rvImg');
  const counter = document.getElementById('rvCounter');
  if (!item || !img || !counter) return;

  img.src = item.src;
  img.alt = item.alt;
  counter.textContent = `Client Review ${item.id} of ${REVIEWS.length}`;
  rvZoom = 1;
  applyReviewZoom();
}

function openReviewModal(idx) {
  rvActiveIdx = Math.max(0, Math.min(REVIEWS.length - 1, idx));
  updateReviewModal();
  document.getElementById('reviewModal').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeReviewModal() {
  document.getElementById('reviewModal').classList.remove('open');
  document.body.style.overflow = '';
}

function stepReviewModal(delta) {
  rvActiveIdx = (rvActiveIdx + delta + REVIEWS.length) % REVIEWS.length;
  updateReviewModal();
}

function setReviewZoom(nextZoom) {
  rvZoom = Math.max(1, Math.min(3.5, Math.round(nextZoom * 100) / 100));
  applyReviewZoom();
}

/* Lightbox Controls & Drag-to-Pan */
(function initReviewLightbox() {
  const modal = document.getElementById('reviewModal');
  const stage = document.getElementById('rvStage');
  const img = document.getElementById('rvImg');
  if (!modal || !stage || !img) return;

  document.getElementById('rvClose').onclick = closeReviewModal;
  document.getElementById('rvPrev').onclick = () => stepReviewModal(-1);
  document.getElementById('rvNext').onclick = () => stepReviewModal(1);
  document.getElementById('rvZoomIn').onclick = () => setReviewZoom(rvZoom + 0.5);
  document.getElementById('rvZoomOut').onclick = () => setReviewZoom(rvZoom - 0.5);
  document.getElementById('rvZoomReset').onclick = () => setReviewZoom(1);

  let dragged = false;
  let downX = 0, downY = 0, startLeft = 0, startTop = 0, isDown = false;

  img.addEventListener('mousedown', e => {
    if (rvZoom <= 1) return;
    isDown = true;
    dragged = false;
    downX = e.clientX;
    downY = e.clientY;
    startLeft = stage.scrollLeft;
    startTop = stage.scrollTop;
    stage.classList.add('dragging');
  });

  window.addEventListener('mousemove', e => {
    if (!isDown) return;
    const dx = e.clientX - downX;
    const dy = e.clientY - downY;
    if (Math.abs(dx) > 4 || Math.abs(dy) > 4) dragged = true;
    stage.scrollLeft = startLeft - dx;
    stage.scrollTop = startTop - dy;
  });

  window.addEventListener('mouseup', () => {
    if (!isDown) return;
    isDown = false;
    stage.classList.remove('dragging');
  });

  img.addEventListener('click', () => {
    if (dragged) { dragged = false; return; }
    setReviewZoom(rvZoom > 1 ? 1 : 2);
  });

  stage.addEventListener('click', e => {
    if (e.target === stage && rvZoom === 1) closeReviewModal();
  });

  stage.addEventListener('wheel', e => {
    if (!modal.classList.contains('open')) return;
    if (e.ctrlKey || rvZoom === 1) {
      e.preventDefault();
      setReviewZoom(rvZoom + (e.deltaY < 0 ? 0.25 : -0.25));
    }
  }, { passive: false });

  window.addEventListener('keydown', e => {
    if (!modal.classList.contains('open')) return;
    if (e.key === 'Escape') closeReviewModal();
    else if (e.key === 'ArrowLeft') stepReviewModal(-1);
    else if (e.key === 'ArrowRight') stepReviewModal(1);
    else if (e.key === '+' || e.key === '=') setReviewZoom(rvZoom + 0.5);
    else if (e.key === '-') setReviewZoom(rvZoom - 0.5);
    else if (e.key === '0') setReviewZoom(1);
  });

  window.addEventListener('resize', () => {
    if (document.getElementById('rvTrack')) renderReviewGallery();
    if (modal.classList.contains('open')) applyReviewZoom();
  });
})();

/* ---------- Init ---------- */
document.getElementById('cartOpen').onclick = openCart;
document.getElementById('cartClose').onclick = closeCart;
document.getElementById('overlay').onclick = closeCart;
document.getElementById('menuToggle').onclick = () => document.getElementById('navLinks').classList.toggle('open');
window.addEventListener('hashchange', go);
updateCartUI();
go();
