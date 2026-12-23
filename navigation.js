(function () {
  'use strict';

  const routes = {
    home: '02-nevermind-fungsional-arsitektural.html',
    katalog: '01-katalog-koleksi-nevermind.html',
    produk: '03-technical-jacket-01-nevermind.html',
    kontak: '04-hubungi-kami-nevermind-wear.html',
    tentang: '05-tentang-kami-nevermind.html',
    pembayaran: '06-pembayaran-nevermind.html',
    admin: '07-admin-panel-nevermind.html'
  };

  const CART_ITEMS_KEY = 'nevermind-cart-items';
  const WISHLIST_ITEMS_KEY = 'nevermind-wishlist-items';
  const ORDERS_KEY = 'nevermind-orders';
  const LEGACY_DEMO_ORDERS_KEY = 'nevermind-admin-demo-orders';
  const USERS_KEY = 'nevermind-users';
  const STOCK_KEY = 'nevermind-stock';
  const AUTH_KEY = 'nevermind-auth-session';
  const ORDER_STATUSES = ['MENUNGGU', 'DIPROSES', 'DIKIRIM', 'SELESAI'];
  const SEEDED_USERS = [
    {
      id: 'usr-admin-01',
      nama: 'Admin Studio',
      email: 'admin@nevermind.id',
      password: 'admin123',
      role: 'ADMIN',
      noHp: '',
      alamat: '',
      kota: '',
      kodePos: ''
    },
    {
      id: 'usr-user-01',
      nama: 'Pelanggan Nevermind',
      email: 'user@nevermind.id',
      password: 'user123',
      role: 'USER',
      noHp: '',
      alamat: '',
      kota: '',
      kodePos: ''
    }
  ];
  const FREE_SHIPPING_THRESHOLD = 1500000;

  const productDetails = {
    'technical-jacket-01': {
      name: 'JAKET TECHNICAL 01',
      price: 1499000,
      color: 'Charcoal',
      category: 'Outerwear',
      categorySlug: 'outerwear',
      defaultSize: 'M',
      image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=1200&q=80',
      swatches: [
        { name: 'Charcoal', hex: '#333333', image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=1200&q=80' },
        { name: 'Black', hex: '#1C1C1E', image: 'https://images.unsplash.com/photo-1488161628813-04466f872be2?auto=format&fit=crop&w=1200&q=80' },
        { name: 'Slate', hex: '#6E6E73', image: 'https://images.unsplash.com/photo-1617137968427-85924c800a22?auto=format&fit=crop&w=1200&q=80' }
      ],
      gallery: [
        { src: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=1200&q=80', alt: 'Jaket Technical 01 tampak depan' },
        { src: 'https://images.unsplash.com/photo-1488161628813-04466f872be2?auto=format&fit=crop&w=1200&q=80', alt: 'Detail potongan bahu dan kerah' },
        { src: 'https://images.unsplash.com/photo-1617137968427-85924c800a22?auto=format&fit=crop&w=1200&q=80', alt: 'Tampilan styling urban' },
        { src: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=1200&q=80', alt: 'Lookbook editorial' }
      ],
      sizes: { S: 4, M: 8, L: 5, XL: 0 }
    },
    'studio-pants-slim': {
      name: 'STUDIO PANTS SLIM',
      price: 849000,
      color: 'Black',
      category: 'Bawahan',
      categorySlug: 'bawahan',
      defaultSize: 'M',
      image: 'https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?auto=format&fit=crop&w=1200&q=80',
      swatches: [
        { name: 'Black', hex: '#1C1C1E', image: 'https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?auto=format&fit=crop&w=1200&q=80' },
        { name: 'Charcoal', hex: '#3A3A3C', image: 'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?auto=format&fit=crop&w=1200&q=80' }
      ],
      gallery: [
        { src: 'https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?auto=format&fit=crop&w=1200&q=80', alt: 'Studio Pants Slim tampak depan' },
        { src: 'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?auto=format&fit=crop&w=1200&q=80', alt: 'Detail saku dan siluet kaki' },
        { src: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=1200&q=80', alt: 'Editorial urban' }
      ],
      sizes: { S: 3, M: 6, L: 2, XL: 0 }
    },
    'architectural-hoodie': {
      name: 'ARCHITECTURAL HOODIE',
      price: 999000,
      color: 'Ash Grey',
      category: 'Atasan',
      categorySlug: 'atasan',
      defaultSize: 'M',
      image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=1200&q=80',
      swatches: [
        { name: 'Ash Grey', hex: '#9A9AA0', image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=1200&q=80' },
        { name: 'Black', hex: '#1C1C1E', image: 'https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?auto=format&fit=crop&w=1200&q=80' }
      ],
      gallery: [
        { src: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=1200&q=80', alt: 'Architectural Hoodie tampak depan' },
        { src: 'https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?auto=format&fit=crop&w=1200&q=80', alt: 'Detail bahan fleece tebal' }
      ],
      sizes: { S: 2, M: 5, L: 4, XL: 1 }
    },
    'urban-cargo-trousers': {
      name: 'URBAN CARGO TROUSERS',
      price: 899000,
      color: 'Black',
      category: 'Bawahan',
      categorySlug: 'bawahan',
      defaultSize: 'L',
      image: 'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?auto=format&fit=crop&w=1200&q=80',
      swatches: [
        { name: 'Black', hex: '#1C1C1E', image: 'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?auto=format&fit=crop&w=1200&q=80' },
        { name: 'Slate', hex: '#525258', image: 'https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?auto=format&fit=crop&w=1200&q=80' }
      ],
      gallery: [
        { src: 'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?auto=format&fit=crop&w=1200&q=80', alt: 'Urban Cargo Trousers tampak depan' },
        { src: 'https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?auto=format&fit=crop&w=1200&q=80', alt: 'Detail siluet ramping' }
      ],
      sizes: { S: 0, M: 3, L: 5, XL: 2 }
    },
    'modular-utility-vest': {
      name: 'MODULAR UTILITY VEST',
      price: 1149000,
      color: 'Slate',
      category: 'Outerwear',
      categorySlug: 'outerwear',
      defaultSize: 'M',
      image: 'https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?auto=format&fit=crop&w=1200&q=80',
      swatches: [
        { name: 'Slate', hex: '#5E6066', image: 'https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?auto=format&fit=crop&w=1200&q=80' },
        { name: 'Charcoal', hex: '#2C2C2E', image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1200&q=80' }
      ],
      gallery: [
        { src: 'https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?auto=format&fit=crop&w=1200&q=80', alt: 'Modular Utility Vest tampak depan' },
        { src: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1200&q=80', alt: 'Tampilan styling lookbook' }
      ],
      sizes: { S: 2, M: 4, L: 2, XL: 0 }
    },
    'urban-crossbody-bag': {
      name: 'URBAN CROSSBODY BAG',
      price: 549000,
      color: 'Black',
      category: 'Aksesori',
      categorySlug: 'aksesori',
      defaultSize: 'All Size',
      image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=1200&q=80',
      swatches: [
        { name: 'Black', hex: '#1C1C1E', image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=1200&q=80' }
      ],
      gallery: [
        { src: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=1200&q=80', alt: 'Urban Crossbody Bag tampak depan' }
      ],
      sizes: { 'All Size': 7 }
    },
    'core-tech-tee': {
      name: 'CORE TECH TEE',
      price: 349000,
      color: 'White',
      category: 'Atasan',
      categorySlug: 'atasan',
      defaultSize: 'M',
      image: 'https://images.unsplash.com/photo-1488161628813-04466f872be2?auto=format&fit=crop&w=1200&q=80',
      swatches: [
        { name: 'White', hex: '#F2F2F4', image: 'https://images.unsplash.com/photo-1488161628813-04466f872be2?auto=format&fit=crop&w=1200&q=80' },
        { name: 'Black', hex: '#1C1C1E', image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=1200&q=80' }
      ],
      gallery: [
        { src: 'https://images.unsplash.com/photo-1488161628813-04466f872be2?auto=format&fit=crop&w=1200&q=80', alt: 'Core Tech Tee tampak depan' }
      ],
      sizes: { S: 4, M: 8, L: 3, XL: 1 }
    }
  };

  const linkTargets = {
    'nav-logo-link': routes.home,
    'nav-katalog-link': routes.katalog,
    'nav-tentang-link': routes.tentang,
    'nav-kontak-link': routes.kontak,
    'nav-pembayaran-link': routes.pembayaran,
    'nav-admin-link': routes.admin,
    'hero-cta-btn': routes.katalog,
    'view-all-link': routes.katalog,
    'editorial-cta-btn': routes.katalog,
    'f-katalog': routes.katalog,
    'f-katalog-link': routes.katalog,
    'f-terlaris': routes.home + '#bestsellers',
    'f-laris-link': routes.home + '#bestsellers',
    'f-aksesori': routes.katalog + '?category=aksesori',
    'f-aksesori-link': routes.katalog + '?category=aksesori',
    'f-faq': routes.kontak + '#faq',
    'f-faq-link': routes.kontak + '#faq',
    'f-shipping': routes.kontak + '#faq',
    'f-shipping-link': routes.kontak + '#faq',
    'f-returns': routes.kontak + '#faq',
    'f-returns-link': routes.kontak + '#faq',
    'sub-size-link': routes.kontak + '#faq',
    'sub-shipping-link': routes.kontak + '#faq',
    'sub-care-link': routes.kontak + '#faq'
  };

  function readStorage(key, fallback) {
    try {
      const raw = window.localStorage.getItem(key);
      if (!raw) return fallback;
      const parsed = JSON.parse(raw);
      return parsed ?? fallback;
    } catch {
      return fallback;
    }
  }

  function writeStorage(key, value) {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
      /* storage unavailable */
    }
  }

  function formatPrice(value) {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      maximumFractionDigits: 0
    }).format(Math.round(Number(value) || 0));
  }

  function normalizeEmail(value) {
    return String(value || '').trim().toLowerCase();
  }

  function normalizeRole(value) {
    const upper = String(value || '').trim().toUpperCase();
    return upper === 'ADMIN' ? 'ADMIN' : upper === 'USER' ? 'USER' : '';
  }

  function getActiveCartKey() {
    const session = getAuthSession();
    if (!session || session.role !== 'USER' || !session.userId) return null;
    return `${CART_ITEMS_KEY}:${session.userId}`;
  }

  function getCartItems() {
    const key = getActiveCartKey();
    if (!key) return [];
    const items = readStorage(key, []);
    return Array.isArray(items)
      ? items.filter((item) => item && item.id && Number(item.quantity) > 0)
      : [];
  }

  function setCartItems(items) {
    const key = getActiveCartKey();
    if (!key) {
      syncCartCount();
      window.dispatchEvent(new CustomEvent('nevermind:cart-change', { detail: { items: [] } }));
      return;
    }
    const clean = Array.isArray(items)
      ? items.filter((item) => item && item.id && Number(item.quantity) > 0)
      : [];
    writeStorage(key, clean);
    syncCartCount();
    window.dispatchEvent(new CustomEvent('nevermind:cart-change', { detail: { items: clean } }));
  }

  function getCartCount() {
    return getCartItems().reduce((sum, item) => sum + Number(item.quantity), 0);
  }

  function getCartSubtotal() {
    return getCartItems().reduce((sum, item) => sum + Number(item.price) * Number(item.quantity), 0);
  }

  function getWishlistItems() {
    const items = readStorage(WISHLIST_ITEMS_KEY, []);
    return Array.isArray(items) ? items.filter((id) => typeof id === 'string' && productDetails[id]) : [];
  }

  function setWishlistItems(items) {
    const unique = [...new Set(items)].filter((id) => productDetails[id]);
    writeStorage(WISHLIST_ITEMS_KEY, unique);
    syncWishlistUI();
    window.dispatchEvent(new CustomEvent('nevermind:wishlist-change', { detail: { items: unique } }));
  }

  /* ---- Single Source of Truth: Stock ---- */
  function buildDefaultStockMap() {
    const map = {};
    Object.entries(productDetails).forEach(([id, detail]) => {
      map[id] = { ...(detail.sizes || {}) };
    });
    return map;
  }

  function getStockMap() {
    const defaults = buildDefaultStockMap();
    const saved = readStorage(STOCK_KEY, null);
    if (!saved || typeof saved !== 'object') return defaults;
    const merged = { ...defaults };
    Object.entries(defaults).forEach(([id, sizes]) => {
      if (saved[id] && typeof saved[id] === 'object') {
        merged[id] = { ...sizes };
        Object.keys(sizes).forEach((size) => {
          const val = saved[id][size];
          if (typeof val === 'number' && Number.isFinite(val) && val >= 0) {
            merged[id][size] = Math.floor(val);
          }
        });
      }
    });
    return merged;
  }

  function getProductStockMap(productId) {
    const map = getStockMap();
    return map[productId] ? { ...map[productId] } : { ...(productDetails[productId]?.sizes || {}) };
  }

  function deductStock(items) {
    if (!Array.isArray(items) || !items.length) return;
    const map = getStockMap();
    items.forEach((item) => {
      const id = item?.id;
      const size = item?.size || productDetails[id]?.defaultSize || 'M';
      const qty = Math.max(0, Number(item?.quantity ?? item?.qty) || 0);
      if (map[id] && typeof map[id][size] === 'number') {
        map[id][size] = Math.max(0, map[id][size] - qty);
      }
    });
    writeStorage(STOCK_KEY, map);
  }

  /* ---- Single Source of Truth: Users ---- */
  function normalizeUserRecord(raw) {
    if (!raw || typeof raw !== 'object') return null;
    const id = String(raw.id || '').trim();
    const email = normalizeEmail(raw.email);
    const role = normalizeRole(raw.role);
    const password = String(raw.password || '');
    if (!id || !email || !role || !password) return null;
    return {
      id,
      nama: String(raw.nama || raw.name || '').trim() || 'Pelanggan',
      email,
      password,
      role,
      noHp: String(raw.noHp || raw.phone || '').trim(),
      alamat: String(raw.alamat || raw.address || '').trim(),
      kota: String(raw.kota || raw.city || '').trim(),
      kodePos: String(raw.kodePos || raw.postal || '').trim()
    };
  }

  function getUsers() {
    const saved = readStorage(USERS_KEY, null);
    let users = Array.isArray(saved) ? saved.map(normalizeUserRecord).filter(Boolean) : [];
    let changed = !Array.isArray(saved);

    SEEDED_USERS.forEach((seed) => {
      const idx = users.findIndex((u) => u.email === seed.email);
      if (idx < 0) {
        users.push({ ...seed });
        changed = true;
      } else if (seed.role === 'ADMIN' && (users[idx].role !== 'ADMIN' || users[idx].id !== seed.id)) {
        users[idx] = { ...users[idx], id: seed.id, role: 'ADMIN', password: seed.password };
        changed = true;
      }
    });

    if (changed) writeStorage(USERS_KEY, users);
    return users;
  }

  function saveUsers(users) {
    writeStorage(USERS_KEY, users);
  }

  function findUserById(userId) {
    if (!userId) return null;
    return getUsers().find((u) => u.id === userId) || null;
  }

  function findUserByEmail(email) {
    const clean = normalizeEmail(email);
    if (!clean) return null;
    return getUsers().find((u) => u.email === clean) || null;
  }

  /* ---- Single Source of Truth: Orders ---- */
  function buildInitialDemoOrders() {
    const makeItem = (id, size, color, quantity) => {
      const p = productDetails[id];
      const img = p.swatches?.find((s) => s.name === color)?.image || p.image;
      return {
        id,
        name: p.name,
        nama: p.name,
        price: p.price,
        hargaSatuan: p.price,
        image: img,
        size,
        ukuran: size,
        color,
        warna: color,
        quantity,
        qty: quantity
      };
    };
    const makeOrder = ({ id, hoursAgo, paymentStatus, orderStatus, paymentMethod, methodLabel, items, shipping, shippingCost, discount = 0, discountLabel = '', noResi = '' }) => {
      const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
      const total = Math.max(0, subtotal - discount + shippingCost);
      const createdAt = new Date(Date.now() - hoursAgo * 3600 * 1000).toISOString();
      const alamatLengkap = [
        shipping.address,
        [shipping.city, shipping.postal].filter(Boolean).join(' ')
      ].filter(Boolean).join(', ');
      return {
        id,
        idPesanan: id,
        userId: null,
        emailPelanggan: normalizeEmail(shipping.email),
        namaPelanggan: shipping.name,
        alamatPengiriman: alamatLengkap,
        subtotal,
        ongkir: shippingCost,
        totalHarga: total,
        noResi,
        tanggalPesan: createdAt,
        createdAt,
        status: paymentStatus,
        orderStatus,
        paymentMethod,
        methodLabel,
        _source: 'demo',
        items,
        shipping,
        totals: {
          subtotal,
          discount,
          discountLabel,
          shipping: shippingCost,
          autoFreeShip: shippingCost === 0,
          shipMethod: shippingCost === 45000 ? 'express' : shippingCost === 35000 ? 'instant' : 'regular',
          includedTax: Math.round(total - (total / 1.11)),
          total
        }
      };
    };

    return [
      makeOrder({
        id: 'NVM-2026-410284',
        hoursAgo: 2,
        paymentStatus: 'PAID',
        orderStatus: 'MENUNGGU',
        paymentMethod: 'qris',
        methodLabel: 'QRIS Instan',
        items: [
          makeItem('technical-jacket-01', 'M', 'Charcoal', 1),
          makeItem('core-tech-tee', 'M', 'White', 1)
        ],
        shipping: {
          name: 'Raka Pratama',
          email: 'raka.pratama@email.id',
          phone: '081234567890',
          address: 'Jl. Dharmawangsa No. 48, Gubeng',
          city: 'Surabaya',
          postal: '60286',
          notes: 'Titip di resepsionis lobi.',
          methodLabel: 'Instant Kurir Surabaya'
        },
        shippingCost: 35000
      }),
      makeOrder({
        id: 'NVM-2026-398152',
        hoursAgo: 9,
        paymentStatus: 'PENDING',
        orderStatus: 'MENUNGGU',
        paymentMethod: 'va',
        methodLabel: 'Virtual Account BCA',
        items: [
          makeItem('architectural-hoodie', 'L', 'Ash Grey', 1)
        ],
        shipping: {
          name: 'Nadia Kusuma',
          email: 'nadia.kusuma@email.id',
          phone: '081398765432',
          address: 'Jl. Senopati Raya No. 19, Kebayoran Baru',
          city: 'Jakarta Selatan',
          postal: '12190',
          notes: '',
          methodLabel: 'Ekspres Next-Day'
        },
        shippingCost: 45000
      }),
      makeOrder({
        id: 'NVM-2026-384920',
        hoursAgo: 26,
        paymentStatus: 'PAID',
        orderStatus: 'DIPROSES',
        paymentMethod: 'card',
        methodLabel: 'Kartu VISA •••• 4242',
        items: [
          makeItem('studio-pants-slim', 'M', 'Black', 1),
          makeItem('urban-crossbody-bag', 'All Size', 'Black', 1)
        ],
        shipping: {
          name: 'Dimas Santoso',
          email: 'dimas.santoso@email.id',
          phone: '082145678910',
          address: 'Jl. Braga No. 72, Sumur Bandung',
          city: 'Bandung',
          postal: '40111',
          notes: 'Mohon kemas rapi untuk hadiah.',
          methodLabel: 'Reguler (2–4 hari)'
        },
        shippingCost: 25000
      }),
      makeOrder({
        id: 'NVM-2026-361409',
        hoursAgo: 72,
        paymentStatus: 'PAID',
        orderStatus: 'SELESAI',
        paymentMethod: 'ewallet',
        methodLabel: 'E-Wallet GoPay',
        items: [
          makeItem('modular-utility-vest', 'M', 'Slate', 1),
          makeItem('urban-cargo-trousers', 'L', 'Black', 1)
        ],
        shipping: {
          name: 'Sinta Wijaya',
          email: 'sinta.wijaya@email.id',
          phone: '085612349876',
          address: 'Jl. Malioboro No. 104, Danurejan',
          city: 'Yogyakarta',
          postal: '55213',
          notes: '',
          methodLabel: 'Reguler (2–4 hari)'
        },
        shippingCost: 0,
        discount: 204800,
        discountLabel: 'Diskon 10% (NEVERMIND10)',
        noResi: 'NVMEXP8821049'
      })
    ];
  }

  function normalizeOrderStatus(order) {
    const raw = String(order?.orderStatus || '').toUpperCase();
    return ORDER_STATUSES.includes(raw) ? raw : 'MENUNGGU';
  }

  function normalizeOrderRecord(order) {
    if (!order || typeof order !== 'object') return null;
    const id = String(order.idPesanan || order.id || '').trim();
    if (!id) return null;
    const createdAt = order.tanggalPesan || order.createdAt || new Date().toISOString();
    const items = Array.isArray(order.items) ? order.items.map((item) => {
      const price = Math.max(0, Number(item.hargaSatuan ?? item.price) || 0);
      const quantity = Math.max(1, Number(item.qty ?? item.quantity) || 1);
      const name = String(item.nama || item.name || 'Produk');
      const size = String(item.ukuran || item.size || '');
      const color = String(item.warna || item.color || '');
      return {
        ...item,
        name,
        nama: name,
        size,
        ukuran: size,
        color,
        warna: color,
        price,
        hargaSatuan: price,
        quantity,
        qty: quantity
      };
    }) : [];
    const shipping = order.shipping && typeof order.shipping === 'object' ? { ...order.shipping } : {};
    const subtotal = Number(order.totals?.subtotal ?? order.subtotal ?? items.reduce((s, i) => s + i.price * i.quantity, 0));
    const discount = Number(order.totals?.discount ?? 0);
    const shippingCost = Number(order.totals?.shipping ?? order.ongkir ?? 0);
    const total = Number(order.totals?.total ?? order.totalHarga ?? Math.max(0, subtotal - discount + shippingCost));
    const emailPelanggan = normalizeEmail(order.emailPelanggan || shipping.email || '');
    const namaPelanggan = String(order.namaPelanggan || shipping.name || '-').trim();
    const alamatPengiriman = String(
      order.alamatPengiriman ||
      [shipping.address, [shipping.city, shipping.postal].filter(Boolean).join(' ')].filter(Boolean).join(', ')
    ).trim();
    const orderStatus = normalizeOrderStatus(order);
    return {
      ...order,
      id,
      idPesanan: id,
      userId: order.userId || null,
      emailPelanggan,
      namaPelanggan,
      alamatPengiriman,
      subtotal,
      ongkir: shippingCost,
      totalHarga: total,
      noResi: String(order.noResi || '').trim(),
      tanggalPesan: createdAt,
      createdAt,
      orderStatus,
      _source: order._source === 'demo' ? 'demo' : 'checkout',
      items,
      shipping,
      totals: {
        ...(order.totals || {}),
        subtotal,
        discount,
        shipping: shippingCost,
        total
      }
    };
  }

  function loadUnifiedOrders() {
    const savedRaw = window.localStorage.getItem(ORDERS_KEY);
    let orders = [];
    let needsSave = false;

    if (savedRaw !== null) {
      const parsed = readStorage(ORDERS_KEY, []);
      if (Array.isArray(parsed)) {
        orders = parsed.map(normalizeOrderRecord).filter(Boolean);
      } else {
        needsSave = true;
      }
    } else {
      needsSave = true;
    }

    // One-time migration from legacy demo orders key into the unified nevermind-orders key
    const legacyDemoRaw = window.localStorage.getItem(LEGACY_DEMO_ORDERS_KEY);
    const hasDemo = orders.some((o) => o._source === 'demo');
    if (!hasDemo) {
      let seeded = [];
      if (legacyDemoRaw !== null) {
        const parsedDemo = readStorage(LEGACY_DEMO_ORDERS_KEY, []);
        seeded = Array.isArray(parsedDemo) && parsedDemo.length
          ? parsedDemo.map((o) => normalizeOrderRecord({ ...o, _source: 'demo', userId: null })).filter(Boolean)
          : buildInitialDemoOrders();
      } else {
        seeded = buildInitialDemoOrders();
      }
      const existingIds = new Set(orders.map((o) => o.id));
      seeded.forEach((o) => {
        if (!existingIds.has(o.id)) orders.push(o);
      });
      needsSave = true;
    }

    if (legacyDemoRaw !== null) {
      try { window.localStorage.removeItem(LEGACY_DEMO_ORDERS_KEY); } catch { /* noop */ }
    }

    orders.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    if (needsSave) writeStorage(ORDERS_KEY, orders);
    return orders;
  }

  function getOrders() {
    return loadUnifiedOrders();
  }

  function getUserOrders() {
    const session = getAuthSession();
    if (!session || session.role !== 'USER') return [];
    const uid = session.userId;
    const email = normalizeEmail(session.email);
    return loadUnifiedOrders().filter((order) => {
      if (order._source === 'demo' && !order.userId) return false;
      if (order.userId) return order.userId === uid;
      return Boolean(email && order.emailPelanggan === email);
    });
  }

  function getOrderByIdForCurrentUser(orderId) {
    if (!orderId) return null;
    if (isAdmin()) {
      return loadUnifiedOrders().find((o) => o.id === orderId) || null;
    }
    return getUserOrders().find((o) => o.id === orderId) || null;
  }

  function saveOrder(order) {
    const session = getAuthSession();
    if (!session || session.role !== 'USER') return null;
    const orders = loadUnifiedOrders();
    const userRecord = findUserById(session.userId);
    const snapshotShipping = {
      name: String(order.shipping?.name || userRecord?.nama || session.nama || '').trim(),
      email: normalizeEmail(order.shipping?.email || userRecord?.email || session.email),
      phone: String(order.shipping?.phone || userRecord?.noHp || '').trim(),
      address: String(order.shipping?.address || userRecord?.alamat || '').trim(),
      city: String(order.shipping?.city || userRecord?.kota || '').trim(),
      postal: String(order.shipping?.postal || userRecord?.kodePos || '').trim(),
      notes: String(order.shipping?.notes || '').trim(),
      methodLabel: String(order.shipping?.methodLabel || '').trim()
    };
    const normalized = normalizeOrderRecord({
      ...order,
      userId: session.userId,
      emailPelanggan: normalizeEmail(session.email),
      namaPelanggan: snapshotShipping.name,
      alamatPengiriman: [snapshotShipping.address, [snapshotShipping.city, snapshotShipping.postal].filter(Boolean).join(' ')].filter(Boolean).join(', '),
      shipping: snapshotShipping,
      orderStatus: 'MENUNGGU',
      noResi: '',
      _source: 'checkout'
    });
    if (!normalized) return null;
    orders.unshift(normalized);
    writeStorage(ORDERS_KEY, orders);
    window.dispatchEvent(new CustomEvent('nevermind:orders-change', { detail: { orderId: normalized.id, status: normalized.orderStatus } }));
    return normalized;
  }

  function updateOrderPaymentStatus(orderId, paymentStatus) {
    const session = getAuthSession();
    if (!session || !orderId) return null;
    const orders = loadUnifiedOrders();
    const idx = orders.findIndex((o) => o.id === orderId);
    if (idx < 0) return null;
    const order = orders[idx];
    if (session.role !== 'ADMIN' && order.userId !== session.userId) return null;
    const updated = { ...order, status: String(paymentStatus || 'PAID').toUpperCase() };
    orders[idx] = updated;
    writeStorage(ORDERS_KEY, orders);
    window.dispatchEvent(new CustomEvent('nevermind:orders-change', { detail: { orderId, paymentStatus: updated.status } }));
    return updated;
  }

  function getAllAdminOrders() {
    if (!isAdmin()) return [];
    return loadUnifiedOrders();
  }

  function canAdvanceOrderStatus(currentStatus, nextStatus) {
    const curIdx = ORDER_STATUSES.indexOf(String(currentStatus || '').toUpperCase());
    const nextIdx = ORDER_STATUSES.indexOf(String(nextStatus || '').toUpperCase());
    if (curIdx < 0 || nextIdx < 0) return false;
    return nextIdx >= curIdx;
  }

  function updateOrderStatus(orderId, nextStatus, extras = {}) {
    if (!isAdmin()) return null;
    const status = String(nextStatus || '').toUpperCase();
    if (!orderId || !ORDER_STATUSES.includes(status)) return null;

    const orders = loadUnifiedOrders();
    const idx = orders.findIndex((o) => o.id === orderId);
    if (idx < 0) return null;

    const current = orders[idx];
    if (!canAdvanceOrderStatus(current.orderStatus, status)) {
      return null;
    }

    const nextResi = extras && typeof extras.noResi === 'string'
      ? extras.noResi.trim()
      : current.noResi;

    const updated = {
      ...current,
      orderStatus: status,
      noResi: nextResi
    };
    orders[idx] = updated;
    writeStorage(ORDERS_KEY, orders);
    window.dispatchEvent(new CustomEvent('nevermind:orders-change', { detail: { orderId, status, noResi: nextResi } }));
    return updated;
  }

  /* ---- Role-Based Auth Session (Frontend Simulation) ---- */
  function getAuthSession() {
    const raw = readStorage(AUTH_KEY, null);
    if (!raw || typeof raw !== 'object') {
      return null;
    }
    const email = normalizeEmail(raw.email);
    const role = normalizeRole(raw.role);
    if (!email || !role) {
      try { window.localStorage.removeItem(AUTH_KEY); } catch { /* noop */ }
      return null;
    }
    const user = findUserByEmail(email);
    if (!user || user.role !== role || (raw.userId && raw.userId !== user.id)) {
      try { window.localStorage.removeItem(AUTH_KEY); } catch { /* noop */ }
      return null;
    }
    return {
      userId: user.id,
      name: user.nama,
      nama: user.nama,
      email: user.email,
      role: user.role,
      loggedInAt: raw.loggedInAt || new Date().toISOString()
    };
  }

  function isLoggedIn() {
    return Boolean(getAuthSession());
  }

  function isUser() {
    const session = getAuthSession();
    return Boolean(session && session.role === 'USER');
  }

  function isAdmin() {
    const session = getAuthSession();
    return Boolean(session && session.role === 'ADMIN');
  }

  function setAuthSession(session) {
    if (!session) {
      try { window.localStorage.removeItem(AUTH_KEY); } catch { /* noop */ }
    } else {
      writeStorage(AUTH_KEY, {
        userId: session.userId,
        nama: session.nama || session.name,
        name: session.nama || session.name,
        email: normalizeEmail(session.email),
        role: normalizeRole(session.role),
        loggedInAt: session.loggedInAt || new Date().toISOString()
      });
    }
    syncCartCount();
    syncRoleUI();
    const activeSession = getAuthSession();
    window.dispatchEvent(new CustomEvent('nevermind:cart-change', { detail: { items: getCartItems() } }));
    window.dispatchEvent(new CustomEvent('nevermind:auth-change', { detail: { session: activeSession } }));
  }

  function isValidEmailFormat(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizeEmail(value));
  }

  function loginWithCredentials(identifier, password) {
    const cleanEmail = normalizeEmail(identifier);
    const cleanPass = String(password || '');

    if (!cleanEmail || !isValidEmailFormat(cleanEmail)) {
      return { ok: false, message: 'Masukkan alamat email yang valid (contoh: user@nevermind.id).' };
    }
    if (cleanPass.length < 4) {
      return { ok: false, message: 'Password minimal 4 karakter.' };
    }

    const user = findUserByEmail(cleanEmail);
    if (!user || cleanPass !== user.password) {
      return { ok: false, message: 'Email atau password tidak sesuai.' };
    }

    const nextSession = {
      userId: user.id,
      role: user.role,
      nama: user.nama,
      name: user.nama,
      email: user.email,
      loggedInAt: new Date().toISOString()
    };
    setAuthSession(nextSession);
    return { ok: true, session: nextSession };
  }

  function registerUserAccount({ nama, email, password }) {
    const cleanName = String(nama || '').trim();
    const cleanEmail = normalizeEmail(email);
    const cleanPass = String(password || '');

    if (cleanName.length < 2) {
      return { ok: false, message: 'Masukkan nama lengkap Anda (minimal 2 karakter).' };
    }
    if (!cleanEmail || !isValidEmailFormat(cleanEmail)) {
      return { ok: false, message: 'Masukkan alamat email yang valid (contoh: nama@email.com).' };
    }
    if (cleanPass.length < 6) {
      return { ok: false, message: 'Password minimal 6 karakter.' };
    }

    const users = getUsers();
    if (users.some((u) => u.email === cleanEmail)) {
      return { ok: false, message: 'Email sudah terdaftar. Silakan gunakan tab Masuk atau email lain.' };
    }

    const newUser = {
      id: `usr-${Date.now()}-${Math.floor(100 + Math.random() * 899)}`,
      nama: cleanName,
      email: cleanEmail,
      password: cleanPass,
      role: 'USER',
      noHp: '',
      alamat: '',
      kota: '',
      kodePos: ''
    };
    users.push(newUser);
    saveUsers(users);

    const nextSession = {
      userId: newUser.id,
      role: 'USER',
      nama: newUser.nama,
      name: newUser.nama,
      email: newUser.email,
      loggedInAt: new Date().toISOString()
    };
    setAuthSession(nextSession);
    return { ok: true, session: nextSession };
  }

  function updateCurrentUserProfile({ nama, noHp, alamat, kota, kodePos }) {
    const session = getAuthSession();
    if (!session || session.role !== 'USER') {
      return { ok: false, message: 'Hanya akun User yang dapat mengubah profil pelanggan.' };
    }
    const cleanName = String(nama || '').trim();
    if (cleanName.length < 2) {
      return { ok: false, message: 'Nama lengkap minimal 2 karakter.' };
    }

    const users = getUsers();
    const idx = users.findIndex((u) => u.id === session.userId);
    if (idx < 0) {
      return { ok: false, message: 'Akun tidak ditemukan.' };
    }

    const updatedUser = {
      ...users[idx],
      nama: cleanName,
      noHp: String(noHp || '').trim(),
      alamat: String(alamat || '').trim(),
      kota: String(kota || '').trim(),
      kodePos: String(kodePos || '').trim(),
      role: 'USER'
    };
    users[idx] = updatedUser;
    saveUsers(users);
    setAuthSession({
      ...session,
      nama: updatedUser.nama,
      name: updatedUser.nama
    });
    return { ok: true, user: updatedUser };
  }

  function getCurrentUserProfile() {
    const session = getAuthSession();
    if (!session) return null;
    const user = findUserById(session.userId);
    if (!user) return null;
    const { password: _omitted, ...safeUser } = user;
    return safeUser;
  }

  function loginAsUser(email, passcode) {
    const res = loginWithCredentials(email, passcode);
    if (!res.ok || res.session?.role !== 'USER') {
      return { ok: false, message: res.message || 'Email atau password user tidak sesuai.' };
    }
    return res;
  }

  function loginAsAdmin(email, passcode) {
    const res = loginWithCredentials(email, passcode);
    if (!res.ok || res.session?.role !== 'ADMIN') {
      return { ok: false, message: res.message || 'Email atau password admin tidak sesuai.' };
    }
    return res;
  }

  function requireUserForCart(noticeMessage) {
    if (isAdmin()) {
      showToast('GUNAKAN AKUN USER UNTUK BERBELANJA');
      return false;
    }
    if (!isUser()) {
      const message = noticeMessage || 'Silakan login terlebih dahulu untuk menambahkan produk ke keranjang.';
      showToast('SILAKAN LOGIN TERLEBIH DAHULU');
      openRoleAuthDialog(message, 'login');
      return false;
    }
    return true;
  }

  function requireLoginForCart(noticeMessage) {
    return requireUserForCart(noticeMessage);
  }

  function logoutSession() {
    try { window.localStorage.removeItem(CART_ITEMS_KEY); } catch { /* noop */ }
    setAuthSession(null);
  }

  function injectSharedStyles() {
    if (document.getElementById('nevermind-shared-styles')) return;
    const style = document.createElement('style');
    style.id = 'nevermind-shared-styles';
    style.textContent = `
      .nav-menu {
        display: block !important;
        opacity: 0;
        visibility: hidden;
        pointer-events: none;
        transform: translateY(-6px);
        transition: opacity 180ms ease, transform 180ms ease, visibility 180ms ease;
      }
      .nav-menu.is-open {
        opacity: 1;
        visibility: visible;
        pointer-events: auto;
        transform: translateY(0);
      }
      .mobile-nav-panel {
        max-height: 0;
        overflow: hidden;
        opacity: 0;
        transition: max-height 260ms ease, opacity 200ms ease;
      }
      .mobile-nav-panel.is-open {
        max-height: 520px;
        opacity: 1;
        border-top: 1px solid #E5E5EA;
      }
      .mobile-nav-panel a {
        display: block;
        border-bottom: 1px solid #E5E5EA;
        padding: 15px 24px;
        font-size: 11px;
        font-weight: 700;
        letter-spacing: 0.08em;
        text-transform: uppercase;
        color: #1C1C1E;
      }
      .mobile-nav-panel a:hover { background-color: #F2F2F4; }
      #wishlist-btn.is-wishlisted { color: #dc2626; background-color: #fef2f2; }
      [data-card-wishlist].is-wishlisted { color: #dc2626; border-color: #fecaca; background-color: #fef2f2; }
      dialog:modal { overscroll-behavior: contain; }
      dialog::backdrop {
        background: rgba(28, 28, 30, 0.48);
        backdrop-filter: blur(2px);
        overflow: hidden;
        overscroll-behavior: contain;
      }
      .nm-drawer-backdrop {
        transition: opacity 260ms ease;
      }
      .nm-drawer-panel {
        transition: transform 320ms cubic-bezier(0.22, 1, 0.36, 1);
      }
      :focus-visible {
        outline: 2px solid #1C1C1E;
        outline-offset: 2px;
      }
      html, body { overflow-x: clip; }
      header { width: 100%; max-width: 100%; overflow: visible; }
      header > div:first-child { width: 100%; max-width: 100%; min-width: 0; overflow: visible; }
      header > div:first-child > div:first-child { flex-shrink: 0; }
      header > div:first-child > div:last-child { flex-shrink: 0; }
      header nav { min-width: 0; overflow: visible; }
      header nav > a, header nav > .group > button { white-space: nowrap; flex-shrink: 0; }
      #auth-role-btn, #nav-account-wrap, #nav-admin-quick, #nav-logout-btn, #wishlist-btn, #cart-toggle-btn, #orders-history-btn { flex-shrink: 0; }
      #cart-toggle-btn { position: relative; }
      #cart-count { top: 12px !important; right: 12px !important; }
      #cartDrawer, #wishlistDrawer {
        position: fixed !important;
        inset: 0 !important;
        z-index: 70 !important;
      }
      #cartDrawer aside, #wishlistDrawer aside {
        position: fixed !important;
        top: 0 !important;
        right: 0 !important;
        bottom: 0 !important;
        width: min(100vw, 28rem) !important;
        max-width: 100vw !important;
        z-index: 71 !important;
      }
      @media (min-width: 1024px) and (max-width: 1279px) {
        header > div:first-child > div:first-child { padding-left: 1.25rem !important; padding-right: 1.25rem !important; }
        header nav > a, header nav > .group > button {
          padding-left: 0.85rem !important;
          padding-right: 0.85rem !important;
          font-size: 10.5px !important;
          letter-spacing: 0.06em !important;
        }
        #auth-role-btn { padding-left: 0.875rem !important; padding-right: 0.875rem !important; }
        #wishlist-btn { width: 52px !important; }
        #cart-toggle-btn { width: 60px !important; }
      }
      @media (min-width: 1280px) and (max-width: 1439px) {
        header > div:first-child > div:first-child { padding-left: 1.5rem !important; padding-right: 1.5rem !important; }
        header nav > a, header nav > .group > button {
          padding-left: 1.1rem !important;
          padding-right: 1.1rem !important;
          font-size: 11px !important;
        }
        header > div:first-child > div:last-child > div {
          padding-left: 0.875rem !important;
          padding-right: 0.875rem !important;
        }
        header > div:first-child > div:last-child > div input { width: 7.5rem !important; }
        #auth-role-btn { padding-left: 0.9rem !important; padding-right: 0.9rem !important; }
        #wishlist-btn { width: 56px !important; }
        #cart-toggle-btn { width: 64px !important; }
      }
      @media (min-width: 1440px) {
        header > div:first-child > div:first-child { padding-left: 2rem !important; padding-right: 2rem !important; }
        header nav > a, header nav > .group > button {
          padding-left: 1.5rem !important;
          padding-right: 1.5rem !important;
        }
        header > div:first-child > div:last-child > div {
          padding-left: 1.25rem !important;
          padding-right: 1.25rem !important;
        }
        header > div:first-child > div:last-child > div input { width: 9.5rem !important; }
        #wishlist-btn { width: 62px !important; }
        #cart-toggle-btn { width: 68px !important; }
      }
      @media (max-width: 639px) {
        header > div:first-child > div:first-child { padding-left: 12px !important; padding-right: 12px !important; }
        #nav-logo-link { font-size: 13px !important; letter-spacing: 0.08em !important; white-space: nowrap !important; }
        #auth-role-btn, #nav-account-btn, #nav-admin-quick, #nav-logout-btn { width: 42px !important; padding-left: 0 !important; padding-right: 0 !important; }
        #wishlist-btn { width: 42px !important; }
        #cart-toggle-btn { width: 46px !important; }
        [data-mobile-nav-toggle] { width: 52px !important; padding-left: 6px !important; padding-right: 6px !important; font-size: 9.5px !important; white-space: nowrap !important; }
      }
      @media (max-width: 374px) {
        header > div:first-child > div:first-child { padding-left: 10px !important; padding-right: 10px !important; }
        #nav-logo-link { font-size: 11.5px !important; letter-spacing: 0.06em !important; }
        #auth-role-btn, #nav-account-btn, #nav-admin-quick, #nav-logout-btn { width: 38px !important; }
        #wishlist-btn { width: 38px !important; }
        #cart-toggle-btn { width: 42px !important; }
        [data-mobile-nav-toggle] { width: 46px !important; }
      }
      @media (prefers-reduced-motion: reduce) {
        .nav-menu, .mobile-nav-panel, .nm-drawer-backdrop, .nm-drawer-panel { transition: none !important; }
      }
    `;
    document.head.appendChild(style);
  }

  function localizeLinks() {
    document.querySelectorAll('a[href]').forEach((link) => {
      const href = link.getAttribute('href') || '';
      const id = link.id;

      if (linkTargets[id]) {
        link.setAttribute('href', linkTargets[id]);
        return;
      }

      if (href.includes('preview.superdesign.dev')) {
        if (href.includes('/katalog')) link.href = routes.katalog;
        else if (href.includes('905e0829')) link.href = routes.tentang;
        else if (href.includes('73c7d02d')) link.href = routes.kontak;
        else if (href.includes('bb40009b')) link.href = routes.produk;
        else link.href = routes.home;
      } else if (href === '/' || href === '/katalog') {
        link.href = href === '/katalog' ? routes.katalog : routes.home;
      } else if (href.startsWith('#') && href.length > 1) {
        const label = link.textContent.trim().toLowerCase();
        if (document.querySelector(href)) return;
        if (id.includes('ig') || label === 'instagram' || href.includes('instagram')) {
          link.href = 'https://www.instagram.com/';
          link.target = '_blank';
          link.rel = 'noopener noreferrer';
        } else if (id.includes('tw') || label === 'twitter' || href.includes('twitter')) {
          link.href = 'https://x.com/';
          link.target = '_blank';
          link.rel = 'noopener noreferrer';
        } else if (label === 'tiktok' || href.includes('tiktok')) {
          link.href = 'https://www.tiktok.com/';
          link.target = '_blank';
          link.rel = 'noopener noreferrer';
        } else if (href.includes('katalog') || label === 'katalog') {
          link.href = routes.katalog;
        } else if (href.includes('laris') || href.includes('paling-laris') || label === 'paling laris') {
          link.href = routes.home + '#bestsellers';
        } else if (href.includes('aksesori') || label === 'aksesori') {
          link.href = routes.katalog + '?category=aksesori';
        } else if (href.includes('jaket')) {
          link.href = routes.katalog + '?category=outerwear';
        } else if (
          href.includes('shipping') || href.includes('returns') || href.includes('pengiriman') ||
          href.includes('perawatan') || href.includes('faq') ||
          label === 'pengiriman' || label === 'retur' || label === 'faq' ||
          id.includes('privasi') || id.includes('syarat') || href.includes('privasi') || href.includes('syarat')
        ) {
          link.href = routes.kontak + '#faq';
        }
      }
    });
  }

  function showToast(message) {
    let toast = document.getElementById('navigation-toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'navigation-toast';
      toast.setAttribute('role', 'status');
      toast.setAttribute('aria-live', 'polite');
      toast.className = 'fixed bottom-6 left-1/2 z-[120] w-max max-w-[calc(100vw-2rem)] -translate-x-1/2 translate-y-4 rounded-full bg-brand-dark px-5 sm:px-7 py-3 text-center text-[10px] font-bold uppercase tracking-[0.12em] leading-snug text-white opacity-0 shadow-xl transition-all duration-300 pointer-events-none break-words';
      document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.classList.remove('opacity-0', 'translate-y-4');
    clearTimeout(toast._hideTimer);
    toast._hideTimer = setTimeout(() => toast.classList.add('opacity-0', 'translate-y-4'), 2400);
  }

  function setupDropdowns() {
    document.querySelectorAll('nav .group').forEach((dropdown) => {
      const button = dropdown.querySelector('button');
      const menu = dropdown.querySelector(':scope > div');
      if (!button || !menu) return;

      button.type = 'button';
      menu.classList.add('nav-menu');
      menu.setAttribute('aria-hidden', 'true');
      button.setAttribute('aria-expanded', 'false');
      button.setAttribute('aria-haspopup', 'true');

      const setOpen = (open) => {
        menu.classList.toggle('is-open', open);
        menu.setAttribute('aria-hidden', String(!open));
        button.setAttribute('aria-expanded', String(open));
      };

      button.addEventListener('click', (event) => {
        event.preventDefault();
        event.stopPropagation();
        const willOpen = !menu.classList.contains('is-open');
        document.querySelectorAll('.nav-menu.is-open').forEach((other) => {
          if (other !== menu) {
            other.classList.remove('is-open');
            other.setAttribute('aria-hidden', 'true');
            const otherBtn = other.parentElement.querySelector('button');
            if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
          }
        });
        setOpen(willOpen);
      });

      dropdown.addEventListener('mouseenter', () => setOpen(true));
      dropdown.addEventListener('mouseleave', () => setOpen(false));
      dropdown.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') {
          setOpen(false);
          button.focus();
        }
      });
      menu.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => setOpen(false)));
    });

    document.addEventListener('click', (event) => {
      document.querySelectorAll('.nav-menu.is-open').forEach((menu) => {
        if (!menu.parentElement.contains(event.target)) {
          menu.classList.remove('is-open');
          menu.setAttribute('aria-hidden', 'true');
          const button = menu.parentElement.querySelector('button');
          if (button) button.setAttribute('aria-expanded', 'false');
        }
      });
    });
  }

  function setupSearch() {
    const inputs = [...document.querySelectorAll('header input[placeholder*="Cari"], header input[type="search"]')];
    const isCatalog = !!document.getElementById('catalog-sort');
    const urlQuery = new URLSearchParams(window.location.search).get('q') || '';

    inputs.forEach((input) => {
      if (input.dataset.searchReady) return;
      input.dataset.searchReady = 'true';
      input.setAttribute('type', 'search');
      input.setAttribute('aria-label', 'Cari produk');
      input.setAttribute('enterkeyhint', 'search');
      input.setAttribute('autocomplete', 'off');
      if (urlQuery) input.value = urlQuery;

      const executeSearch = () => {
        const query = input.value.trim();
        if (isCatalog && typeof window.__nmApplyCatalogSearch === 'function') {
          window.__nmApplyCatalogSearch(query);
          const url = new URL(window.location.href);
          if (query) url.searchParams.set('q', query);
          else url.searchParams.delete('q');
          window.history.replaceState({}, '', url);
        } else {
          window.location.href = query
            ? `${routes.katalog}?q=${encodeURIComponent(query)}`
            : routes.katalog;
        }
      };

      input.addEventListener('keydown', (event) => {
        if (event.isComposing || event.keyCode === 229) return;
        if (event.key === 'Enter') {
          event.preventDefault();
          executeSearch();
        }
      });

      if (isCatalog) {
        input.addEventListener('input', () => {
          if (typeof window.__nmApplyCatalogSearch === 'function') {
            window.__nmApplyCatalogSearch(input.value.trim());
          }
        });
      }
    });
  }

  /* ---- Wishlist Drawer & Persistent State ---- */
  function toggleProductWishlist(productId) {
    if (!productId || !productDetails[productId]) return;
    const list = getWishlistItems();
    const index = list.indexOf(productId);
    if (index >= 0) {
      list.splice(index, 1);
      setWishlistItems(list);
      showToast('DIHAPUS DARI WISHLIST');
    } else {
      list.unshift(productId);
      setWishlistItems(list);
      showToast(`${productDetails[productId].name} DISIMPAN KE WISHLIST`);
    }
  }

  function ensureWishlistDrawer() {
    let drawer = document.getElementById('wishlistDrawer');
    if (drawer) return drawer;

    drawer = document.createElement('div');
    drawer.id = 'wishlistDrawer';
    drawer.className = 'fixed inset-0 z-[65] hidden';
    drawer.innerHTML = `
      <button type="button" data-wishlist-backdrop aria-label="Tutup wishlist" class="nm-drawer-backdrop absolute inset-0 bg-black/40 opacity-0 backdrop-blur-[2px]"></button>
      <aside class="nm-drawer-panel absolute right-0 top-0 flex h-full w-full max-w-md translate-x-full flex-col bg-white shadow-2xl" role="dialog" aria-modal="true" aria-labelledby="wishlist-drawer-title">
        <div class="flex items-center justify-between border-b border-brand-border px-6 py-5">
          <div>
            <h2 id="wishlist-drawer-title" class="font-display text-base font-extrabold uppercase tracking-widest">Wishlist Saya</h2>
            <p data-wishlist-subtitle class="mt-0.5 text-[10px] font-bold uppercase tracking-wider text-brand-muted">0 produk tersimpan</p>
          </div>
          <button type="button" data-wishlist-close aria-label="Tutup wishlist" class="flex h-10 w-10 items-center justify-center border border-brand-border text-brand-dark hover:bg-neutral-100 transition-colors">
            <iconify-icon icon="lucide:x" class="text-lg"></iconify-icon>
          </button>
        </div>
        <div class="flex-1 overflow-y-auto p-6">
          <div data-wishlist-empty class="flex h-full flex-col items-center justify-center text-center py-12">
            <iconify-icon icon="lucide:heart" class="text-4xl text-brand-border mb-4"></iconify-icon>
            <p class="text-xs font-bold uppercase tracking-widest text-brand-dark mb-2">Wishlist masih kosong</p>
            <p class="text-xs text-brand-muted max-w-[220px] mb-6 leading-relaxed">Simpan produk favorit Anda untuk ditemukan kembali dengan cepat.</p>
            <a href="${routes.katalog}" class="rounded-full bg-brand-dark px-7 py-3 text-[10px] font-bold uppercase tracking-[0.18em] text-white hover:bg-neutral-800 transition-colors">Jelajahi Katalog</a>
          </div>
          <div data-wishlist-items class="divide-y divide-brand-border"></div>
        </div>
      </aside>
    `;
    document.body.appendChild(drawer);
    drawer.querySelector('[data-wishlist-backdrop]').addEventListener('click', closeWishlistDrawer);
    drawer.querySelector('[data-wishlist-close]').addEventListener('click', closeWishlistDrawer);
    drawer.addEventListener('click', (event) => {
      const btn = event.target.closest('[data-wishlist-action]');
      if (!btn) return;
      const id = btn.dataset.productId;
      const product = productDetails[id];
      if (!product) return;
      if (btn.dataset.wishlistAction === 'remove') {
        toggleProductWishlist(id);
      } else if (btn.dataset.wishlistAction === 'move-to-cart') {
        if (!requireLoginForCart()) return;
        addProductToCart({
          id,
          name: product.name,
          price: product.price,
          image: product.image,
          color: product.color,
          size: product.defaultSize || 'M'
        }, 1);
        closeWishlistDrawer();
        openCart();
      }
    });
    return drawer;
  }

  let lastWishlistTrigger = null;

  function openWishlistDrawer() {
    closeCart(true);
    const drawer = ensureWishlistDrawer();
    const backdrop = drawer.querySelector('[data-wishlist-backdrop]');
    const panel = drawer.querySelector('aside');
    lastWishlistTrigger = document.activeElement;
    renderWishlistContents();
    drawer.classList.remove('hidden');
    requestAnimationFrame(() => {
      backdrop.classList.remove('opacity-0');
      panel.classList.remove('translate-x-full');
      drawer.querySelector('[data-wishlist-close]')?.focus();
    });
  }

  function closeWishlistDrawer(skipFocus = false) {
    const drawer = document.getElementById('wishlistDrawer');
    if (!drawer || drawer.classList.contains('hidden')) return;
    const backdrop = drawer.querySelector('[data-wishlist-backdrop]');
    const panel = drawer.querySelector('aside');
    backdrop.classList.add('opacity-0');
    panel.classList.add('translate-x-full');
    setTimeout(() => {
      drawer.classList.add('hidden');
      if (!skipFocus && lastWishlistTrigger?.focus) lastWishlistTrigger.focus();
    }, 280);
  }

  function renderWishlistContents() {
    const drawer = document.getElementById('wishlistDrawer');
    if (!drawer) return;
    const items = getWishlistItems();
    const container = drawer.querySelector('[data-wishlist-items]');
    const empty = drawer.querySelector('[data-wishlist-empty]');
    const subtitle = drawer.querySelector('[data-wishlist-subtitle]');
    if (subtitle) subtitle.textContent = `${items.length} produk tersimpan`;
    if (empty) empty.classList.toggle('hidden', items.length > 0);
    if (!container) return;
    container.replaceChildren();

    items.forEach((id) => {
      const product = productDetails[id];
      const row = document.createElement('article');
      row.className = 'flex gap-4 py-5';

      const link = document.createElement('a');
      link.href = `${routes.produk}?product=${encodeURIComponent(id)}`;
      link.className = 'shrink-0';
      const img = document.createElement('img');
      img.src = product.image;
      img.alt = product.name;
      img.className = 'h-24 w-20 bg-brand-card object-cover';
      link.appendChild(img);
      row.appendChild(link);

      const info = document.createElement('div');
      info.className = 'min-w-0 flex-1 flex flex-col justify-between';
      const titleLink = document.createElement('a');
      titleLink.href = `${routes.produk}?product=${encodeURIComponent(id)}`;
      titleLink.className = 'text-[11px] font-bold uppercase tracking-wider hover:underline break-words';
      titleLink.textContent = product.name;
      info.appendChild(titleLink);

      const meta = document.createElement('p');
      meta.className = 'mt-1 text-[10px] uppercase text-brand-muted';
      meta.textContent = `${product.category} · ${product.color}`;
      info.appendChild(meta);

      const price = document.createElement('p');
      price.className = 'mt-2 text-xs font-bold';
      price.textContent = formatPrice(product.price);
      info.appendChild(price);

      const actions = document.createElement('div');
      actions.className = 'mt-3 flex items-center gap-3';
      const addBtn = document.createElement('button');
      addBtn.type = 'button';
      addBtn.dataset.wishlistAction = 'move-to-cart';
      addBtn.dataset.productId = id;
      addBtn.className = 'rounded-full bg-brand-dark px-4 py-2 text-[9px] font-bold uppercase tracking-widest text-white hover:bg-neutral-800 transition-colors';
      addBtn.textContent = '+ Keranjang';
      actions.appendChild(addBtn);

      const removeBtn = document.createElement('button');
      removeBtn.type = 'button';
      removeBtn.dataset.wishlistAction = 'remove';
      removeBtn.dataset.productId = id;
      removeBtn.className = 'text-[10px] font-bold uppercase tracking-wider text-brand-muted underline hover:text-brand-dark';
      removeBtn.textContent = 'Hapus';
      actions.appendChild(removeBtn);

      info.appendChild(actions);
      row.appendChild(info);
      container.appendChild(row);
    });
  }

  function syncWishlistUI() {
    const items = getWishlistItems();
    const headerBtn = document.getElementById('wishlist-btn');
    if (headerBtn) {
      let badge = headerBtn.querySelector('[data-wishlist-count]');
      if (!badge) {
        headerBtn.classList.add('relative');
        badge = document.createElement('span');
        badge.dataset.wishlistCount = 'true';
        badge.className = 'absolute top-3 right-3 min-w-[16px] h-4 px-1 rounded-full bg-brand-dark text-white text-[9px] font-bold flex items-center justify-center';
        headerBtn.appendChild(badge);
      }
      badge.textContent = String(items.length);
      badge.classList.toggle('hidden', items.length === 0);
      const icon = headerBtn.querySelector('iconify-icon');
      const isCurrentDetail = window.currentProduct && items.includes(window.currentProduct.id);
      headerBtn.classList.toggle('is-wishlisted', Boolean(isCurrentDetail));
      if (icon) icon.setAttribute('icon', items.length > 0 ? 'mdi:heart' : 'lucide:heart');
      headerBtn.setAttribute('aria-label', `Wishlist (${items.length} produk)`);
    }

    document.querySelectorAll('[data-card-wishlist]').forEach((btn) => {
      const id = btn.dataset.productId;
      const active = items.includes(id);
      btn.classList.toggle('is-wishlisted', active);
      btn.setAttribute('aria-pressed', String(active));
      btn.setAttribute('aria-label', active ? 'Hapus dari wishlist' : 'Simpan ke wishlist');
      const icon = btn.querySelector('iconify-icon');
      if (icon) icon.setAttribute('icon', active ? 'mdi:heart' : 'lucide:heart');
    });

    const detailWishBtn = document.getElementById('detail-wishlist-btn');
    if (detailWishBtn && window.currentProduct) {
      const active = items.includes(window.currentProduct.id);
      detailWishBtn.setAttribute('aria-pressed', String(active));
      detailWishBtn.classList.toggle('border-red-500', active);
      detailWishBtn.classList.toggle('text-red-600', active);
      const icon = detailWishBtn.querySelector('iconify-icon');
      if (icon) icon.setAttribute('icon', active ? 'mdi:heart' : 'lucide:heart');
    }

    renderWishlistContents();
  }

  /* ---- Cart Drawer & Unified State ---- */
  function ensureCartDrawer() {
    let drawer = document.getElementById('cartDrawer');
    if (drawer && drawer.dataset.unifiedCart === 'true') return drawer;
    if (drawer) drawer.remove();

    drawer = document.createElement('div');
    drawer.id = 'cartDrawer';
    drawer.dataset.unifiedCart = 'true';
    drawer.className = 'fixed inset-0 z-[70] hidden';
    drawer.innerHTML = `
      <button type="button" data-cart-backdrop aria-label="Tutup keranjang" class="nm-drawer-backdrop absolute inset-0 bg-black/40 opacity-0 backdrop-blur-[2px]"></button>
      <aside class="nm-drawer-panel absolute right-0 top-0 flex h-full w-full max-w-md translate-x-full flex-col bg-white shadow-2xl" role="dialog" aria-modal="true" aria-labelledby="cart-drawer-title">
        <div class="flex items-center justify-between border-b border-brand-border px-6 py-5">
          <div>
            <h2 id="cart-drawer-title" class="font-display text-base font-extrabold uppercase tracking-widest">Keranjang Belanja</h2>
            <p class="mt-0.5 text-[10px] font-bold uppercase tracking-wider text-brand-muted"><span data-cart-total>0</span> produk</p>
          </div>
          <button type="button" data-cart-close aria-label="Tutup keranjang" class="flex h-10 w-10 items-center justify-center border border-brand-border text-brand-dark hover:bg-neutral-100 transition-colors">
            <iconify-icon icon="lucide:x" class="text-lg"></iconify-icon>
          </button>
        </div>

        <div data-shipping-bar-wrap class="hidden border-b border-brand-border bg-brand-card/60 px-6 py-3.5">
          <p data-shipping-bar-text class="text-[10px] font-bold uppercase tracking-wider text-brand-dark mb-2"></p>
          <div class="h-1 w-full bg-brand-border overflow-hidden">
            <div data-shipping-bar-fill class="h-full bg-brand-dark transition-all duration-300" style="width: 0%"></div>
          </div>
        </div>

        <div class="flex-1 overflow-y-auto px-6 py-4">
          <div data-cart-empty-state class="flex h-full flex-col items-center justify-center text-center py-12">
            <iconify-icon icon="lucide:shopping-bag" data-cart-empty-icon class="text-4xl text-brand-border mb-4"></iconify-icon>
            <p data-cart-message class="text-xs font-bold uppercase tracking-widest text-brand-dark mb-2">Keranjang Anda masih kosong</p>
            <p class="text-xs text-brand-muted max-w-[220px] mb-6 leading-relaxed">Temukan koleksi fungsional arsitektural terbaru kami.</p>
            <a href="${routes.katalog}" class="rounded-full bg-brand-dark px-7 py-3 text-[10px] font-bold uppercase tracking-[0.18em] text-white hover:bg-neutral-800 transition-colors">Mulai Belanja</a>
          </div>
          <div data-cart-items class="divide-y divide-brand-border"></div>
        </div>

        <div class="border-t border-brand-border bg-white px-6 py-6">
          <div class="mb-2 flex items-center justify-between text-[11px] font-semibold uppercase tracking-wider text-brand-muted">
            <span>Subtotal</span>
            <span data-cart-total-price class="text-sm font-extrabold text-brand-dark">Rp 0</span>
          </div>
          <p class="mb-5 text-[10px] text-brand-muted">Ongkos kirim &amp; voucher dihitung di halaman pembayaran.</p>
          <button type="button" data-checkout-btn class="w-full rounded-full bg-brand-dark py-4 text-[11px] font-bold uppercase tracking-[0.2em] text-white hover:bg-neutral-800 transition-colors disabled:opacity-40 disabled:cursor-not-allowed">
            Lanjut ke Pembayaran
          </button>
        </div>
      </aside>
    `;
    document.body.appendChild(drawer);
    drawer.querySelector('[data-cart-backdrop]').addEventListener('click', () => closeCart());
    drawer.querySelector('[data-cart-close]').addEventListener('click', () => closeCart());
    drawer.querySelector('[data-checkout-btn]').addEventListener('click', () => {
      if (!requireLoginForCart('Silakan login terlebih dahulu untuk melanjutkan ke pembayaran.')) return;
      if (getCartCount() < 1) {
        showToast('KERANJANG MASIH KOSONG — TAMBAHKAN PRODUK DULU');
        return;
      }
      window.location.href = routes.pembayaran;
    });
    drawer.addEventListener('click', (event) => {
      const button = event.target.closest('[data-cart-action]');
      if (!button) return;
      updateCartItem(button.dataset.productId, button.dataset.productSize || '', button.dataset.productColor || '', button.dataset.cartAction);
    });
    return drawer;
  }

  let lastCartTrigger = null;

  function openCart() {
    closeWishlistDrawer(true);
    const drawer = ensureCartDrawer();
    const backdrop = drawer.querySelector('[data-cart-backdrop]');
    const panel = drawer.querySelector('aside');
    lastCartTrigger = document.activeElement;
    syncCartCount();
    drawer.classList.remove('hidden');
    void drawer.offsetWidth;
    requestAnimationFrame(() => {
      backdrop?.classList.remove('opacity-0');
      panel?.classList.remove('translate-x-full');
      drawer.querySelector('[data-cart-close]')?.focus();
    });
  }

  function closeCart(skipFocus = false) {
    const drawer = document.getElementById('cartDrawer');
    if (!drawer || drawer.classList.contains('hidden')) return;
    const backdrop = drawer.querySelector('[data-cart-backdrop]');
    const panel = drawer.querySelector('aside');
    backdrop?.classList.add('opacity-0');
    panel?.classList.add('translate-x-full');
    setTimeout(() => {
      drawer.classList.add('hidden');
      if (!skipFocus && lastCartTrigger?.focus) lastCartTrigger.focus();
    }, 280);
  }

  window.toggleCart = () => {
    const drawer = ensureCartDrawer();
    if (drawer.classList.contains('hidden')) openCart();
    else closeCart();
  };

  function getMaxStock(productId, size) {
    const stockMap = getProductStockMap(productId);
    const stock = stockMap[size];
    return typeof stock === 'number' ? Math.max(0, stock) : 99;
  }

  function renderCartContents() {
    const drawer = document.getElementById('cartDrawer');
    if (!drawer) return;
    const itemsContainer = drawer.querySelector('[data-cart-items]');
    const emptyState = drawer.querySelector('[data-cart-empty-state]');
    const shipWrap = drawer.querySelector('[data-shipping-bar-wrap]');
    const shipText = drawer.querySelector('[data-shipping-bar-text]');
    const shipFill = drawer.querySelector('[data-shipping-bar-fill]');
    const checkoutBtn = drawer.querySelector('[data-checkout-btn]');

    const items = getCartItems();
    const totalPrice = getCartSubtotal();

    if (emptyState) emptyState.classList.toggle('hidden', items.length > 0);
    if (shipWrap) shipWrap.classList.toggle('hidden', items.length === 0);
    if (checkoutBtn) checkoutBtn.disabled = items.length === 0;

    if (items.length > 0 && shipText && shipFill) {
      const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - totalPrice);
      const pct = Math.min(100, (totalPrice / FREE_SHIPPING_THRESHOLD) * 100);
      shipFill.style.width = `${pct}%`;
      shipText.textContent = remaining === 0
        ? 'Selamat! Pesanan Anda memenuhi syarat gratis ongkir reguler.'
        : `Tambah ${formatPrice(remaining)} lagi untuk gratis ongkir reguler`;
    }

    if (itemsContainer) {
      itemsContainer.replaceChildren();
      items.forEach((item) => {
        const row = document.createElement('article');
        row.className = 'flex gap-4 py-5';

        const imgLink = document.createElement('a');
        imgLink.href = `${routes.produk}?product=${encodeURIComponent(item.id)}`;
        imgLink.className = 'shrink-0';
        const image = document.createElement('img');
        image.src = item.image;
        image.alt = item.name;
        image.className = 'h-24 w-20 bg-brand-card object-cover';
        imgLink.appendChild(image);
        row.appendChild(imgLink);

        const details = document.createElement('div');
        details.className = 'min-w-0 flex-1';

        const title = document.createElement('a');
        title.href = `${routes.produk}?product=${encodeURIComponent(item.id)}`;
        title.className = 'block text-[11px] font-bold uppercase tracking-wider hover:underline break-words';
        title.textContent = item.name;
        details.appendChild(title);

        if (item.size || item.color) {
          const variant = document.createElement('p');
          variant.className = 'mt-1 text-[10px] uppercase text-brand-muted';
          variant.textContent = [item.size && `Ukuran ${item.size}`, item.color].filter(Boolean).join(' · ');
          details.appendChild(variant);
        }

        const price = document.createElement('p');
        price.className = 'mt-2 text-xs font-bold';
        price.textContent = formatPrice(Number(item.price) * Number(item.quantity));
        details.appendChild(price);

        const controls = document.createElement('div');
        controls.className = 'mt-3 flex items-center gap-2';

        const makeActionButton = (action, label, ariaLabel, className) => {
          const button = document.createElement('button');
          button.type = 'button';
          button.dataset.cartAction = action;
          button.dataset.productId = item.id;
          button.dataset.productSize = item.size || '';
          button.dataset.productColor = item.color || '';
          button.setAttribute('aria-label', ariaLabel);
          button.className = className;
          button.textContent = label;
          return button;
        };

        controls.appendChild(makeActionButton('decrease', '−', `Kurangi jumlah ${item.name}`, 'h-9 w-9 border border-brand-border text-sm font-bold hover:border-brand-dark transition-colors'));
        const quantity = document.createElement('span');
        quantity.className = 'w-7 text-center text-xs font-bold';
        quantity.textContent = String(item.quantity);
        controls.appendChild(quantity);
        controls.appendChild(makeActionButton('increase', '+', `Tambah jumlah ${item.name}`, 'h-9 w-9 border border-brand-border text-sm font-bold hover:border-brand-dark transition-colors'));
        controls.appendChild(makeActionButton('remove', 'Hapus', `Hapus ${item.name} dari keranjang`, 'ml-auto px-2 py-2 text-[10px] font-bold uppercase tracking-wider text-brand-muted underline hover:text-brand-dark'));

        details.appendChild(controls);
        row.appendChild(details);
        itemsContainer.appendChild(row);
      });
    }

    drawer.querySelectorAll('[data-cart-total-price]').forEach((el) => {
      el.textContent = formatPrice(totalPrice);
    });
  }

  function syncCartCount() {
    const count = getCartCount();
    document.querySelectorAll('#cart-count').forEach((badge) => {
      badge.textContent = String(count);
    });
    document.querySelectorAll('[data-cart-total]').forEach((el) => {
      el.textContent = String(count);
    });
    const drawerMessage = document.querySelector('[data-cart-message]');
    if (drawerMessage && count === 0) {
      drawerMessage.textContent = 'Keranjang Anda masih kosong';
    }
    renderCartContents();
    return count;
  }

  function addProductToCart(product, quantity = 1) {
    if (!requireLoginForCart()) return 0;
    if (!product || !product.id || !product.name) return 0;
    const meta = productDetails[product.id];
    const size = product.size || meta?.defaultSize || 'M';
    const color = product.color || meta?.color || '';
    const maxStock = getMaxStock(product.id, size);
    const items = getCartItems();
    const itemQuantity = Math.max(1, Number(quantity) || 1);
    const existing = items.find((item) => item.id === product.id && (item.size || '') === size && (item.color || '') === color);

    if (existing) {
      const next = Math.min(maxStock, Number(existing.quantity) + itemQuantity);
      if (next === Number(existing.quantity) && itemQuantity > 0) {
        showToast(`STOK MAKSIMAL ${maxStock} UNIT UNTUK UKURAN ${size}`);
        return getCartCount();
      }
      existing.quantity = next;
    } else {
      items.push({
        id: String(product.id),
        name: String(product.name),
        price: Math.max(0, Number(product.price) || Number(meta?.price) || 0),
        image: String(product.image || meta?.image || ''),
        size,
        color,
        quantity: Math.min(maxStock, itemQuantity)
      });
    }

    setCartItems(items);
    showToast(`${product.name} (${size}) DITAMBAHKAN KE KERANJANG`);
    return getCartCount();
  }

  function updateCartItem(productId, size, color, action) {
    const items = getCartItems();
    const idx = items.findIndex((item) =>
      item.id === productId && (item.size || '') === size && (!color || (item.color || '') === color)
    );
    if (idx < 0) return;

    if (action === 'remove') {
      items.splice(idx, 1);
    } else if (action === 'decrease') {
      items[idx].quantity = Number(items[idx].quantity) - 1;
      if (items[idx].quantity <= 0) items.splice(idx, 1);
    } else if (action === 'increase') {
      if (!requireLoginForCart()) return;
      const maxStock = getMaxStock(productId, size);
      if (Number(items[idx].quantity) >= maxStock) {
        showToast(`STOK MAKSIMAL ${maxStock} UNIT`);
        return;
      }
      items[idx].quantity = Number(items[idx].quantity) + 1;
    }

    setCartItems(items);
  }

  window.addToCart = (quantity = 1) => addProductToCart({
    id: 'technical-jacket-01',
    name: productDetails['technical-jacket-01'].name,
    price: productDetails['technical-jacket-01'].price,
    image: productDetails['technical-jacket-01'].image,
    color: productDetails['technical-jacket-01'].color,
    size: 'M'
  }, quantity);

  window.addProductToCart = addProductToCart;

  /* ---- Product Card Links & Wishlist Icons ---- */
  function setupProductCardLinks() {
    document.querySelectorAll('[data-product-card]').forEach((card) => {
      if (card.dataset.productLinkReady) return;
      const productId = card.dataset.productId;
      if (!productId) return;

      const product = productDetails[productId];
      const name = product?.name || card.querySelector('h3')?.textContent.trim() || 'Produk';
      card.dataset.productLinkReady = 'true';
      card.setAttribute('role', 'link');
      card.setAttribute('tabindex', '0');
      card.setAttribute('aria-label', `Lihat detail ${name}`);

      // Add wishlist button on top-right of card image
      const imgWrap = card.querySelector('.relative');
      if (imgWrap && !imgWrap.querySelector('[data-card-wishlist]')) {
        const wishBtn = document.createElement('button');
        wishBtn.type = 'button';
        wishBtn.dataset.cardWishlist = 'true';
        wishBtn.dataset.productId = productId;
        wishBtn.setAttribute('aria-label', `Simpan ${name} ke wishlist`);
        wishBtn.setAttribute('aria-pressed', 'false');
        wishBtn.className = 'absolute top-3 right-3 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-brand-border bg-white/95 text-brand-dark shadow-sm hover:border-brand-dark transition-colors';
        wishBtn.innerHTML = '<iconify-icon icon="lucide:heart" class="text-[15px]"></iconify-icon>';
        wishBtn.addEventListener('click', (event) => {
          event.preventDefault();
          event.stopPropagation();
          toggleProductWishlist(productId);
        });
        imgWrap.appendChild(wishBtn);
      }

      const openDetail = () => {
        window.location.href = `${routes.produk}?product=${encodeURIComponent(productId)}`;
      };
      card.addEventListener('click', (event) => {
        if (event.target.closest('button, a, input, select, textarea')) return;
        openDetail();
      });
      card.addEventListener('keydown', (event) => {
        if (event.target !== card) return;
        if (event.key !== 'Enter' && event.key !== ' ') return;
        event.preventDefault();
        openDetail();
      });
    });
  }

  /* ---- Product Detail Page Interactive Controls ---- */
  function setupProductDetail() {
    const title = document.getElementById('product-title');
    if (!title) return;

    const paramId = new URLSearchParams(window.location.search).get('product') || 'technical-jacket-01';
    const safeId = paramId in productDetails ? paramId : 'technical-jacket-01';
    const product = productDetails[safeId];
    let selectedColor = product.color;
    let selectedSize = '';
    let selectedMaxStock = 99;

    window.currentProduct = { id: safeId, ...product };

    document.title = `${product.name} — NEVERMIND`;
    title.textContent = product.name;
    document.getElementById('product-breadcrumb')?.replaceChildren(document.createTextNode(product.name));
    document.getElementById('product-price')?.replaceChildren(document.createTextNode(formatPrice(product.price)));

    const categoryBreadcrumb = document.getElementById('product-category-breadcrumb');
    if (categoryBreadcrumb) {
      categoryBreadcrumb.textContent = product.category.toUpperCase();
      categoryBreadcrumb.href = `${routes.katalog}?category=${encodeURIComponent(product.categorySlug)}`;
    }

    const mainImage = document.getElementById('product-main-image');
    if (mainImage) {
      mainImage.src = product.image;
      mainImage.alt = product.name;
    }

    // Build interactive gallery thumbnails
    const thumbList = document.getElementById('product-thumbnails');
    if (thumbList && mainImage) {
      const gallery = product.gallery?.length ? product.gallery : [{ src: product.image, alt: product.name }];
      thumbList.replaceChildren();
      gallery.forEach((item, idx) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.setAttribute('aria-label', `Tampilkan gambar ${idx + 1}: ${item.alt}`);
        btn.setAttribute('aria-pressed', String(idx === 0));
        btn.className = `aspect-[4/5] w-16 sm:w-full shrink-0 bg-brand-card border overflow-hidden transition-colors ${idx === 0 ? 'border-brand-dark' : 'border-brand-border hover:border-brand-dark'}`;
        const img = document.createElement('img');
        img.src = item.src;
        img.alt = item.alt;
        img.className = 'w-full h-full object-cover';
        btn.appendChild(img);
        btn.addEventListener('click', () => {
          mainImage.src = item.src;
          mainImage.alt = item.alt;
          thumbList.querySelectorAll('button').forEach((b) => {
            b.classList.remove('border-brand-dark');
            b.classList.add('border-brand-border');
            b.setAttribute('aria-pressed', 'false');
          });
          btn.classList.add('border-brand-dark');
          btn.classList.remove('border-brand-border');
          btn.setAttribute('aria-pressed', 'true');
        });
        thumbList.appendChild(btn);
      });
    }

    // Color swatches
    const colorLabel = document.getElementById('product-color');
    const swatchContainer = document.getElementById('color-swatches');
    if (colorLabel) colorLabel.textContent = `PILIH WARNA: ${selectedColor.toUpperCase()}`;
    if (swatchContainer && product.swatches?.length) {
      swatchContainer.replaceChildren();
      product.swatches.forEach((swatch, idx) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.setAttribute('aria-label', `Pilih warna ${swatch.name}`);
        btn.setAttribute('aria-pressed', String(idx === 0));
        btn.style.backgroundColor = swatch.hex;
        btn.className = `h-10 w-10 rounded-full transition-transform hover:scale-105 ${idx === 0 ? 'ring-2 ring-brand-dark ring-offset-2' : 'border border-brand-border'}`;
        btn.addEventListener('click', () => {
          selectedColor = swatch.name;
          window.currentProduct.color = selectedColor;
          if (colorLabel) colorLabel.textContent = `PILIH WARNA: ${selectedColor.toUpperCase()}`;
          if (mainImage && swatch.image) {
            mainImage.src = swatch.image;
            mainImage.alt = `${product.name} - ${selectedColor}`;
          }
          swatchContainer.querySelectorAll('button').forEach((b) => {
            b.classList.remove('ring-2', 'ring-brand-dark', 'ring-offset-2');
            b.classList.add('border', 'border-brand-border');
            b.setAttribute('aria-pressed', 'false');
          });
          btn.classList.add('ring-2', 'ring-brand-dark', 'ring-offset-2');
          btn.classList.remove('border', 'border-brand-border');
          btn.setAttribute('aria-pressed', 'true');
        });
        swatchContainer.appendChild(btn);
      });
    }

    // Quantity clamping
    const qtyInput = document.getElementById('qty-input');
    const addBtn = document.getElementById('add-to-cart-btn');
    const buyNowBtn = document.getElementById('buy-now-btn');

    window.updateQty = (delta) => {
      if (!qtyInput) return;
      const current = Number.parseInt(qtyInput.value, 10) || 1;
      const next = Math.max(1, Math.min(selectedMaxStock || 1, current + delta));
      qtyInput.value = String(next);
      if (delta > 0 && current >= selectedMaxStock && selectedMaxStock > 0) {
        showToast(`STOK TERSISA ${selectedMaxStock} UNIT`);
      }
    };

    window.selectSize = (btn) => {
      document.querySelectorAll('.size-btn').forEach((b) => {
        b.classList.remove('active', 'border-brand-dark');
        b.setAttribute('aria-pressed', 'false');
      });
      btn.classList.add('active', 'border-brand-dark');
      btn.setAttribute('aria-pressed', 'true');
    };

    // Sizes
    const selector = document.getElementById('size-selector');
    const availability = document.getElementById('product-availability');
    if (selector) {
      selector.replaceChildren();
      const entries = Object.entries(getProductStockMap(safeId));
      selector.className = `grid gap-3 ${entries.length === 1 ? 'grid-cols-1' : 'grid-cols-4'}`;
      entries.forEach(([size, stock]) => {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'size-btn py-4 border border-brand-border text-[11px] font-bold uppercase tracking-widest hover:border-brand-dark transition-all';
        button.textContent = size;
        button.dataset.size = size;
        button.disabled = stock < 1;
        button.setAttribute('aria-pressed', 'false');
        if (stock < 1) {
          button.classList.add('opacity-40', 'cursor-not-allowed', 'line-through');
          button.setAttribute('aria-label', `Ukuran ${size} (stok habis)`);
        }
        button.addEventListener('click', () => {
          if (stock < 1) return;
          selectedSize = size;
          selectedMaxStock = stock;
          window.selectSize(button);
          if (qtyInput && Number(qtyInput.value) > stock) qtyInput.value = String(stock);
          if (availability) availability.textContent = `TERSEDIA · ${stock} UNIT`;
          if (addBtn) addBtn.disabled = false;
          if (buyNowBtn) buyNowBtn.disabled = false;
        });
        selector.appendChild(button);
      });

      const defaultButton = [...selector.children].find((btn) => btn.textContent === product.defaultSize && !btn.disabled)
        || [...selector.children].find((btn) => !btn.disabled);

      if (defaultButton) {
        defaultButton.click();
      } else {
        if (availability) availability.textContent = 'STOK HABIS';
        if (addBtn) {
          addBtn.disabled = true;
          addBtn.textContent = 'STOK HABIS';
        }
        if (buyNowBtn) buyNowBtn.disabled = true;
      }
    }

    // Add to Cart & Buy Now
    if (addBtn && !addBtn.dataset.detailCartReady) {
      addBtn.dataset.detailCartReady = 'true';
      addBtn.addEventListener('click', () => {
        if (!requireLoginForCart()) return;
        if (!selectedSize || selectedMaxStock < 1) {
          showToast('SILAKAN PILIH UKURAN YANG TERSEDIA');
          return;
        }
        const qty = Math.max(1, Number.parseInt(qtyInput?.value, 10) || 1);
        addProductToCart({
          id: safeId,
          name: product.name,
          price: product.price,
          image: mainImage?.src || product.image,
          size: selectedSize,
          color: selectedColor
        }, qty);
        const origText = addBtn.textContent;
        addBtn.textContent = 'BERHASIL DITAMBAHKAN';
        addBtn.classList.add('bg-emerald-700');
        setTimeout(() => {
          addBtn.textContent = origText;
          addBtn.classList.remove('bg-emerald-700');
        }, 1600);
      });
    }

    if (buyNowBtn && !buyNowBtn.dataset.detailBuyReady) {
      buyNowBtn.dataset.detailBuyReady = 'true';
      buyNowBtn.addEventListener('click', () => {
        if (!requireLoginForCart('Silakan login terlebih dahulu untuk membeli produk.')) return;
        if (!selectedSize || selectedMaxStock < 1) {
          showToast('SILAKAN PILIH UKURAN YANG TERSEDIA');
          return;
        }
        const qty = Math.max(1, Number.parseInt(qtyInput?.value, 10) || 1);
        addProductToCart({
          id: safeId,
          name: product.name,
          price: product.price,
          image: mainImage?.src || product.image,
          size: selectedSize,
          color: selectedColor
        }, qty);
        window.location.href = routes.pembayaran;
      });
    }

    // Product detail wishlist toggle button
    const detailWishBtn = document.getElementById('detail-wishlist-btn');
    if (detailWishBtn && !detailWishBtn.dataset.ready) {
      detailWishBtn.dataset.ready = 'true';
      detailWishBtn.addEventListener('click', () => toggleProductWishlist(safeId));
    }

    // Size Guide Modal (<dialog>)
    const sizeGuideBtn = document.getElementById('size-guide-btn');
    const sizeGuideDialog = document.getElementById('size-guide-dialog');
    if (sizeGuideBtn && sizeGuideDialog) {
      sizeGuideBtn.addEventListener('click', () => sizeGuideDialog.showModal());
      enableDialogLightDismiss(sizeGuideDialog);
    }

    // Accordions
    document.querySelectorAll('[data-accordion-toggle]').forEach((btn) => {
      if (btn.dataset.accordionReady) return;
      btn.dataset.accordionReady = 'true';
      btn.addEventListener('click', () => {
        const panel = document.getElementById(btn.getAttribute('aria-controls'));
        const icon = btn.querySelector('iconify-icon');
        const expanded = btn.getAttribute('aria-expanded') === 'true';
        btn.setAttribute('aria-expanded', String(!expanded));
        if (panel) panel.classList.toggle('hidden', expanded);
        if (icon) icon.classList.toggle('rotate-180', !expanded);
      });
    });

    syncWishlistUI();
  }

  function enableDialogLightDismiss(dialog) {
    if (!dialog || 'closedBy' in HTMLDialogElement.prototype) return;
    const isOutside = (e) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    let downOutside = false;
    dialog.addEventListener('pointerdown', (e) => { downOutside = isOutside(e); });
    dialog.addEventListener('pointerup', (e) => { if (downOutside && isOutside(e)) dialog.close(); });
  }

  /* ---- Lookbook Rail ---- */
  function setupLookbookRail() {
    const rail = document.getElementById('lookbook-rail');
    if (!rail) return;

    const scrollRail = (direction) => {
      const firstCard = rail.firstElementChild;
      const gap = Number.parseFloat(getComputedStyle(rail).columnGap) || 0;
      const distance = firstCard ? firstCard.getBoundingClientRect().width + gap : rail.clientWidth * 0.8;
      rail.scrollBy({ left: direction * distance, behavior: 'smooth' });
    };
    document.getElementById('rail-left')?.addEventListener('click', () => scrollRail(-1));
    document.getElementById('rail-right')?.addEventListener('click', () => scrollRail(1));

    const progress = document.getElementById('rail-progress');
    if (progress) {
      const updateProgress = () => {
        const maxScroll = rail.scrollWidth - rail.clientWidth;
        const ratio = maxScroll > 0 ? rail.scrollLeft / maxScroll : 0;
        progress.style.width = `${Math.max(25, ratio * 100)}%`;
      };
      rail.addEventListener('scroll', updateProgress, { passive: true });
      window.addEventListener('resize', updateProgress);
      updateProgress();
    }
  }

  /* ---- Catalog Filter, Search & Sort ---- */
  function setupCatalogControls() {
    const cards = [...document.querySelectorAll('[data-product-card]')];
    const filters = [...document.querySelectorAll('[data-category-filter]')];
    const sort = document.getElementById('catalog-sort');
    const total = document.querySelector('[data-catalog-count]');
    const emptyState = document.getElementById('catalog-empty-state');
    const searchBanner = document.getElementById('catalog-search-banner');
    const searchQueryText = document.getElementById('catalog-search-query');
    const resetBtn = document.getElementById('catalog-reset-btn');
    if (!cards.length || !sort) return;

    cards.forEach((card, index) => {
      card.dataset.catalogOrder = String(index);
      if (!card.dataset.popularity) card.dataset.popularity = String(cards.length - index);
    });

    const params = new URLSearchParams(window.location.search);
    const paramCat = (params.get('category') || 'all').toLowerCase();
    let activeCategory = filters.some((f) => f.dataset.categoryFilter === paramCat) ? paramCat : 'all';
    let activeQuery = (params.get('q') || '').trim();

    const setActiveFilterButton = (cat) => {
      filters.forEach((filter) => {
        const active = filter.dataset.categoryFilter === cat;
        filter.setAttribute('aria-pressed', String(active));
        filter.classList.toggle('bg-brand-dark', active);
        filter.classList.toggle('text-white', active);
        filter.classList.toggle('border-brand-border', !active);
        filter.classList.toggle('text-brand-dark', !active);
      });
    };

    const applyFilters = () => {
      const q = activeQuery.toLowerCase();
      let visibleCount = 0;

      cards.forEach((card) => {
        const catMatch = activeCategory === 'all' || card.dataset.category === activeCategory;
        const name = (card.querySelector('h3')?.textContent || '').toLowerCase();
        const desc = (card.querySelector('p')?.textContent || '').toLowerCase();
        const color = (card.dataset.productColor || '').toLowerCase();
        const queryMatch = !q || name.includes(q) || desc.includes(q) || color.includes(q) || (card.dataset.category || '').includes(q);
        const visible = catMatch && queryMatch;
        card.hidden = !visible;
        if (visible) visibleCount += 1;
      });

      if (total) total.textContent = String(visibleCount);
      if (emptyState) emptyState.classList.toggle('hidden', visibleCount > 0);
      if (searchBanner && searchQueryText) {
        searchBanner.classList.toggle('hidden', !activeQuery && activeCategory === 'all');
        const parts = [];
        if (activeCategory !== 'all') parts.push(`Kategori: ${activeCategory.toUpperCase()}`);
        if (activeQuery) parts.push(`Pencarian: "${activeQuery}"`);
        searchQueryText.textContent = parts.join(' · ');
      }
      setActiveFilterButton(activeCategory);
    };

    window.__nmApplyCatalogSearch = (query) => {
      activeQuery = query;
      applyFilters();
    };

    filters.forEach((button) => {
      button.addEventListener('click', () => {
        activeCategory = button.dataset.categoryFilter;
        applyFilters();
        const url = new URL(window.location.href);
        if (activeCategory !== 'all') url.searchParams.set('category', activeCategory);
        else url.searchParams.delete('category');
        window.history.replaceState({}, '', url);
      });
    });

    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        activeCategory = 'all';
        activeQuery = '';
        document.querySelectorAll('header input[type="search"]').forEach((i) => { i.value = ''; });
        const url = new URL(window.location.href);
        url.searchParams.delete('category');
        url.searchParams.delete('q');
        window.history.replaceState({}, '', url);
        applyFilters();
      });
    }

    sort.addEventListener('change', () => {
      const compare = {
        newest: (a, b) => Number(a.dataset.catalogOrder) - Number(b.dataset.catalogOrder),
        popular: (a, b) => Number(b.dataset.popularity || 0) - Number(a.dataset.popularity || 0) || Number(a.dataset.catalogOrder) - Number(b.dataset.catalogOrder),
        'price-asc': (a, b) => Number(a.dataset.productPrice) - Number(b.dataset.productPrice),
        'price-desc': (a, b) => Number(b.dataset.productPrice) - Number(a.dataset.productPrice)
      }[sort.value] || ((a, b) => Number(a.dataset.catalogOrder) - Number(b.dataset.catalogOrder));
      cards.sort(compare).forEach((card) => card.parentElement.appendChild(card));
    });

    applyFilters();
  }

  /* ---- Header Actions ---- */
  function setupHeaderActions() {
    const wishlist = document.getElementById('wishlist-btn');
    if (wishlist && !wishlist.dataset.wishlistBound) {
      wishlist.dataset.wishlistBound = 'true';
      wishlist.removeAttribute('onclick');
      wishlist.addEventListener('click', (event) => {
        event.preventDefault();
        openWishlistDrawer();
      });
    }

    const cart = document.getElementById('cart-toggle-btn');
    if (cart && !cart.dataset.cartDrawerReady) {
      cart.dataset.cartDrawerReady = 'true';
      cart.removeAttribute('onclick');
      cart.addEventListener('click', (event) => {
        event.preventDefault();
        openCart();
      });
    }

    document.querySelectorAll('button').forEach((button) => {
      const label = button.textContent.trim().toUpperCase();
      if (!label.includes('TAMBAH KE KERANJANG') || button.id === 'add-to-cart-btn' || button.dataset.cartHandler) return;
      button.type = 'button';
      button.dataset.cartHandler = 'shared';
      button.onclick = null;
      button.addEventListener('click', (event) => {
        event.preventDefault();
        event.stopPropagation();
        const card = button.closest('[data-product-card]');
        if (card) {
          const productId = card.dataset.productId;
          const meta = productDetails[productId];
          addProductToCart({
            id: productId,
            name: card.querySelector('h3')?.textContent.trim() || meta?.name || 'Produk',
            price: card.dataset.productPrice || meta?.price,
            image: card.querySelector('img')?.src || meta?.image || '',
            color: card.dataset.productColor || meta?.color || '',
            size: card.dataset.productSize || meta?.defaultSize || 'M'
          }, 1);
        } else {
          showToast('DATA PRODUK TIDAK TERSEDIA');
        }
      });
    });

    ensureCartDrawer();
    syncCartCount();
    syncWishlistUI();
  }

  /* ---- Role Auth Modal (Login / Daftar) & Account Profile Modal ---- */
  function isCurrentAdminPage() {
    const file = window.location.pathname.split('/').pop() || '';
    return file === routes.admin || document.body.dataset.page === 'admin';
  }

  function makeStatusMeta(status) {
    const key = String(status || 'MENUNGGU').toUpperCase();
    return {
      MENUNGGU: { label: 'Menunggu', cls: 'border border-amber-200 bg-amber-50 text-amber-800', dot: 'bg-amber-600' },
      DIPROSES: { label: 'Diproses', cls: 'border border-neutral-300 bg-neutral-100 text-brand-dark', dot: 'bg-brand-dark' },
      DIKIRIM: { label: 'Dikirim', cls: 'border border-sky-200 bg-sky-50 text-sky-800', dot: 'bg-sky-600' },
      SELESAI: { label: 'Selesai', cls: 'border border-emerald-200 bg-emerald-50 text-emerald-800', dot: 'bg-emerald-600' }
    }[key] || { label: 'Menunggu', cls: 'border border-amber-200 bg-amber-50 text-amber-800', dot: 'bg-amber-600' };
  }

  function formatOrderDate(iso) {
    try {
      return new Date(iso).toLocaleDateString('id-ID', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      });
    } catch {
      return '-';
    }
  }

  function switchAuthDialogTab(dialog, tab) {
    const isRegister = tab === 'register';
    const loginTab = dialog.querySelector('[data-auth-tab="login"]');
    const regTab = dialog.querySelector('[data-auth-tab="register"]');
    const loginForm = dialog.querySelector('[data-auth-form]');
    const regForm = dialog.querySelector('[data-register-form]');
    const titleEl = dialog.querySelector('#role-auth-title');
    const errEl = dialog.querySelector('[data-auth-error]');
    const regErrEl = dialog.querySelector('[data-register-error]');

    if (loginTab && regTab) {
      loginTab.setAttribute('aria-selected', String(!isRegister));
      regTab.setAttribute('aria-selected', String(isRegister));
      loginTab.className = !isRegister
        ? 'flex-1 border-b-2 border-brand-dark py-3 text-[11px] font-extrabold uppercase tracking-[0.16em] text-brand-dark transition-colors'
        : 'flex-1 border-b-2 border-transparent py-3 text-[11px] font-bold uppercase tracking-[0.16em] text-brand-muted hover:text-brand-dark transition-colors';
      regTab.className = isRegister
        ? 'flex-1 border-b-2 border-brand-dark py-3 text-[11px] font-extrabold uppercase tracking-[0.16em] text-brand-dark transition-colors'
        : 'flex-1 border-b-2 border-transparent py-3 text-[11px] font-bold uppercase tracking-[0.16em] text-brand-muted hover:text-brand-dark transition-colors';
    }
    if (loginForm) loginForm.classList.toggle('hidden', isRegister);
    if (regForm) regForm.classList.toggle('hidden', !isRegister);
    if (titleEl) titleEl.textContent = isRegister ? 'Daftar Akun' : 'Masuk Akun';
    if (errEl) errEl.classList.add('hidden');
    if (regErrEl) regErrEl.classList.add('hidden');
  }

  function ensureRoleAuthDialog() {
    let dialog = document.getElementById('role-auth-dialog');
    if (dialog) return dialog;

    dialog = document.createElement('dialog');
    dialog.id = 'role-auth-dialog';
    dialog.setAttribute('closedby', 'any');
    dialog.setAttribute('aria-labelledby', 'role-auth-title');
    dialog.className = 'w-[min(92vw,440px)] max-h-[90vh] overflow-y-auto p-0 border border-brand-dark bg-white text-brand-dark shadow-2xl';
    dialog.innerHTML = `
      <div class="flex items-start justify-between border-b border-brand-border px-6 py-5">
        <div>
          <p class="text-[9px] font-extrabold uppercase tracking-[0.28em] text-brand-muted">Identitas Pengguna</p>
          <h2 id="role-auth-title" class="mt-1 font-display text-lg font-extrabold uppercase tracking-wider text-brand-dark">Masuk Akun</h2>
        </div>
        <form method="dialog">
          <button type="submit" aria-label="Tutup dialog akun" class="flex h-10 w-10 items-center justify-center border border-brand-border text-brand-dark hover:bg-neutral-100 transition-colors">
            <iconify-icon icon="lucide:x" class="text-lg"></iconify-icon>
          </button>
        </form>
      </div>

      <div class="flex border-b border-brand-border px-6" role="tablist" aria-label="Pilihan masuk atau daftar">
        <button type="button" role="tab" data-auth-tab="login" aria-selected="true" class="flex-1 border-b-2 border-brand-dark py-3 text-[11px] font-extrabold uppercase tracking-[0.16em] text-brand-dark transition-colors">
          Masuk
        </button>
        <button type="button" role="tab" data-auth-tab="register" aria-selected="false" class="flex-1 border-b-2 border-transparent py-3 text-[11px] font-bold uppercase tracking-[0.16em] text-brand-muted hover:text-brand-dark transition-colors">
          Daftar
        </button>
      </div>

      <p data-auth-notice role="status" class="hidden mx-6 mt-5 border border-brand-border bg-brand-card px-3.5 py-2.5 text-xs font-medium text-brand-dark leading-relaxed"></p>

      <form data-auth-form class="p-6 space-y-4" novalidate>
        <div>
          <label for="auth-identity-input" class="block text-[10px] font-bold uppercase tracking-[0.16em] text-brand-dark mb-1.5">Email</label>
          <input id="auth-identity-input" type="email" autocomplete="username" placeholder="nama@email.com" required class="w-full border border-brand-border bg-white px-4 py-3 text-sm text-brand-dark focus:border-brand-dark focus:outline-none">
        </div>
        <div>
          <label for="auth-password-input" class="block text-[10px] font-bold uppercase tracking-[0.16em] text-brand-dark mb-1.5">Password</label>
          <div class="relative">
            <input id="auth-password-input" type="password" autocomplete="current-password" placeholder="Masukkan password" required class="w-full border border-brand-border bg-white px-4 py-3 pr-11 text-sm text-brand-dark focus:border-brand-dark focus:outline-none">
            <button type="button" data-auth-toggle-pass aria-label="Tampilkan password" class="absolute inset-y-0 right-0 flex w-11 items-center justify-center text-brand-muted hover:text-brand-dark">
              <iconify-icon icon="lucide:eye" class="text-base"></iconify-icon>
            </button>
          </div>
        </div>
        <p data-auth-error role="alert" class="hidden border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700 leading-relaxed"></p>
        <button type="submit" class="w-full rounded-full bg-brand-dark py-3.5 text-[11px] font-bold uppercase tracking-[0.2em] text-white hover:bg-neutral-800 transition-colors">
          Masuk
        </button>
      </form>

      <form data-register-form class="hidden p-6 space-y-4" novalidate>
        <div>
          <label for="reg-name-input" class="block text-[10px] font-bold uppercase tracking-[0.16em] text-brand-dark mb-1.5">Nama Lengkap</label>
          <input id="reg-name-input" type="text" autocomplete="name" placeholder="Nama lengkap Anda" required class="w-full border border-brand-border bg-white px-4 py-3 text-sm text-brand-dark focus:border-brand-dark focus:outline-none">
        </div>
        <div>
          <label for="reg-email-input" class="block text-[10px] font-bold uppercase tracking-[0.16em] text-brand-dark mb-1.5">Email</label>
          <input id="reg-email-input" type="email" autocomplete="email" placeholder="nama@email.com" required class="w-full border border-brand-border bg-white px-4 py-3 text-sm text-brand-dark focus:border-brand-dark focus:outline-none">
        </div>
        <div>
          <label for="reg-password-input" class="block text-[10px] font-bold uppercase tracking-[0.16em] text-brand-dark mb-1.5">Password</label>
          <div class="relative">
            <input id="reg-password-input" type="password" autocomplete="new-password" placeholder="Minimal 6 karakter" required class="w-full border border-brand-border bg-white px-4 py-3 pr-11 text-sm text-brand-dark focus:border-brand-dark focus:outline-none">
            <button type="button" data-reg-toggle-pass aria-label="Tampilkan password" class="absolute inset-y-0 right-0 flex w-11 items-center justify-center text-brand-muted hover:text-brand-dark">
              <iconify-icon icon="lucide:eye" class="text-base"></iconify-icon>
            </button>
          </div>
        </div>
        <p data-register-error role="alert" class="hidden border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700 leading-relaxed"></p>
        <button type="submit" class="w-full rounded-full bg-brand-dark py-3.5 text-[11px] font-bold uppercase tracking-[0.2em] text-white hover:bg-neutral-800 transition-colors">
          Buat Akun
        </button>
      </form>
    `;
    document.body.appendChild(dialog);
    enableDialogLightDismiss(dialog);

    const loginForm = dialog.querySelector('[data-auth-form]');
    const regForm = dialog.querySelector('[data-register-form]');
    const emailInput = dialog.querySelector('#auth-identity-input');
    const passInput = dialog.querySelector('#auth-password-input');
    const errEl = dialog.querySelector('[data-auth-error]');
    const regNameInput = dialog.querySelector('#reg-name-input');
    const regEmailInput = dialog.querySelector('#reg-email-input');
    const regPassInput = dialog.querySelector('#reg-password-input');
    const regErrEl = dialog.querySelector('[data-register-error]');
    const noticeEl = dialog.querySelector('[data-auth-notice]');

    const bindPasswordToggle = (btnSel, input) => {
      const btn = dialog.querySelector(btnSel);
      if (!btn || !input) return;
      btn.addEventListener('click', () => {
        const showing = input.type === 'text';
        input.type = showing ? 'password' : 'text';
        btn.setAttribute('aria-label', showing ? 'Tampilkan password' : 'Sembunyikan password');
        btn.querySelector('iconify-icon')?.setAttribute('icon', showing ? 'lucide:eye' : 'lucide:eye-off');
      });
    };
    bindPasswordToggle('[data-auth-toggle-pass]', passInput);
    bindPasswordToggle('[data-reg-toggle-pass]', regPassInput);

    dialog.querySelectorAll('[data-auth-tab]').forEach((tabBtn) => {
      tabBtn.addEventListener('click', () => switchAuthDialogTab(dialog, tabBtn.dataset.authTab));
    });

    [emailInput, passInput].forEach((input) => {
      input.addEventListener('input', () => errEl.classList.add('hidden'));
    });
    [regNameInput, regEmailInput, regPassInput].forEach((input) => {
      input.addEventListener('input', () => regErrEl.classList.add('hidden'));
    });

    loginForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const res = loginWithCredentials(emailInput.value, passInput.value);
      if (!res.ok) {
        errEl.textContent = res.message;
        errEl.classList.remove('hidden');
        return;
      }
      errEl.classList.add('hidden');
      noticeEl.classList.add('hidden');
      passInput.value = '';
      passInput.type = 'password';
      dialog.close();
      if (res.session.role === 'ADMIN') {
        showToast('MASUK SEBAGAI ADMIN');
        if (!isCurrentAdminPage()) {
          window.location.href = routes.admin;
        }
      } else {
        showToast(`SELAMAT DATANG, ${res.session.nama.toUpperCase()}`);
        if (isCurrentAdminPage()) {
          window.location.href = `${routes.home}?denied=admin`;
        }
      }
    });

    regForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const res = registerUserAccount({
        nama: regNameInput.value,
        email: regEmailInput.value,
        password: regPassInput.value
      });
      if (!res.ok) {
        regErrEl.textContent = res.message;
        regErrEl.classList.remove('hidden');
        return;
      }
      regErrEl.classList.add('hidden');
      noticeEl.classList.add('hidden');
      regNameInput.value = '';
      regEmailInput.value = '';
      regPassInput.value = '';
      regPassInput.type = 'password';
      dialog.close();
      showToast('PENDAFTARAN BERHASIL');
      if (isCurrentAdminPage()) {
        window.location.href = `${routes.home}?denied=admin`;
      }
    });

    return dialog;
  }

  function openRoleAuthDialog(noticeMessage = '', initialTab = 'login') {
    closeCart(true);
    closeWishlistDrawer(true);
    const dialog = ensureRoleAuthDialog();
    switchAuthDialogTab(dialog, initialTab);
    const errEl = dialog.querySelector('[data-auth-error]');
    const regErrEl = dialog.querySelector('[data-register-error]');
    const noticeEl = dialog.querySelector('[data-auth-notice]');
    if (errEl) errEl.classList.add('hidden');
    if (regErrEl) regErrEl.classList.add('hidden');
    if (noticeEl) {
      if (noticeMessage) {
        noticeEl.textContent = noticeMessage;
        noticeEl.classList.remove('hidden');
      } else {
        noticeEl.textContent = '';
        noticeEl.classList.add('hidden');
      }
    }
    if (!dialog.open) dialog.showModal();
  }

  /* ---- Account Profile & Order Detail Modal ---- */
  let activeProfileTab = 'profile';
  let activeDetailOrderId = null;

  function ensureAccountDialog() {
    let dialog = document.getElementById('account-profile-dialog');
    if (dialog) return dialog;

    dialog = document.createElement('dialog');
    dialog.id = 'account-profile-dialog';
    dialog.setAttribute('closedby', 'any');
    dialog.setAttribute('aria-labelledby', 'account-dialog-title');
    dialog.className = 'w-[min(94vw,680px)] max-h-[90vh] overflow-y-auto p-0 border border-brand-dark bg-white text-brand-dark shadow-2xl';
    dialog.innerHTML = `
      <div class="sticky top-0 z-10 flex items-start justify-between border-b border-brand-border bg-white px-5 sm:px-6 py-4">
        <div class="min-w-0">
          <p class="text-[9px] font-extrabold uppercase tracking-[0.26em] text-brand-muted">Akun Pelanggan</p>
          <h2 id="account-dialog-title" class="mt-0.5 font-display text-lg font-extrabold uppercase tracking-wider text-brand-dark break-words">Profil Saya</h2>
        </div>
        <form method="dialog" class="shrink-0">
          <button type="submit" aria-label="Tutup profil akun" class="flex h-10 w-10 items-center justify-center border border-brand-border text-brand-dark hover:bg-neutral-100 transition-colors">
            <iconify-icon icon="lucide:x" class="text-lg"></iconify-icon>
          </button>
        </form>
      </div>

      <div class="flex border-b border-brand-border px-5 sm:px-6 bg-white" role="tablist" aria-label="Menu akun pelanggan">
        <button type="button" role="tab" data-account-tab="profile" aria-selected="true" class="flex-1 sm:flex-none sm:px-6 border-b-2 border-brand-dark py-3.5 text-[11px] font-extrabold uppercase tracking-[0.14em] text-brand-dark transition-colors">
          Data Diri
        </button>
        <button type="button" role="tab" data-account-tab="orders" aria-selected="false" class="flex-1 sm:flex-none sm:px-6 border-b-2 border-transparent py-3.5 text-[11px] font-bold uppercase tracking-[0.14em] text-brand-muted hover:text-brand-dark transition-colors">
          Riwayat Pesanan
        </button>
      </div>

      <div class="p-5 sm:p-6">
        <form data-profile-form class="space-y-4" novalidate>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div class="sm:col-span-2">
              <label for="profile-email-display" class="block text-[10px] font-bold uppercase tracking-[0.14em] text-brand-muted mb-1.5">Email Akun</label>
              <input id="profile-email-display" type="email" readonly class="w-full border border-brand-border bg-brand-card px-4 py-3 text-sm text-brand-muted focus:outline-none">
            </div>
            <div>
              <label for="profile-name-input" class="block text-[10px] font-bold uppercase tracking-[0.14em] text-brand-dark mb-1.5">Nama Lengkap</label>
              <input id="profile-name-input" type="text" required class="w-full border border-brand-border bg-white px-4 py-3 text-sm text-brand-dark focus:border-brand-dark focus:outline-none">
            </div>
            <div>
              <label for="profile-phone-input" class="block text-[10px] font-bold uppercase tracking-[0.14em] text-brand-dark mb-1.5">No. HP</label>
              <input id="profile-phone-input" type="tel" placeholder="08xxxxxxxxxx" class="w-full border border-brand-border bg-white px-4 py-3 text-sm text-brand-dark focus:border-brand-dark focus:outline-none">
            </div>
            <div class="sm:col-span-2">
              <label for="profile-address-input" class="block text-[10px] font-bold uppercase tracking-[0.14em] text-brand-dark mb-1.5">Alamat Pengiriman</label>
              <textarea id="profile-address-input" rows="3" placeholder="Nama jalan, nomor rumah, kecamatan" class="w-full border border-brand-border bg-white px-4 py-3 text-sm text-brand-dark focus:border-brand-dark focus:outline-none resize-y"></textarea>
            </div>
            <div>
              <label for="profile-city-input" class="block text-[10px] font-bold uppercase tracking-[0.14em] text-brand-dark mb-1.5">Kota / Kabupaten</label>
              <input id="profile-city-input" type="text" placeholder="Contoh: Surabaya" class="w-full border border-brand-border bg-white px-4 py-3 text-sm text-brand-dark focus:border-brand-dark focus:outline-none">
            </div>
            <div>
              <label for="profile-postal-input" class="block text-[10px] font-bold uppercase tracking-[0.14em] text-brand-dark mb-1.5">Kode Pos</label>
              <input id="profile-postal-input" type="text" placeholder="60286" class="w-full border border-brand-border bg-white px-4 py-3 text-sm text-brand-dark focus:border-brand-dark focus:outline-none">
            </div>
          </div>
          <p data-profile-msg role="status" class="hidden border border-emerald-200 bg-emerald-50 px-3.5 py-2.5 text-xs font-medium text-emerald-800"></p>
          <p data-profile-err role="alert" class="hidden border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700"></p>
          <div class="flex flex-wrap items-center justify-between gap-3 pt-2">
            <button type="submit" class="rounded-full bg-brand-dark px-7 py-3 text-[11px] font-bold uppercase tracking-[0.18em] text-white hover:bg-neutral-800 transition-colors">
              Simpan Profil
            </button>
            <button type="button" data-profile-logout class="rounded-full border border-brand-border px-6 py-3 text-[10px] font-bold uppercase tracking-[0.16em] text-brand-dark hover:border-brand-dark transition-colors">
              Logout
            </button>
          </div>
        </form>

        <div data-orders-panel class="hidden space-y-4">
          <div data-orders-list class="space-y-3"></div>
          <div data-order-detail class="hidden space-y-4"></div>
        </div>
      </div>
    `;
    document.body.appendChild(dialog);
    enableDialogLightDismiss(dialog);

    dialog.querySelectorAll('[data-account-tab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeDetailOrderId = null;
        renderAccountDialog(btn.dataset.accountTab);
      });
    });

    dialog.querySelector('[data-profile-form]').addEventListener('submit', (event) => {
      event.preventDefault();
      const msgEl = dialog.querySelector('[data-profile-msg]');
      const errEl = dialog.querySelector('[data-profile-err]');
      msgEl.classList.add('hidden');
      errEl.classList.add('hidden');
      const res = updateCurrentUserProfile({
        nama: dialog.querySelector('#profile-name-input').value,
        noHp: dialog.querySelector('#profile-phone-input').value,
        alamat: dialog.querySelector('#profile-address-input').value,
        kota: dialog.querySelector('#profile-city-input').value,
        kodePos: dialog.querySelector('#profile-postal-input').value
      });
      if (!res.ok) {
        errEl.textContent = res.message;
        errEl.classList.remove('hidden');
        return;
      }
      msgEl.textContent = 'Data profil berhasil disimpan. Pesanan lama tetap menggunakan alamat saat checkout.';
      msgEl.classList.remove('hidden');
      showToast('PROFIL BERHASIL DISIMPAN');
    });

    dialog.querySelector('[data-profile-logout]').addEventListener('click', () => {
      logoutSession();
      dialog.close();
      showToast('BERHASIL KELUAR');
      if (isCurrentAdminPage()) window.location.href = routes.home;
    });

    return dialog;
  }

  function renderOrderDetailInto(container, order, onBack) {
    container.replaceChildren();
    const backBtn = document.createElement('button');
    backBtn.type = 'button';
    backBtn.className = 'inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-brand-muted hover:text-brand-dark transition-colors';
    const backIcon = document.createElement('iconify-icon');
    backIcon.setAttribute('icon', 'lucide:arrow-left');
    backIcon.className = 'text-sm';
    backBtn.append(backIcon, document.createTextNode('Kembali ke Riwayat'));
    backBtn.addEventListener('click', onBack);
    container.appendChild(backBtn);

    const statusMeta = makeStatusMeta(order.orderStatus);
    const headerCard = document.createElement('div');
    headerCard.className = 'border border-brand-border bg-brand-card/50 p-4 space-y-3';
    const topRow = document.createElement('div');
    topRow.className = 'flex flex-wrap items-start justify-between gap-2';
    const left = document.createElement('div');
    const idP = document.createElement('p');
    idP.className = 'font-mono text-sm font-extrabold text-brand-dark break-all';
    idP.textContent = order.idPesanan || order.id;
    const dateP = document.createElement('p');
    dateP.className = 'text-[11px] text-brand-muted mt-0.5';
    dateP.textContent = formatOrderDate(order.tanggalPesan || order.createdAt);
    left.append(idP, dateP);
    const badge = document.createElement('span');
    badge.className = `inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[9px] font-extrabold uppercase tracking-[0.14em] ${statusMeta.cls}`;
    const dot = document.createElement('span');
    dot.className = `h-1.5 w-1.5 rounded-full ${statusMeta.dot}`;
    badge.append(dot, document.createTextNode(statusMeta.label));
    topRow.append(left, badge);
    headerCard.appendChild(topRow);

    // 4-step status progress
    const curIdx = ORDER_STATUSES.indexOf(order.orderStatus);
    const track = document.createElement('div');
    track.className = 'grid grid-cols-2 sm:grid-cols-4 gap-2 pt-2 border-t border-brand-border';
    ORDER_STATUSES.forEach((st, idx) => {
      const done = idx <= curIdx;
      const step = document.createElement('div');
      step.className = done
        ? 'rounded-lg border border-brand-dark bg-brand-dark px-2.5 py-2 text-center text-[9px] font-extrabold uppercase tracking-[0.12em] text-white'
        : 'rounded-lg border border-brand-border bg-white px-2.5 py-2 text-center text-[9px] font-bold uppercase tracking-[0.12em] text-brand-muted';
      step.textContent = makeStatusMeta(st).label;
      track.appendChild(step);
    });
    headerCard.appendChild(track);

    if (order.noResi) {
      const resiRow = document.createElement('div');
      resiRow.className = 'pt-2 border-t border-brand-border flex flex-wrap items-center justify-between gap-2 text-xs';
      const rLabel = document.createElement('span');
      rLabel.className = 'text-[10px] font-bold uppercase tracking-[0.14em] text-brand-muted';
      rLabel.textContent = 'Nomor Resi';
      const rVal = document.createElement('span');
      rVal.className = 'font-mono font-extrabold text-brand-dark break-all';
      rVal.textContent = order.noResi;
      resiRow.append(rLabel, rVal);
      headerCard.appendChild(resiRow);
    }
    container.appendChild(headerCard);

    // Items snapshot
    const itemsWrap = document.createElement('div');
    itemsWrap.className = 'border border-brand-border divide-y divide-brand-border';
    (order.items || []).forEach((item) => {
      const row = document.createElement('div');
      row.className = 'flex items-start justify-between gap-3 p-3.5 text-xs';
      const info = document.createElement('div');
      info.className = 'min-w-0 flex-1';
      const n = document.createElement('p');
      n.className = 'font-bold uppercase tracking-wide text-brand-dark break-words';
      n.textContent = item.nama || item.name || 'Produk';
      const v = document.createElement('p');
      v.className = 'text-[10px] uppercase text-brand-muted mt-0.5';
      const unitPrice = Number(item.hargaSatuan ?? item.price) || 0;
      const qty = Number(item.qty ?? item.quantity) || 1;
      v.textContent = [item.ukuran || item.size, item.warna || item.color, `${qty} × ${formatPrice(unitPrice)}`].filter(Boolean).join(' · ');
      info.append(n, v);
      const total = document.createElement('p');
      total.className = 'font-bold text-brand-dark shrink-0 tabular-nums';
      total.textContent = formatPrice(unitPrice * qty);
      row.append(info, total);
      itemsWrap.appendChild(row);
    });
    container.appendChild(itemsWrap);

    // Shipping address snapshot & totals
    const bottomGrid = document.createElement('div');
    bottomGrid.className = 'grid grid-cols-1 sm:grid-cols-2 gap-4';
    const addrBox = document.createElement('div');
    addrBox.className = 'border border-brand-border bg-brand-card/40 p-4 space-y-1 text-xs min-w-0';
    const addrTitle = document.createElement('p');
    addrTitle.className = 'text-[9px] font-extrabold uppercase tracking-[0.2em] text-brand-muted mb-1.5';
    addrTitle.textContent = 'Alamat Pengiriman (Snapshot)';
    const addrName = document.createElement('p');
    addrName.className = 'font-bold text-brand-dark break-words';
    addrName.textContent = order.namaPelanggan || order.shipping?.name || '-';
    const addrPhone = document.createElement('p');
    addrPhone.className = 'text-brand-muted';
    addrPhone.textContent = order.shipping?.phone || '-';
    const addrText = document.createElement('p');
    addrText.className = 'text-brand-dark leading-relaxed break-words';
    addrText.textContent = order.alamatPengiriman || order.shipping?.address || '-';
    addrBox.append(addrTitle, addrName, addrPhone, addrText);

    const totalBox = document.createElement('div');
    totalBox.className = 'border border-brand-border bg-brand-card/40 p-4 space-y-2 text-xs';
    const addRow = (lbl, val, strong = false) => {
      const r = document.createElement('div');
      r.className = strong ? 'flex justify-between gap-2 pt-2 border-t border-brand-border font-extrabold text-sm text-brand-dark' : 'flex justify-between gap-2 text-brand-muted';
      const l = document.createElement('span');
      l.textContent = lbl;
      const v = document.createElement('span');
      v.className = 'tabular-nums text-brand-dark shrink-0';
      v.textContent = val;
      r.append(l, v);
      totalBox.appendChild(r);
    };
    const sub = Number(order.subtotal ?? order.totals?.subtotal ?? 0);
    const disc = Number(order.totals?.discount ?? 0);
    const ship = Number(order.ongkir ?? order.totals?.shipping ?? 0);
    const grand = Number(order.totalHarga ?? order.totals?.total ?? 0);
    addRow('Subtotal', formatPrice(sub));
    if (disc > 0) addRow(order.totals?.discountLabel || 'Diskon', `−${formatPrice(disc)}`);
    addRow('Ongkos Kirim', ship === 0 ? 'GRATIS' : formatPrice(ship));
    addRow('Total', formatPrice(grand), true);

    bottomGrid.append(addrBox, totalBox);
    container.appendChild(bottomGrid);
  }

  function renderAccountDialog(tab = activeProfileTab) {
    const dialog = document.getElementById('account-profile-dialog');
    if (!dialog) return;
    if (!isUser()) {
      if (dialog.open) dialog.close();
      return;
    }

    activeProfileTab = tab === 'orders' ? 'orders' : 'profile';
    const titleEl = dialog.querySelector('#account-dialog-title');
    const profileForm = dialog.querySelector('[data-profile-form]');
    const ordersPanel = dialog.querySelector('[data-orders-panel]');
    const listWrap = dialog.querySelector('[data-orders-list]');
    const detailWrap = dialog.querySelector('[data-order-detail]');

    dialog.querySelectorAll('[data-account-tab]').forEach((btn) => {
      const selected = btn.dataset.accountTab === activeProfileTab;
      btn.setAttribute('aria-selected', String(selected));
      btn.className = selected
        ? 'flex-1 sm:flex-none sm:px-6 border-b-2 border-brand-dark py-3.5 text-[11px] font-extrabold uppercase tracking-[0.14em] text-brand-dark transition-colors'
        : 'flex-1 sm:flex-none sm:px-6 border-b-2 border-transparent py-3.5 text-[11px] font-bold uppercase tracking-[0.14em] text-brand-muted hover:text-brand-dark transition-colors';
    });

    const isOrders = activeProfileTab === 'orders';
    profileForm.classList.toggle('hidden', isOrders);
    ordersPanel.classList.toggle('hidden', !isOrders);
    titleEl.textContent = isOrders ? (activeDetailOrderId ? 'Detail Pesanan' : 'Pesanan Saya') : 'Profil Saya';

    if (!isOrders) {
      const profile = getCurrentUserProfile();
      if (profile) {
        dialog.querySelector('#profile-email-display').value = profile.email;
        dialog.querySelector('#profile-name-input').value = profile.nama;
        dialog.querySelector('#profile-phone-input').value = profile.noHp;
        dialog.querySelector('#profile-address-input').value = profile.alamat;
        dialog.querySelector('#profile-city-input').value = profile.kota;
        dialog.querySelector('#profile-postal-input').value = profile.kodePos;
      }
      dialog.querySelector('[data-profile-msg]').classList.add('hidden');
      dialog.querySelector('[data-profile-err]').classList.add('hidden');
      return;
    }

    const orders = getUserOrders();
    if (activeDetailOrderId) {
      const found = orders.find((o) => o.id === activeDetailOrderId);
      if (found) {
        listWrap.classList.add('hidden');
        detailWrap.classList.remove('hidden');
        renderOrderDetailInto(detailWrap, found, () => {
          activeDetailOrderId = null;
          renderAccountDialog('orders');
        });
        return;
      }
      activeDetailOrderId = null;
    }

    detailWrap.classList.add('hidden');
    listWrap.classList.remove('hidden');
    listWrap.replaceChildren();

    if (!orders.length) {
      const empty = document.createElement('div');
      empty.className = 'border border-brand-border bg-brand-card/40 px-5 py-12 text-center';
      const msg = document.createElement('p');
      msg.className = 'text-xs font-bold uppercase tracking-widest text-brand-dark mb-2';
      msg.textContent = 'Belum Ada Pesanan';
      const sub = document.createElement('p');
      sub.className = 'text-xs text-brand-muted mb-6';
      sub.textContent = 'Jelajahi koleksi kami dan buat pesanan pertama Anda.';
      const cta = document.createElement('a');
      cta.href = routes.katalog;
      cta.className = 'inline-flex rounded-full bg-brand-dark px-7 py-3 text-[10px] font-bold uppercase tracking-[0.18em] text-white hover:bg-neutral-800 transition-colors';
      cta.textContent = 'Lihat Katalog';
      empty.append(msg, sub, cta);
      listWrap.appendChild(empty);
      return;
    }

    orders.forEach((order) => {
      const meta = makeStatusMeta(order.orderStatus);
      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'w-full text-left border border-brand-border bg-white p-4 hover:border-brand-dark transition-colors space-y-2.5';

      const head = document.createElement('div');
      head.className = 'flex flex-wrap items-start justify-between gap-2';
      const headLeft = document.createElement('div');
      headLeft.className = 'min-w-0';
      const idEl = document.createElement('p');
      idEl.className = 'font-mono text-xs font-extrabold text-brand-dark break-all';
      idEl.textContent = order.idPesanan || order.id;
      const dateEl = document.createElement('p');
      dateEl.className = 'text-[10px] text-brand-muted mt-0.5';
      dateEl.textContent = formatOrderDate(order.tanggalPesan || order.createdAt);
      headLeft.append(idEl, dateEl);

      const badge = document.createElement('span');
      badge.className = `inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[9px] font-extrabold uppercase tracking-[0.12em] ${meta.cls}`;
      const dot = document.createElement('span');
      dot.className = `h-1.5 w-1.5 rounded-full ${meta.dot}`;
      badge.append(dot, document.createTextNode(meta.label));
      head.append(headLeft, badge);

      const summary = document.createElement('p');
      summary.className = 'text-xs text-brand-muted leading-snug break-words';
      const firstItem = order.items?.[0];
      const extraCount = Math.max(0, (order.items?.length || 0) - 1);
      summary.textContent = firstItem
        ? `${firstItem.nama || firstItem.name} × ${firstItem.qty || firstItem.quantity}${extraCount > 0 ? ` + ${extraCount} item lainnya` : ''}`
        : '-';

      const foot = document.createElement('div');
      foot.className = 'flex items-center justify-between gap-2 pt-2 border-t border-brand-border';
      const tot = document.createElement('span');
      tot.className = 'font-display text-sm font-extrabold text-brand-dark tabular-nums';
      tot.textContent = formatPrice(order.totalHarga ?? order.totals?.total ?? 0);
      const hint = document.createElement('span');
      hint.className = 'text-[10px] font-bold uppercase tracking-[0.14em] text-brand-dark underline underline-offset-4';
      hint.textContent = 'Lihat Detail';
      foot.append(tot, hint);

      card.append(head, summary, foot);
      card.addEventListener('click', () => {
        activeDetailOrderId = order.id;
        renderAccountDialog('orders');
      });
      listWrap.appendChild(card);
    });
  }

  function openAccountDialog(tab = 'profile', orderId = null) {
    if (!isUser()) {
      openRoleAuthDialog('Silakan login sebagai User untuk melihat profil dan pesanan Anda.', 'login');
      return;
    }
    closeCart(true);
    closeWishlistDrawer(true);
    const dialog = ensureAccountDialog();
    activeDetailOrderId = orderId || null;
    renderAccountDialog(tab);
    if (!dialog.open) dialog.showModal();
  }

  function openOrderDetailModal(orderId) {
    openAccountDialog('orders', orderId);
  }

  function closeAllAccountMenus() {
    document.querySelectorAll('.nav-account-menu').forEach((menu) => menu.classList.remove('is-open'));
    document.querySelectorAll('#nav-account-btn').forEach((btn) => btn.setAttribute('aria-expanded', 'false'));
  }

  function syncRoleUI() {
    const session = getAuthSession();
    const role = session?.role || 'GUEST';

    document.querySelectorAll('header').forEach((header) => {
      const nav = header.querySelector(':scope > div > nav');
      const existingAdminLink = nav?.querySelector('#nav-admin-link');
      if (existingAdminLink) existingAdminLink.remove();

      const actions = header.firstElementChild?.lastElementChild;
      if (actions) {
        actions.querySelector('#auth-role-btn')?.remove();
        actions.querySelector('#nav-account-wrap')?.remove();
        actions.querySelector('#nav-admin-quick')?.remove();
        actions.querySelector('#nav-logout-btn')?.remove();

        const wishlistBtn = actions.querySelector('#wishlist-btn');
        const insertBeforeTarget = wishlistBtn || null;
        const insertNode = (node) => {
          if (insertBeforeTarget) actions.insertBefore(node, insertBeforeTarget);
          else actions.prepend(node);
        };

        if (role === 'GUEST') {
          const loginBtn = document.createElement('button');
          loginBtn.type = 'button';
          loginBtn.id = 'auth-role-btn';
          loginBtn.setAttribute('aria-label', 'Login atau daftar akun');
          loginBtn.className = 'flex items-center justify-center gap-2 px-3 sm:px-5 text-brand-dark text-[10px] font-bold uppercase tracking-[0.14em] hover:bg-neutral-50 transition-colors whitespace-nowrap';
          const icon = document.createElement('iconify-icon');
          icon.setAttribute('icon', 'lucide:user');
          icon.className = 'text-[16px] shrink-0';
          const span = document.createElement('span');
          span.className = 'hidden sm:inline';
          span.textContent = 'LOGIN';
          loginBtn.append(icon, span);
          loginBtn.addEventListener('click', (event) => {
            event.preventDefault();
            openRoleAuthDialog('', 'login');
          });
          insertNode(loginBtn);
        } else if (role === 'USER') {
          const wrap = document.createElement('div');
          wrap.id = 'nav-account-wrap';
          wrap.className = 'relative flex items-stretch';

          const btn = document.createElement('button');
          btn.type = 'button';
          btn.id = 'nav-account-btn';
          btn.setAttribute('aria-haspopup', 'menu');
          btn.setAttribute('aria-expanded', 'false');
          btn.setAttribute('aria-label', 'Menu akun saya');
          btn.className = 'flex items-center justify-center gap-2 px-3 sm:px-5 bg-neutral-100 text-brand-dark text-[10px] font-extrabold uppercase tracking-[0.12em] hover:bg-neutral-200 transition-colors whitespace-nowrap';
          const icon = document.createElement('iconify-icon');
          icon.setAttribute('icon', 'lucide:user-check');
          icon.className = 'text-[16px] shrink-0';
          const label = document.createElement('span');
          label.className = 'hidden sm:inline max-w-[110px] truncate';
          label.textContent = session.nama.split(' ')[0] || 'AKUN';
          const chev = document.createElement('iconify-icon');
          chev.setAttribute('icon', 'lucide:chevron-down');
          chev.className = 'hidden sm:inline text-xs text-brand-muted';
          btn.append(icon, label, chev);

          const menu = document.createElement('div');
          menu.className = 'nav-menu nav-account-menu absolute right-0 top-[68px] w-52 bg-white border border-brand-border shadow-md py-1.5 z-50';
          menu.setAttribute('role', 'menu');

          const addMenuItem = (text, iconName, onClick) => {
            const item = document.createElement('button');
            item.type = 'button';
            item.setAttribute('role', 'menuitem');
            item.className = 'flex w-full items-center gap-2.5 px-5 py-3 text-left text-[11px] font-bold uppercase tracking-[0.1em] text-brand-dark hover:bg-neutral-50 transition-colors';
            const ic = document.createElement('iconify-icon');
            ic.setAttribute('icon', iconName);
            ic.className = 'text-sm text-brand-muted shrink-0';
            item.append(ic, document.createTextNode(text));
            item.addEventListener('click', () => {
              closeAllAccountMenus();
              onClick();
            });
            menu.appendChild(item);
          };

          addMenuItem('Profil Saya', 'lucide:user', () => openAccountDialog('profile'));
          addMenuItem('Pesanan Saya', 'lucide:package', () => openAccountDialog('orders'));
          const divider = document.createElement('div');
          divider.className = 'my-1 border-t border-brand-border';
          menu.appendChild(divider);
          addMenuItem('Logout', 'lucide:log-out', () => {
            logoutSession();
            showToast('BERHASIL KELUAR');
          });

          btn.addEventListener('click', (event) => {
            event.preventDefault();
            event.stopPropagation();
            const isOpen = menu.classList.contains('is-open');
            closeAllAccountMenus();
            if (!isOpen) {
              menu.classList.add('is-open');
              btn.setAttribute('aria-expanded', 'true');
            }
          });

          wrap.append(btn, menu);
          insertNode(wrap);
        } else if (role === 'ADMIN') {
          const adminLink = document.createElement('a');
          adminLink.id = 'nav-admin-quick';
          adminLink.href = routes.admin;
          adminLink.setAttribute('aria-label', 'Dashboard Admin');
          adminLink.className = isCurrentAdminPage()
            ? 'flex items-center justify-center gap-2 px-3 sm:px-5 bg-neutral-200 text-brand-dark text-[10px] font-extrabold uppercase tracking-[0.12em] transition-colors whitespace-nowrap'
            : 'flex items-center justify-center gap-2 px-3 sm:px-5 bg-neutral-100 text-brand-dark text-[10px] font-extrabold uppercase tracking-[0.12em] hover:bg-neutral-200 transition-colors whitespace-nowrap';
          const dashIcon = document.createElement('iconify-icon');
          dashIcon.setAttribute('icon', 'lucide:layout-dashboard');
          dashIcon.className = 'text-[16px] shrink-0';
          const dashLabel = document.createElement('span');
          dashLabel.className = 'hidden sm:inline';
          dashLabel.textContent = 'Dashboard Admin';
          adminLink.append(dashIcon, dashLabel);

          const logoutBtn = document.createElement('button');
          logoutBtn.type = 'button';
          logoutBtn.id = 'nav-logout-btn';
          logoutBtn.setAttribute('aria-label', 'Logout Admin');
          logoutBtn.className = 'flex items-center justify-center gap-1.5 px-3 sm:px-4 text-brand-dark text-[10px] font-bold uppercase tracking-[0.12em] hover:bg-neutral-50 transition-colors whitespace-nowrap';
          const outIcon = document.createElement('iconify-icon');
          outIcon.setAttribute('icon', 'lucide:log-out');
          outIcon.className = 'text-[15px] shrink-0';
          const outLabel = document.createElement('span');
          outLabel.className = 'hidden lg:inline';
          outLabel.textContent = 'Logout';
          logoutBtn.append(outIcon, outLabel);
          logoutBtn.addEventListener('click', (event) => {
            event.preventDefault();
            logoutSession();
            showToast('KELUAR DARI SESI ADMIN');
            if (isCurrentAdminPage()) window.location.href = routes.home;
          });

          insertNode(adminLink);
          insertNode(logoutBtn);
        }
      }

      const mobilePanel = header.querySelector('.mobile-nav-panel');
      if (mobilePanel) {
        mobilePanel.querySelectorAll('[data-mobile-auth-item]').forEach((el) => el.remove());

        const closeMobile = () => {
          mobilePanel.classList.remove('is-open');
          mobilePanel.setAttribute('aria-hidden', 'true');
          header.querySelector('[data-mobile-nav-toggle]')?.setAttribute('aria-expanded', 'false');
        };

        const addMobileBtn = (label, onClick, isAccent = false) => {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.dataset.mobileAuthItem = 'true';
          btn.className = isAccent
            ? 'flex w-full items-center justify-between border-b border-brand-border bg-brand-card px-6 py-4 text-left text-[11px] font-extrabold uppercase tracking-[0.08em] text-brand-dark hover:bg-neutral-200 transition-colors'
            : 'flex w-full items-center justify-between border-b border-brand-border bg-brand-card/50 px-6 py-4 text-left text-[11px] font-bold uppercase tracking-[0.08em] text-brand-dark hover:bg-neutral-100 transition-colors';
          const t = document.createElement('span');
          t.textContent = label;
          const arrow = document.createElement('iconify-icon');
          arrow.setAttribute('icon', 'lucide:chevron-right');
          arrow.className = 'text-sm text-brand-muted';
          btn.append(t, arrow);
          btn.addEventListener('click', () => {
            closeMobile();
            onClick();
          });
          mobilePanel.appendChild(btn);
        };

        if (role === 'GUEST') {
          addMobileBtn('LOGIN', () => openRoleAuthDialog('', 'login'), true);
        } else if (role === 'USER') {
          addMobileBtn('Profil Saya', () => openAccountDialog('profile'), true);
          addMobileBtn('Pesanan Saya', () => openAccountDialog('orders'));
          addMobileBtn('Logout', () => {
            logoutSession();
            showToast('BERHASIL KELUAR');
          });
        } else if (role === 'ADMIN') {
          const link = document.createElement('a');
          link.href = routes.admin;
          link.dataset.mobileAuthItem = 'true';
          link.textContent = 'Dashboard Admin';
          link.className = 'block border-b border-brand-border bg-brand-card px-6 py-4 text-[11px] font-extrabold uppercase tracking-[0.08em] text-brand-dark hover:bg-neutral-200 transition-colors';
          mobilePanel.appendChild(link);
          addMobileBtn('Logout', () => {
            logoutSession();
            showToast('KELUAR DARI SESI ADMIN');
            if (isCurrentAdminPage()) window.location.href = routes.home;
          });
        }
      }
    });

    const accountDialog = document.getElementById('account-profile-dialog');
    if (accountDialog?.open) {
      renderAccountDialog(activeProfileTab);
    }
  }

  document.addEventListener('click', (event) => {
    if (!event.target.closest?.('#nav-account-wrap')) {
      closeAllAccountMenus();
    }
  });

  /* ---- Mobile Navigation ---- */
  function setupMobileNavigation() {
    document.querySelectorAll('header').forEach((header) => {
      const row = header.firstElementChild;
      const nav = header.querySelector(':scope > div > nav');
      if (!row || !nav || row.querySelector('[data-mobile-nav-toggle]')) return;

      const actions = row.lastElementChild;
      const toggle = document.createElement('button');
      toggle.type = 'button';
      toggle.textContent = 'MENU';
      toggle.setAttribute('aria-label', 'Buka menu navigasi');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.dataset.mobileNavToggle = 'true';
      toggle.className = 'lg:hidden px-4 text-[10px] font-bold tracking-widest text-brand-dark hover:bg-neutral-50 transition-colors border-l border-brand-border';
      row.insertBefore(toggle, actions);

      const panel = document.createElement('div');
      panel.className = 'mobile-nav-panel lg:hidden bg-white';
      panel.setAttribute('aria-hidden', 'true');

      // Mobile search inside menu
      const searchWrap = document.createElement('div');
      searchWrap.className = 'flex items-center gap-2 border-b border-brand-border px-6 py-3.5 bg-brand-card/40';
      searchWrap.innerHTML = '<iconify-icon icon="lucide:search" class="text-brand-muted text-sm shrink-0"></iconify-icon>';
      const searchInput = document.createElement('input');
      searchInput.type = 'search';
      searchInput.placeholder = 'Cari produk...';
      searchInput.className = 'w-full bg-transparent text-base text-brand-dark placeholder-brand-muted focus:outline-none';
      searchWrap.appendChild(searchInput);
      panel.appendChild(searchWrap);

      const links = [...nav.querySelectorAll(':scope > a'), ...nav.querySelectorAll('.group > div a')];
      links.forEach((link) => {
        const clone = link.cloneNode(true);
        clone.className = '';
        clone.addEventListener('click', () => {
          panel.classList.remove('is-open');
          panel.setAttribute('aria-hidden', 'true');
          toggle.setAttribute('aria-expanded', 'false');
        });
        panel.appendChild(clone);
      });

      const checkoutLink = document.createElement('a');
      checkoutLink.href = routes.pembayaran;
      checkoutLink.textContent = 'PEMBAYARAN';
      panel.appendChild(checkoutLink);

      header.appendChild(panel);

      toggle.addEventListener('click', () => {
        const open = panel.classList.toggle('is-open');
        panel.setAttribute('aria-hidden', String(!open));
        toggle.setAttribute('aria-expanded', String(open));
      });
    });
  }

  /* ---- Global Escape Handler & Hash Scroll ---- */
  function setupGlobalKeyboardAndScroll() {
    document.addEventListener('keydown', (event) => {
      if (event.key !== 'Escape') return;
      closeCart();
      closeWishlistDrawer();
      document.querySelectorAll('.mobile-nav-panel.is-open').forEach((panel) => {
        panel.classList.remove('is-open');
        panel.setAttribute('aria-hidden', 'true');
        const toggle = document.querySelector('[data-mobile-nav-toggle]');
        if (toggle) toggle.setAttribute('aria-expanded', 'false');
      });
    });

    document.querySelectorAll('a[href^="#"]').forEach((link) => {
      link.addEventListener('click', (event) => {
        const targetId = link.getAttribute('href');
        if (!targetId || targetId === '#') return;
        const target = document.querySelector(targetId);
        if (target) {
          event.preventDefault();
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    });

    if (new URLSearchParams(window.location.search).get('denied') === 'admin') {
      setTimeout(() => showToast('AKSES DITOLAK — HANYA ADMIN YANG DAPAT MASUK DASHBOARD ADMIN'), 150);
      try {
        const cleanUrl = new URL(window.location.href);
        cleanUrl.searchParams.delete('denied');
        window.history.replaceState({}, '', cleanUrl.toString());
      } catch { /* noop */ }
    }

    // Safe cross-tab cart, wishlist, auth & orders sync
    window.addEventListener('storage', (event) => {
      if (event.key && event.key.startsWith(CART_ITEMS_KEY)) {
        syncCartCount();
        window.dispatchEvent(new CustomEvent('nevermind:cart-change', { detail: { items: getCartItems() } }));
      }
      if (event.key === WISHLIST_ITEMS_KEY) {
        syncWishlistUI();
      }
      if (event.key === AUTH_KEY || event.key === USERS_KEY) {
        syncCartCount();
        syncRoleUI();
        window.dispatchEvent(new CustomEvent('nevermind:auth-change', { detail: { session: getAuthSession() } }));
      }
      if (event.key === ORDERS_KEY) {
        const accountDialog = document.getElementById('account-profile-dialog');
        if (accountDialog?.open && activeProfileTab === 'orders') {
          renderAccountDialog('orders');
        }
        window.dispatchEvent(new CustomEvent('nevermind:orders-change'));
      }
    });
  }

  window.addEventListener('nevermind:orders-change', () => {
    const accountDialog = document.getElementById('account-profile-dialog');
    if (accountDialog?.open && activeProfileTab === 'orders') {
      renderAccountDialog('orders');
    }
  });

  // Expose shared store helpers for payment page, admin panel & inline scripts
  window.NevermindStore = {
    routes,
    productDetails,
    FREE_SHIPPING_THRESHOLD,
    ORDER_STATUSES,
    formatPrice,
    getStockMap,
    getProductStockMap,
    getMaxStock,
    deductStock,
    getCartItems,
    setCartItems,
    getCartCount,
    getCartSubtotal,
    getWishlistItems,
    getUsers,
    getCurrentUserProfile,
    updateCurrentUserProfile,
    getOrders,
    getUserOrders,
    getOrderByIdForCurrentUser,
    saveOrder,
    updateOrderPaymentStatus,
    getAllAdminOrders,
    canAdvanceOrderStatus,
    updateOrderStatus,
    normalizeOrderStatus,
    getAuthSession,
    isLoggedIn,
    isUser,
    isAdmin,
    requireUserForCart,
    requireLoginForCart,
    loginWithCredentials,
    registerUserAccount,
    loginAsUser,
    loginAsAdmin,
    logoutSession,
    openRoleAuthDialog,
    openAccountDialog,
    openOrderDetailModal,
    syncRoleUI,
    syncCartCount,
    showToast,
    enableDialogLightDismiss,
    openCart,
    openWishlistDrawer
  };

  injectSharedStyles();
  localizeLinks();
  setupProductCardLinks();
  setupProductDetail();
  setupDropdowns();
  setupMobileNavigation();
  setupSearch();
  setupHeaderActions();
  syncRoleUI();
  setupGlobalKeyboardAndScroll();
  setupLookbookRail();
  setupCatalogControls();
})();
