(function () {
  'use strict';

  const routes = {
    home: '02-nevermind-fungsional-arsitektural.html',
    katalog: '01-katalog-koleksi-nevermind.html',
    produk: '03-technical-jacket-01-nevermind.html',
    kontak: '04-hubungi-kami-nevermind-wear.html',
    tentang: '05-tentang-kami-nevermind.html',
    pembayaran: '06-pembayaran-nevermind.html'
  };

  const CART_ITEMS_KEY = 'nevermind-cart-items';
  const WISHLIST_ITEMS_KEY = 'nevermind-wishlist-items';
  const ORDERS_KEY = 'nevermind-orders';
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

  function getCartItems() {
    const items = readStorage(CART_ITEMS_KEY, []);
    return Array.isArray(items)
      ? items.filter((item) => item && item.id && Number(item.quantity) > 0)
      : [];
  }

  function setCartItems(items) {
    writeStorage(CART_ITEMS_KEY, items);
    syncCartCount();
    window.dispatchEvent(new CustomEvent('nevermind:cart-change', { detail: { items } }));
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

  function getOrders() {
    const orders = readStorage(ORDERS_KEY, []);
    return Array.isArray(orders) ? orders : [];
  }

  function saveOrder(order) {
    const orders = getOrders();
    orders.unshift(order);
    writeStorage(ORDERS_KEY, orders.slice(0, 20));
    return order;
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
      @media (max-width: 639px) {
        header > div:first-child > div:first-child { padding-left: 16px !important; padding-right: 16px !important; }
        #nav-logo-link { font-size: 14px !important; letter-spacing: 0.1em !important; }
        #wishlist-btn { width: 52px !important; }
        #cart-toggle-btn { width: 56px !important; }
        [data-mobile-nav-toggle] { width: 56px; padding-left: 8px; padding-right: 8px; }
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
      toast.className = 'fixed bottom-8 left-1/2 z-[120] max-w-[90vw] -translate-x-1/2 translate-y-4 rounded-full bg-brand-dark px-7 py-3.5 text-center text-[10px] font-bold uppercase tracking-[0.14em] text-white opacity-0 shadow-xl transition-all duration-300 pointer-events-none';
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
      titleLink.className = 'text-[11px] font-bold uppercase tracking-wider hover:underline';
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
    requestAnimationFrame(() => {
      backdrop.classList.remove('opacity-0');
      panel.classList.remove('translate-x-full');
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
    const detail = productDetails[productId];
    if (!detail || !detail.sizes) return 99;
    const stock = detail.sizes[size];
    return typeof stock === 'number' && stock > 0 ? stock : 99;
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
        title.className = 'block text-[11px] font-bold uppercase tracking-wider hover:underline';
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
      const entries = Object.entries(product.sizes);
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

    // Safe cross-tab cart & wishlist sync
    window.addEventListener('storage', (event) => {
      if (event.key === CART_ITEMS_KEY) {
        syncCartCount();
        window.dispatchEvent(new CustomEvent('nevermind:cart-change', { detail: { items: getCartItems() } }));
      }
      if (event.key === WISHLIST_ITEMS_KEY) {
        syncWishlistUI();
      }
    });
  }

  // Expose shared store helpers for payment page & inline scripts
  window.NevermindStore = {
    routes,
    productDetails,
    FREE_SHIPPING_THRESHOLD,
    formatPrice,
    getCartItems,
    setCartItems,
    getCartCount,
    getCartSubtotal,
    getWishlistItems,
    getOrders,
    saveOrder,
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
  setupGlobalKeyboardAndScroll();
  setupLookbookRail();
  setupCatalogControls();
})();
