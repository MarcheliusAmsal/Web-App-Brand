(function () {
  'use strict';

  const routes = {
    home: '02-nevermind-fungsional-arsitektural.html',
    katalog: '01-katalog-koleksi-nevermind.html',
    produk: '03-technical-jacket-01-nevermind.html',
    kontak: '04-hubungi-kami-nevermind-wear.html',
    tentang: '05-tentang-kami-nevermind.html'
  };

  const linkTargets = {
    'nav-logo-link': routes.home,
    'nav-katalog-link': routes.katalog,
    'nav-tentang-link': routes.tentang,
    'nav-kontak-link': routes.kontak,
    'hero-cta-btn': routes.katalog,
    'view-all-link': routes.katalog,
    'editorial-cta-btn': routes.katalog,
    'f-katalog': routes.katalog,
    'f-katalog-link': routes.katalog,
    'f-terlaris': routes.home + '#bestsellers',
    'f-laris-link': routes.home + '#bestsellers',
    'f-aksesori': routes.katalog + '#accessories',
    'f-aksesori-link': routes.katalog + '#accessories',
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
      } else if (href.startsWith('#')) {
        const label = link.textContent.trim().toLowerCase();
        if (id.includes('ig') || label === 'instagram' || href.includes('instagram')) link.href = 'https://www.instagram.com/';
        else if (id.includes('tw') || label === 'twitter' || href.includes('twitter')) link.href = 'https://x.com/';
        else if (label === 'tiktok' || href.includes('tiktok')) link.href = 'https://www.tiktok.com/';
        else if (href.includes('katalog') || label === 'katalog') link.href = routes.katalog;
        else if (href.includes('laris') || href.includes('paling-laris') || label === 'paling laris') link.href = routes.home + '#bestsellers';
        else if (href.includes('aksesori') || label === 'aksesori') link.href = routes.katalog + '#accessories';
        else if (href.includes('shipping') || href.includes('returns') || href.includes('pengiriman') || href.includes('perawatan') || href.includes('faq') || label === 'pengiriman' || label === 'retur' || label === 'faq') link.href = routes.kontak + '#faq';
        else if (id.includes('privasi') || id.includes('syarat') || href.includes('privasi') || href.includes('syarat')) link.href = routes.kontak + '#faq';
      }
    });
  }

  function setupDropdowns() {
    const style = document.createElement('style');
    style.textContent = `
      .nav-menu { display: block !important; opacity: 0; visibility: hidden; pointer-events: none; transform: translateY(-6px); transition: opacity 180ms ease, transform 180ms ease, visibility 180ms ease; }
      .nav-menu.is-open { opacity: 1; visibility: visible; pointer-events: auto; transform: translateY(0); }
      #wishlist-btn.is-wishlisted { color: #dc2626; background-color: #fef2f2; }
      @media (prefers-reduced-motion: reduce) { .nav-menu { transition: none; } }
    `;
    document.head.appendChild(style);

    document.querySelectorAll('nav .group').forEach((dropdown) => {
      const button = dropdown.querySelector('button');
      const menu = dropdown.querySelector(':scope > div');
      if (!button || !menu) return;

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
        setOpen(!menu.classList.contains('is-open'));
      });

      dropdown.addEventListener('mouseenter', () => setOpen(true));
      dropdown.addEventListener('mouseleave', () => setOpen(false));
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

  function showToast(message) {
    let toast = document.getElementById('navigation-toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'navigation-toast';
      toast.className = 'fixed bottom-10 left-1/2 z-[100] -translate-x-1/2 translate-y-4 rounded-full bg-brand-dark px-8 py-4 text-[10px] font-bold uppercase tracking-[0.15em] text-white opacity-0 shadow-xl transition-all duration-300 pointer-events-none';
      document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.classList.remove('opacity-0', 'translate-y-4');
    clearTimeout(toast._hideTimer);
    toast._hideTimer = setTimeout(() => toast.classList.add('opacity-0', 'translate-y-4'), 2200);
  }

  const CART_ITEMS_KEY = 'nevermind-cart-items';

  function getCartItems() {
    try {
      const items = JSON.parse(window.localStorage.getItem(CART_ITEMS_KEY) || '[]');
      return Array.isArray(items) ? items.filter((item) => item && item.id && Number(item.quantity) > 0) : [];
    } catch (error) {
      return [];
    }
  }

  function getCartCount() {
    return getCartItems().reduce((sum, item) => sum + Number(item.quantity), 0);
  }

  function formatPrice(value) {
    return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(value || 0);
  }

  const productDetails = {
    'technical-jacket-01': {
      name: 'JAKET TECHNICAL 01', price: 1499000, color: 'Charcoal', category: 'Outerwear', defaultSize: 'M',
      image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=1200&q=80',
      sizes: { S: 4, M: 8, L: 5, XL: 0 }
    },
    'studio-pants-slim': {
      name: 'STUDIO PANTS SLIM', price: 849000, color: 'Black', category: 'Bawahan', defaultSize: 'M',
      image: 'https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?auto=format&fit=crop&w=1200&q=80',
      sizes: { S: 3, M: 6, L: 2, XL: 0 }
    },
    'architectural-hoodie': {
      name: 'ARCHITECTURAL HOODIE', price: 999000, color: 'Ash Grey', category: 'Atasan', defaultSize: 'M',
      image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=1200&q=80',
      sizes: { S: 2, M: 5, L: 4, XL: 1 }
    },
    'urban-cargo-trousers': {
      name: 'URBAN CARGO TROUSERS', price: 899000, color: 'Black', category: 'Bawahan', defaultSize: 'L',
      image: 'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?auto=format&fit=crop&w=1200&q=80',
      sizes: { S: 0, M: 3, L: 5, XL: 2 }
    },
    'modular-utility-vest': {
      name: 'MODULAR UTILITY VEST', price: 1149000, color: 'Slate', category: 'Outerwear', defaultSize: 'M',
      image: 'https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?auto=format&fit=crop&w=1200&q=80',
      sizes: { S: 2, M: 4, L: 2, XL: 0 }
    },
    'urban-crossbody-bag': {
      name: 'URBAN CROSSBODY BAG', price: 549000, color: 'Black', category: 'Aksesori', defaultSize: 'All Size',
      image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=1200&q=80',
      sizes: { 'All Size': 7 }
    },
    'core-tech-tee': {
      name: 'CORE TECH TEE', price: 349000, color: 'White', category: 'Atasan', defaultSize: 'M',
      image: 'https://images.unsplash.com/photo-1488161628813-04466f872be2?auto=format&fit=crop&w=1200&q=80',
      sizes: { S: 4, M: 8, L: 3, XL: 1 }
    }
  };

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

      const openDetail = () => {
        window.location.href = `${routes.produk}?product=${encodeURIComponent(productId)}`;
      };
      card.addEventListener('click', (event) => {
        if (event.target.closest('button, a, input, select, textarea')) return;
        openDetail();
      });
      card.addEventListener('keydown', (event) => {
        if (event.key !== 'Enter' && event.key !== ' ') return;
        event.preventDefault();
        openDetail();
      });
    });
  }

  function setupProductDetail() {
    const title = document.getElementById('product-title');
    if (!title) return;
    const productId = new URLSearchParams(window.location.search).get('product') || 'technical-jacket-01';
    const product = productDetails[productId] || productDetails['technical-jacket-01'];
    window.currentProduct = { id: productId in productDetails ? productId : 'technical-jacket-01', ...product };

    document.title = `${product.name} — NEVERMIND`;
    title.textContent = product.name;
    document.getElementById('product-breadcrumb')?.replaceChildren(document.createTextNode(product.name));
    document.getElementById('product-price')?.replaceChildren(document.createTextNode(formatPrice(product.price)));
    const color = document.getElementById('product-color');
    if (color) color.textContent = `PILIH WARNA: ${product.color}`;
    const image = document.getElementById('product-main-image');
    if (image) {
      image.src = product.image;
      image.alt = product.name;
    }

    const selector = document.getElementById('size-selector');
    const availability = document.getElementById('product-availability');
    if (!selector) return;
    selector.replaceChildren();
    const sizes = Object.entries(product.sizes);
    sizes.forEach(([size, stock]) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'size-btn py-4 border border-brand-border text-[11px] font-bold uppercase tracking-widest hover:border-brand-dark transition-all';
      button.textContent = size;
      button.dataset.size = size;
      button.disabled = stock < 1;
      button.classList.toggle('opacity-40', stock < 1);
      button.classList.toggle('cursor-not-allowed', stock < 1);
      button.addEventListener('click', () => {
        if (stock < 1) return;
        selectSize(button);
        if (availability) availability.textContent = `TERSEDIA · ${stock} UNIT`;
      });
      selector.appendChild(button);
    });

    const defaultButton = [...selector.children].find((button) => button.textContent === product.defaultSize && !button.disabled)
      || [...selector.children].find((button) => !button.disabled);
    if (defaultButton) {
      defaultButton.click();
    } else if (availability) {
      availability.textContent = 'STOK HABIS';
    }
  }

  function renderCartContents() {
    const itemsContainer = document.querySelector('[data-cart-items]');
    if (!itemsContainer) return;
    const items = getCartItems();
    const emptyMessage = document.querySelector('[data-cart-message]');
    const emptyIcon = document.querySelector('[data-cart-empty-icon]');
    itemsContainer.replaceChildren();
    if (emptyMessage) emptyMessage.classList.toggle('hidden', items.length > 0);
    if (emptyIcon) emptyIcon.classList.toggle('hidden', items.length > 0);

    items.forEach((item) => {
      const row = document.createElement('article');
      row.className = 'flex gap-4 border-b border-brand-border py-4';

      const image = document.createElement('img');
      image.src = item.image;
      image.alt = item.name;
      image.className = 'h-24 w-20 shrink-0 bg-brand-card object-cover';
      row.appendChild(image);

      const details = document.createElement('div');
      details.className = 'min-w-0 flex-1';
      const title = document.createElement('h4');
      title.className = 'text-[11px] font-bold uppercase tracking-wider';
      title.textContent = item.name;
      details.appendChild(title);

      if (item.size || item.color) {
        const variant = document.createElement('p');
        variant.className = 'mt-1 text-[10px] uppercase text-brand-muted';
        variant.textContent = [item.size && `Ukuran ${item.size}`, item.color].filter(Boolean).join(' · ');
        details.appendChild(variant);
      }

      const price = document.createElement('p');
      price.className = 'mt-2 text-[11px] font-semibold';
      price.textContent = formatPrice(item.price);
      details.appendChild(price);

      const controls = document.createElement('div');
      controls.className = 'mt-3 flex items-center gap-3';
      const makeActionButton = (action, label, ariaLabel, className) => {
        const button = document.createElement('button');
        button.type = 'button';
        button.dataset.cartAction = action;
        button.dataset.productId = item.id;
        button.dataset.productSize = item.size || '';
        button.setAttribute('aria-label', ariaLabel);
        button.className = className;
        button.textContent = label;
        return button;
      };
      controls.appendChild(makeActionButton('decrease', '-', 'Kurangi jumlah', 'h-7 w-7 border border-brand-border'));
      const quantity = document.createElement('span');
      quantity.className = 'text-xs font-bold';
      quantity.textContent = item.quantity;
      controls.appendChild(quantity);
      controls.appendChild(makeActionButton('increase', '+', 'Tambah jumlah', 'h-7 w-7 border border-brand-border'));
      controls.appendChild(makeActionButton('remove', 'Hapus', 'Hapus produk dari keranjang', 'ml-auto text-[9px] font-bold uppercase tracking-wider text-brand-muted underline'));
      details.appendChild(controls);
      row.appendChild(details);
      itemsContainer.appendChild(row);
    });

    const totalPrice = items.reduce((sum, item) => sum + Number(item.price) * Number(item.quantity), 0);
    document.querySelectorAll('[data-cart-total-price]').forEach((element) => { element.textContent = formatPrice(totalPrice); });
  }

  function syncCartCount() {
    const count = getCartCount();
    document.querySelectorAll('#cart-count').forEach((badge) => { badge.textContent = count; });
    const drawerMessage = document.querySelector('[data-cart-message]');
    if (drawerMessage) drawerMessage.textContent = count ? `${count} ITEM${count === 1 ? '' : 'S'} DI KERANJANG` : 'KERANJANG ANDA MASIH KOSONG';
    const drawerTotal = document.querySelector('[data-cart-total]');
    if (drawerTotal) drawerTotal.textContent = count;
    renderCartContents();
    return count;
  }

  function addProductToCart(product, quantity = 1) {
    if (!product || !product.id || !product.name) return 0;
    const items = getCartItems();
    const itemQuantity = Math.max(1, Number(quantity) || 1);
    const size = product.size || '';
    const existing = items.find((item) => item.id === product.id && (item.size || '') === size);
    if (existing) existing.quantity = Number(existing.quantity) + itemQuantity;
    else items.push({
      id: String(product.id),
      name: String(product.name),
      price: Math.max(0, Number(product.price) || 0),
      image: String(product.image || ''),
      size,
      color: String(product.color || ''),
      quantity: itemQuantity
    });
    window.localStorage.setItem(CART_ITEMS_KEY, JSON.stringify(items));
    const count = syncCartCount();
    showToast(`${product.name} DITAMBAHKAN KE KERANJANG`);
    return count;
  }

  function addToCart(quantity = 1) {
    return addProductToCart({
      id: 'technical-jacket-01',
      name: 'JAKET TECHNICAL 01',
      price: 1499000,
      image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=400&q=80',
      color: 'Charcoal'
    }, quantity);
  }

  window.addToCart = addToCart;
  window.addProductToCart = addProductToCart;

  function updateCartItem(productId, size, action) {
    const items = getCartItems();
    const itemIndex = items.findIndex((item) => item.id === productId && (item.size || '') === size);
    if (itemIndex < 0) return;
    if (action === 'remove') items.splice(itemIndex, 1);
    else if (action === 'decrease') {
      items[itemIndex].quantity -= 1;
      if (items[itemIndex].quantity <= 0) items.splice(itemIndex, 1);
    } else if (action === 'increase') items[itemIndex].quantity += 1;
    window.localStorage.setItem(CART_ITEMS_KEY, JSON.stringify(items));
    syncCartCount();
  }

  function bindCartDrawer(drawer) {
    if (!drawer || drawer.dataset.cartItemsReady) return;
    drawer.dataset.cartItemsReady = 'true';
    drawer.addEventListener('click', (event) => {
      const button = event.target.closest('[data-cart-action]');
      if (!button) return;
      updateCartItem(button.dataset.productId, button.dataset.productSize || '', button.dataset.cartAction);
    });
  }

  function ensureCartDrawer() {
    let drawer = document.getElementById('cartDrawer');
    if (drawer) return drawer;

    drawer = document.createElement('div');
    drawer.id = 'cartDrawer';
    drawer.className = 'fixed inset-0 z-[60] hidden';
    drawer.innerHTML = `
      <button type="button" data-cart-backdrop aria-label="Tutup keranjang" class="absolute inset-0 bg-black/40 backdrop-blur-[2px]"></button>
      <aside class="absolute right-0 top-0 flex h-full w-full max-w-md translate-x-full flex-col bg-white shadow-2xl transition-transform duration-300" role="dialog" aria-modal="true" aria-labelledby="cart-drawer-title">
        <div class="flex items-center justify-between border-b border-brand-border p-6">
          <h2 id="cart-drawer-title" class="font-display text-base font-bold uppercase tracking-widest">Keranjang Belanja</h2>
          <button type="button" data-cart-close aria-label="Tutup keranjang" class="p-2 text-xs font-bold uppercase tracking-wider text-brand-dark hover:bg-neutral-100">Tutup</button>
        </div>
        <div class="flex flex-1 flex-col overflow-y-auto p-6">
          <p data-cart-message class="m-auto text-xs uppercase tracking-wider text-brand-muted">Keranjang Anda masih kosong</p>
          <div data-cart-items class="divide-y divide-brand-border"></div>
        </div>
        <div class="border-t border-brand-border p-6">
          <p class="mb-2 flex justify-between text-xs font-bold uppercase tracking-wider"><span>Jumlah produk</span><span data-cart-total>0</span></p>
          <p class="mb-6 flex justify-between text-xs font-bold uppercase tracking-wider"><span>Total estimasi</span><span data-cart-total-price>Rp 0</span></p>
          <button type="button" class="w-full rounded-full bg-brand-dark py-4 text-[11px] font-bold uppercase tracking-[0.2em] text-white">Lanjut ke pembayaran</button>
        </div>
      </aside>`;
    document.body.appendChild(drawer);
    drawer.querySelector('[data-cart-backdrop]').addEventListener('click', closeCart);
    drawer.querySelector('[data-cart-close]').addEventListener('click', closeCart);
    bindCartDrawer(drawer);
    return drawer;
  }

  function openCart() {
    const drawer = ensureCartDrawer();
    const panel = drawer.querySelector('aside') || drawer.children[1];
    drawer.classList.remove('hidden');
    syncCartCount();
    requestAnimationFrame(() => panel.classList.remove('translate-x-full'));
  }

  function closeCart() {
    const drawer = document.getElementById('cartDrawer');
    if (!drawer) return;
    const panel = drawer.querySelector('aside') || drawer.children[1];
    panel.classList.add('translate-x-full');
    setTimeout(() => drawer.classList.add('hidden'), 300);
  }

  if (typeof window.toggleCart !== 'function') {
    window.toggleCart = () => {
      const drawer = ensureCartDrawer();
      if (drawer.classList.contains('hidden')) openCart();
      else closeCart();
    };
  }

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

  function setupCatalogControls() {
    const cards = [...document.querySelectorAll('[data-product-card]')];
    const filters = [...document.querySelectorAll('[data-category-filter]')];
    const sort = document.getElementById('catalog-sort');
    const total = document.querySelector('[data-catalog-count]');
    if (!cards.length) return;

    cards.forEach((card, index) => {
      card.dataset.catalogOrder = String(index);
      if (!card.dataset.popularity) card.dataset.popularity = String(cards.length - index);
    });
    let activeCategory = 'all';

    const applyFilters = () => {
      let visibleCount = 0;
      cards.forEach((card) => {
        const visible = activeCategory === 'all' || card.dataset.category === activeCategory;
        card.hidden = !visible;
        if (visible) visibleCount += 1;
      });
      if (total) total.textContent = String(visibleCount);
    };

    filters.forEach((button) => button.addEventListener('click', () => {
      activeCategory = button.dataset.categoryFilter;
      filters.forEach((filter) => {
        const active = filter === button;
        filter.setAttribute('aria-pressed', String(active));
        filter.classList.toggle('bg-brand-dark', active);
        filter.classList.toggle('text-white', active);
        filter.classList.toggle('border-brand-border', !active);
        filter.classList.toggle('text-brand-dark', !active);
      });
      applyFilters();
    }));

    if (sort) sort.addEventListener('change', () => {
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

  function setupHeaderActions() {
    const wishlist = document.getElementById('wishlist-btn');
    if (wishlist && !wishlist.dataset.navigationReady) {
      wishlist.dataset.navigationReady = 'true';
      wishlist.addEventListener('click', () => {
        const icon = wishlist.querySelector('iconify-icon');
        const active = wishlist.classList.toggle('is-wishlisted');
        if (icon) icon.setAttribute('icon', active ? 'mdi:heart' : 'lucide:heart');
        showToast(active ? 'DITAMBAHKAN KE WISHLIST' : 'DIHAPUS DARI WISHLIST');
      });
    }

    const cart = document.getElementById('cart-toggle-btn');
    if (cart && !cart.getAttribute('onclick') && !cart.dataset.cartDrawerReady) {
      cart.dataset.cartDrawerReady = 'true';
      cart.addEventListener('click', openCart);
    }
    bindCartDrawer(document.getElementById('cartDrawer'));

    document.querySelectorAll('button').forEach((button) => {
      const label = button.textContent.trim().toUpperCase();
      if (!label.includes('TAMBAH KE KERANJANG') || button.id === 'add-to-cart-btn' || button.dataset.cartHandler) return;
      button.dataset.cartHandler = 'shared';
      button.addEventListener('click', (event) => {
        event.preventDefault();
        event.stopPropagation();
        const card = button.closest('[data-product-card]');
        if (card) {
          addProductToCart({
            id: card.dataset.productId,
            name: card.querySelector('h3')?.textContent.trim() || 'Produk',
            price: card.dataset.productPrice,
            image: card.querySelector('img')?.src || '',
            color: card.dataset.productColor || '',
            size: card.dataset.productSize || ''
          }, 1);
        } else {
          showToast('DATA PRODUK TIDAK TERSEDIA');
        }
      });
    });

    syncCartCount();
  }

  function setupMobileNavigation() {
    document.querySelectorAll('header').forEach((header) => {
      const row = header.firstElementChild;
      const nav = header.querySelector(':scope > div > nav');
      if (!row || !nav || row.querySelector('[data-mobile-nav-toggle]')) return;

      const style = document.createElement('style');
      style.textContent = `
        .mobile-nav-panel { max-height: 0; overflow: hidden; opacity: 0; transition: max-height 240ms ease, opacity 180ms ease; }
        .mobile-nav-panel.is-open { max-height: 420px; opacity: 1; }
        .mobile-nav-panel a { display: block; border-top: 1px solid #E5E5EA; padding: 16px 24px; font-size: 11px; font-weight: 700; letter-spacing: .08em; text-transform: uppercase; }
        @media (max-width: 639px) {
          header > div:first-child > div:first-child { padding-left: 16px !important; padding-right: 16px !important; }
          #nav-logo-link { font-size: 14px !important; letter-spacing: .08em !important; }
          #wishlist-btn { width: 52px !important; }
          #cart-toggle-btn { width: 56px !important; }
          [data-mobile-nav-toggle] { width: 52px; padding-left: 8px; padding-right: 8px; }
        }
        @media (prefers-reduced-motion: reduce) { .mobile-nav-panel { transition: none; } }
      `;
      document.head.appendChild(style);

      const actions = row.lastElementChild;
      const toggle = document.createElement('button');
      toggle.type = 'button';
      toggle.textContent = 'MENU';
      toggle.setAttribute('aria-label', 'Buka menu navigasi');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.dataset.mobileNavToggle = 'true';
      toggle.className = 'lg:hidden px-5 text-[10px] font-bold tracking-widest text-brand-dark hover:bg-neutral-50 transition-colors';
      row.insertBefore(toggle, actions);

      const panel = document.createElement('div');
      panel.className = 'mobile-nav-panel lg:hidden bg-white';
      const links = [...nav.querySelectorAll(':scope > a'), ...nav.querySelectorAll('.group > div a')];
      links.forEach((link) => {
        const clone = link.cloneNode(true);
        clone.className = '';
        clone.addEventListener('click', () => {
          panel.classList.remove('is-open');
          toggle.setAttribute('aria-expanded', 'false');
        });
        panel.appendChild(clone);
      });
      header.appendChild(panel);

      toggle.addEventListener('click', () => {
        const open = panel.classList.toggle('is-open');
        toggle.setAttribute('aria-expanded', String(open));
      });
    });
  }

  function setupSmoothHashFallbacks() {
    document.querySelectorAll('a[href^="#"]').forEach((link) => {
      link.addEventListener('click', (event) => {
        const target = document.querySelector(link.getAttribute('href'));
        if (target) {
          event.preventDefault();
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    });
  }

  localizeLinks();
  setupProductCardLinks();
  setupProductDetail();
  setupDropdowns();
  setupMobileNavigation();
  setupHeaderActions();
  setupSmoothHashFallbacks();
  setupLookbookRail();
  setupCatalogControls();
})();
