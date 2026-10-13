/**
 * MOIZYSHOP - Application Logic & Controllers
 * Handles Storefront, Order Processing, Local Storage, Invoices & Calculators
 */

// Helper: Format Rupiah
function formatRupiah(number) {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(number);
}

// Local Storage Order Management
const STORAGE_KEY = 'moizyshop_orders';

function getStoredOrders() {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch (e) {
    console.error("Storage read error", e);
    return [];
  }
}

function saveOrderToStorage(order) {
  try {
    const orders = getStoredOrders();
    orders.unshift(order);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(orders.slice(0, 50))); // Keep last 50
  } catch (e) {
    console.error("Storage write error", e);
  }
}

function updateOrderStatus(invoiceId, newStatus) {
  try {
    const orders = getStoredOrders();
    const idx = orders.findIndex(o => o.invoiceId === invoiceId);
    if (idx !== -1) {
      orders[idx].status = newStatus;
      orders[idx].updatedAt = new Date().toISOString();
      localStorage.setItem(STORAGE_KEY, JSON.stringify(orders));
      return orders[idx];
    }
  } catch (e) {
    console.error("Storage update error", e);
  }
  return null;
}

function findOrder(query) {
  const clean = query.trim().toUpperCase();
  const orders = getStoredOrders();
  return orders.find(o => 
    o.invoiceId.toUpperCase() === clean || 
    (o.whatsapp && o.whatsapp.includes(query.trim())) ||
    (o.userId && o.userId.includes(query.trim()))
  );
}

// Global Notification Ticker (Live purchases toast)
function initLiveTicker() {
  const container = document.getElementById('live-ticker-container');
  if (!container) return;

  let tickerIndex = 0;
  function showNextTicker() {
    const item = LIVE_PURCHASES[tickerIndex % LIVE_PURCHASES.length];
    tickerIndex++;

    const toast = document.createElement('div');
    toast.className = 'flex items-center gap-3 bg-[#0a1533]/90 backdrop-blur-md border border-cyan-500/30 text-white px-4 py-2.5 rounded-full shadow-lg text-xs md:text-sm animate-bounce';
    toast.innerHTML = `
      <span class="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse"></span>
      <span><strong>${item.phone}</strong> baru saja beli <span class="text-cyan-400 font-semibold">${item.item}</span> (${item.game})</span>
      <span class="text-slate-400 text-[10px] hidden sm:inline">• ${item.time}</span>
    `;

    container.innerHTML = '';
    container.appendChild(toast);

    setTimeout(() => {
      toast.classList.remove('animate-bounce');
    }, 1000);
  }

  showNextTicker();
  setInterval(showNextTicker, 8000);
}

// Mobile Menu Navigation Toggle
function initMobileMenu() {
  const btn = document.getElementById('mobile-menu-btn');
  const drawer = document.getElementById('mobile-menu-drawer');
  const closeBtn = document.getElementById('close-mobile-menu');

  if (btn && drawer) {
    btn.addEventListener('click', () => {
      drawer.classList.remove('hidden');
      setTimeout(() => drawer.classList.add('opacity-100'), 10);
    });
  }

  if (closeBtn && drawer) {
    closeBtn.addEventListener('click', () => {
      drawer.classList.remove('opacity-100');
      setTimeout(() => drawer.classList.add('hidden'), 200);
    });
  }
}

// ==========================================
// STOREFRONT CONTROLLER (index.html)
// ==========================================
function initStorefront() {
  const catalogGrid = document.getElementById('game-catalog-grid');
  const flashSaleGrid = document.getElementById('flash-sale-grid');
  const searchInput = document.getElementById('game-search-input');
  const filterTabs = document.querySelectorAll('.category-filter-btn');

  if (!catalogGrid) return;

  function renderGames(filterCategory = 'all', searchQuery = '') {
    catalogGrid.innerHTML = '';

    const filtered = GAMES_DATA.filter(game => {
      const matchCat = filterCategory === 'all' || game.category === filterCategory;
      const matchSearch = searchQuery === '' || 
        game.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        game.publisher.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (game.shortName && game.shortName.toLowerCase().includes(searchQuery.toLowerCase()));
      return matchCat && matchSearch;
    });

    if (filtered.length === 0) {
      catalogGrid.innerHTML = `
        <div class="col-span-full py-12 text-center text-slate-400">
          <i class="fas fa-gamepad text-5xl mb-3 text-slate-600"></i>
          <p class="text-lg font-semibold">Game Tidak Ditemukan</p>
          <p class="text-sm">Coba cari dengan kata kunci lain seperti "MLBB", "Free Fire", atau "Valorant".</p>
        </div>
      `;
      return;
    }

    filtered.forEach(game => {
      const card = document.createElement('a');
      card.href = `order.html?game=${game.id}`;
      card.className = 'game-card group relative bg-[#0f1c3f]/80 rounded-2xl border border-sky-950/80 hover:border-cyan-400/60 overflow-hidden flex flex-col p-2.5 sm:p-3 shadow-lg hover:shadow-cyan-500/10 transition-all duration-300';
      
      card.innerHTML = `
        <div class="relative w-full aspect-[4/5] rounded-xl overflow-hidden bg-slate-900 mb-2.5">
          <img src="${game.image}" alt="${game.name}" class="w-full h-full object-cover group-hover:scale-108 transition-transform duration-500" loading="lazy">
          <div class="absolute inset-0 bg-gradient-to-t from-[#070d1e] via-transparent to-black/30"></div>
          
          ${game.badge ? `
            <span class="absolute top-2 left-2 text-[10px] font-bold text-white px-2 py-0.5 rounded-full ${game.badgeColor} shadow-md uppercase tracking-wider">
              ${game.badge}
            </span>
          ` : ''}

          <div class="absolute bottom-2 left-2 right-2 flex items-center justify-between text-white">
            <span class="text-[11px] font-medium bg-black/60 backdrop-blur-md px-2 py-0.5 rounded-md text-cyan-300 border border-cyan-500/20">
              ${game.currency}
            </span>
            <span class="text-[11px] bg-emerald-500/80 text-white font-bold px-1.5 py-0.5 rounded flex items-center gap-1">
              <i class="fas fa-bolt text-[9px]"></i> 1-3s
            </span>
          </div>
        </div>

        <div class="flex-1 flex flex-col justify-between px-1">
          <div>
            <p class="text-[11px] font-semibold text-cyan-400 uppercase tracking-wider truncate">${game.publisher}</p>
            <h3 class="font-bold text-sm sm:text-base text-white group-hover:text-cyan-300 transition-colors line-clamp-1">
              ${game.name}
            </h3>
          </div>
          <div class="mt-2.5 pt-2 border-t border-slate-800/80 flex items-center justify-between">
            <span class="text-[11px] text-slate-400">Mulai dari</span>
            <span class="text-xs sm:text-sm font-bold text-amber-400">
              ${formatRupiah(game.items[0]?.price || 10000)}
            </span>
          </div>
        </div>
      `;
      catalogGrid.appendChild(card);
    });
  }

  // Flash Sale Render
  if (flashSaleGrid) {
    const flashGames = GAMES_DATA.filter(g => g.isFlashSale);
    flashSaleGrid.innerHTML = '';
    flashGames.forEach(game => {
      const hotItem = game.items.find(i => i.isHot) || game.items[0];
      const discountPct = Math.round(((hotItem.originalPrice - hotItem.price) / hotItem.originalPrice) * 100);

      const fCard = document.createElement('a');
      fCard.href = `order.html?game=${game.id}`;
      fCard.className = 'group relative flex flex-col sm:flex-row items-center gap-3 bg-gradient-to-br from-[#10224d] to-[#0c1838] p-3 rounded-2xl border border-amber-500/30 hover:border-amber-400 hover:shadow-[0_0_20px_rgba(251,191,36,0.2)] transition-all';
      fCard.innerHTML = `
        <div class="w-full sm:w-24 aspect-square rounded-xl overflow-hidden relative shrink-0">
          <img src="${game.image}" alt="${game.name}" class="w-full h-full object-cover group-hover:scale-105 transition-transform">
          <span class="absolute top-1 left-1 bg-rose-600 text-[10px] font-black text-white px-1.5 py-0.5 rounded shadow">
            -${discountPct}%
          </span>
        </div>
        <div class="flex-1 min-w-0 text-left w-full">
          <span class="text-[10px] font-bold text-amber-400 uppercase tracking-wider flex items-center gap-1">
            <i class="fas fa-fire"></i> Flash Deal
          </span>
          <h4 class="font-bold text-sm text-white truncate">${game.name}</h4>
          <p class="text-xs text-slate-300 font-medium truncate">${hotItem.name}</p>
          <div class="mt-1 flex items-baseline gap-2">
            <span class="text-amber-400 font-bold text-sm">${formatRupiah(hotItem.price)}</span>
            <span class="text-slate-500 text-[11px] line-through">${formatRupiah(hotItem.originalPrice)}</span>
          </div>
          <div class="w-full bg-slate-800 h-1.5 rounded-full mt-2 overflow-hidden">
            <div class="bg-gradient-to-r from-amber-500 to-rose-500 h-full w-[85%] rounded-full"></div>
          </div>
          <p class="text-[9px] text-amber-300/80 mt-0.5">Tersisa 12 kupon promo</p>
        </div>
      `;
      flashSaleGrid.appendChild(fCard);
    });
  }

  // Initial render
  renderGames('all', '');

  // Filter Tab clicks
  filterTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      filterTabs.forEach(t => {
        t.classList.remove('bg-cyan-500', 'text-slate-950', 'border-cyan-400');
        t.classList.add('bg-[#0f1c3f]/80', 'text-slate-300', 'border-sky-900/50');
      });
      tab.classList.remove('bg-[#0f1c3f]/80', 'text-slate-300', 'border-sky-900/50');
      tab.classList.add('bg-cyan-500', 'text-slate-950', 'border-cyan-400');

      const cat = tab.getAttribute('data-category');
      renderGames(cat, searchInput ? searchInput.value : '');
    });
  });

  // Search Input live typing
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      const activeTab = document.querySelector('.category-filter-btn.bg-cyan-500');
      const cat = activeTab ? activeTab.getAttribute('data-category') : 'all';
      renderGames(cat, e.target.value);
    });
  }
}

// ==========================================
// DEDICATED ORDER CONTROLLER (order.html)
// ==========================================
let currentOrderState = {
  game: null,
  accountData: {},
  selectedItem: null,
  selectedPayment: null,
  appliedPromo: null,
  whatsapp: '',
  subtotal: 0,
  fee: 0,
  discount: 0,
  total: 0
};

function initOrderPage() {
  const urlParams = new URLSearchParams(window.location.search);
  const gameId = urlParams.get('game') || 'mobile-legends';
  
  const game = GAMES_DATA.find(g => g.id === gameId) || GAMES_DATA[0];
  currentOrderState.game = game;

  // Render Game Header
  renderGameHero(game);

  // Render Step 1: Account Input Fields
  renderAccountFields(game);

  // Render Step 2: Denominations
  renderDenominations(game);

  // Render Step 3: Payment Methods
  renderPaymentMethods();

  // Setup Promo Code Listener
  setupPromoCode();

  // Setup WhatsApp Listener & Submit Buttons
  setupCheckoutListeners();

  // Setup ID Guide Modal
  setupGuideModal(game);

  // Default select first item & recommended payment
  if (game.items && game.items.length > 0) {
    selectDenomination(game.items[0]);
  }
  const qrisMethod = PAYMENT_METHODS[0].items[0];
  if (qrisMethod) {
    selectPayment(qrisMethod);
  }
}

function renderGameHero(game) {
  const titleEl = document.getElementById('order-game-title');
  const pubEl = document.getElementById('order-game-publisher');
  const bannerImg = document.getElementById('order-game-banner');
  const badgeEl = document.getElementById('order-game-badge');
  const currEl = document.getElementById('order-game-currency');

  if (titleEl) titleEl.textContent = game.name;
  if (pubEl) pubEl.textContent = game.publisher;
  if (bannerImg) bannerImg.src = game.banner || game.image;
  if (badgeEl && game.badge) {
    badgeEl.textContent = game.badge;
    badgeEl.className = `text-xs font-bold text-white px-2.5 py-1 rounded-full ${game.badgeColor || 'bg-sky-600'} shadow-md`;
  }
  if (currEl) currEl.textContent = `Top Up Resmi ${game.currency}`;
}

function renderAccountFields(game) {
  const container = document.getElementById('account-fields-container');
  if (!container) return;

  container.innerHTML = '';
  const fields = game.fields || [{ id: 'userId', label: 'User ID', placeholder: 'Masukkan ID Akun', required: true }];

  fields.forEach(field => {
    const wrap = document.createElement('div');
    wrap.className = 'w-full';

    if (field.type === 'select') {
      wrap.innerHTML = `
        <label class="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-1.5">
          ${field.label} ${field.required ? '<span class="text-rose-400">*</span>' : ''}
        </label>
        <select id="input-${field.id}" class="w-full bg-[#0a1329] border border-sky-900/80 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-cyan-400 transition-colors text-sm">
          ${field.options.map(opt => `<option value="${opt}">${opt}</option>`).join('')}
        </select>
      `;
    } else {
      wrap.innerHTML = `
        <label class="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-1.5">
          ${field.label} ${field.required ? '<span class="text-rose-400">*</span>' : ''}
        </label>
        <input 
          type="${field.type || 'text'}" 
          id="input-${field.id}" 
          placeholder="${field.placeholder}" 
          class="w-full bg-[#0a1329] border border-sky-900/80 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400 transition-colors text-sm font-medium"
        />
      `;
    }
    container.appendChild(wrap);
  });

  // Nickname check simulation feedback
  const feedbackEl = document.createElement('div');
  feedbackEl.id = 'nickname-feedback';
  feedbackEl.className = 'col-span-full hidden text-xs font-semibold px-3 py-2 rounded-lg mt-1';
  container.appendChild(feedbackEl);

  // Add auto-nickname check on blur of first input
  const firstInput = document.getElementById(`input-${fields[0].id}`);
  if (firstInput) {
    firstInput.addEventListener('blur', () => {
      const val = firstInput.value.trim();
      if (val.length >= 4) {
        feedbackEl.className = 'col-span-full flex items-center gap-2 text-xs font-semibold px-3 py-2 rounded-lg mt-1 bg-cyan-950/60 border border-cyan-500/40 text-cyan-300';
        feedbackEl.innerHTML = `<i class="fas fa-spinner fa-spin"></i> Memeriksa Nickname Game...`;

        setTimeout(() => {
          const mockNames = ['MOIZY_PRO_99', 'ShadowHunter', 'SkyWalker_ID', 'NightsWatch', 'Valkyrie_King'];
          const randName = mockNames[Math.floor(Math.random() * mockNames.length)];
          feedbackEl.className = 'col-span-full flex items-center gap-2 text-xs font-semibold px-3 py-2 rounded-lg mt-1 bg-emerald-950/60 border border-emerald-500/40 text-emerald-300';
          feedbackEl.innerHTML = `<i class="fas fa-check-circle text-emerald-400"></i> Nickname Terdeteksi: <strong>${randName}</strong>`;
          currentOrderState.accountData.nickname = randName;
        }, 600);
      }
    });
  }
}

function renderDenominations(game) {
  const container = document.getElementById('denominations-container');
  const tabsContainer = document.getElementById('denom-tabs-container');
  if (!container) return;

  // Render Tabs
  if (tabsContainer && game.categories) {
    tabsContainer.innerHTML = '';
    game.categories.forEach((cat, index) => {
      const tab = document.createElement('button');
      tab.type = 'button';
      tab.className = `px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
        index === 0 ? 'bg-cyan-500 text-slate-950 shadow-md shadow-cyan-500/20' : 'bg-[#0a1329] text-slate-300 hover:text-white border border-sky-950'
      }`;
      tab.textContent = cat;
      tab.addEventListener('click', () => {
        tabsContainer.querySelectorAll('button').forEach(b => {
          b.className = 'px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all bg-[#0a1329] text-slate-300 hover:text-white border border-sky-950';
        });
        tab.className = 'px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all bg-cyan-500 text-slate-950 shadow-md shadow-cyan-500/20';
        renderItemsByCat(cat);
      });
      tabsContainer.appendChild(tab);
    });
  }

  function renderItemsByCat(filterCat) {
    container.innerHTML = '';
    const filteredItems = (filterCat === 'Semua Nominal' || !filterCat)
      ? game.items 
      : game.items.filter(i => i.category === filterCat);

    filteredItems.forEach(item => {
      const card = document.createElement('div');
      const isSelected = currentOrderState.selectedItem && currentOrderState.selectedItem.id === item.id;
      
      card.className = `selectable-card relative p-3 sm:p-4 rounded-2xl flex flex-col justify-between overflow-hidden ${isSelected ? 'selected' : ''}`;
      card.id = `item-card-${item.id}`;

      card.innerHTML = `
        <div class="check-indicator absolute top-2 right-2 w-5 h-5 rounded-full bg-cyan-400 text-slate-950 flex items-center justify-center text-xs opacity-0 transition-transform transform scale-50">
          <i class="fas fa-check"></i>
        </div>

        ${item.isHot ? `
          <span class="absolute -top-1 -left-1 bg-gradient-to-r from-amber-500 to-rose-500 text-[9px] font-black text-white px-2 py-0.5 rounded-br-lg shadow">
            POPULER
          </span>
        ` : ''}

        <div class="mt-1">
          <div class="flex items-center gap-2 mb-1">
            <span class="text-cyan-400 text-lg">💎</span>
            <h4 class="font-bold text-sm sm:text-base text-white">${item.name}</h4>
          </div>
          ${item.bonus ? `
            <span class="inline-block text-[10px] font-semibold text-emerald-400 bg-emerald-950/60 border border-emerald-500/30 px-2 py-0.5 rounded-md">
              ${item.bonus}
            </span>
          ` : ''}
        </div>

        <div class="mt-3 pt-2 border-t border-slate-800/80 flex items-baseline justify-between">
          <span class="text-xs text-slate-400 font-medium">Harga:</span>
          <div class="text-right">
            ${item.originalPrice ? `
              <span class="block text-[10px] text-slate-500 line-through">${formatRupiah(item.originalPrice)}</span>
            ` : ''}
            <span class="text-sm sm:text-base font-extrabold text-amber-400">${formatRupiah(item.price)}</span>
          </div>
        </div>
      `;

      card.addEventListener('click', () => selectDenomination(item));
      container.appendChild(card);
    });
  }

  renderItemsByCat('Semua Nominal');
}

function selectDenomination(item) {
  currentOrderState.selectedItem = item;
  
  // Highlight UI
  document.querySelectorAll('#denominations-container .selectable-card').forEach(card => {
    card.classList.remove('selected');
  });
  const activeCard = document.getElementById(`item-card-${item.id}`);
  if (activeCard) activeCard.classList.add('selected');

  calculateTotals();
}

function renderPaymentMethods() {
  const container = document.getElementById('payment-methods-container');
  if (!container) return;

  container.innerHTML = '';

  PAYMENT_METHODS.forEach((group, gIdx) => {
    const groupWrap = document.createElement('div');
    groupWrap.className = 'mb-4';

    groupWrap.innerHTML = `
      <div class="flex items-center justify-between mb-2">
        <h4 class="text-xs font-extrabold text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
          <span class="w-1.5 h-3 bg-cyan-400 rounded-sm"></span> ${group.group}
        </h4>
        <span class="text-[10px] text-cyan-400 font-semibold">${group.badge}</span>
      </div>
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5" id="pay-group-${gIdx}"></div>
    `;

    container.appendChild(groupWrap);
    const subContainer = document.getElementById(`pay-group-${gIdx}`);

    group.items.forEach(method => {
      const card = document.createElement('div');
      const isSelected = currentOrderState.selectedPayment && currentOrderState.selectedPayment.id === method.id;

      card.className = `selectable-card relative p-3 rounded-xl flex items-center justify-between ${isSelected ? 'selected' : ''}`;
      card.id = `pay-card-${method.id}`;

      card.innerHTML = `
        <div class="check-indicator absolute top-2 right-2 w-4 h-4 rounded-full bg-cyan-400 text-slate-950 flex items-center justify-center text-[10px] opacity-0 transition-transform transform scale-50">
          <i class="fas fa-check"></i>
        </div>

        <div class="flex items-center gap-3">
          <div class="w-12 h-8 rounded-lg bg-white p-1 flex items-center justify-center shrink-0 shadow-sm border border-slate-200">
            <img src="${method.icon}" alt="${method.name}" class="max-h-6 max-w-full object-contain">
          </div>
          <div>
            <h5 class="text-xs sm:text-sm font-bold text-white flex items-center gap-1.5">
              ${method.name}
              ${method.recommended ? '<span class="text-[9px] bg-cyan-500/20 text-cyan-300 border border-cyan-400/30 px-1.5 py-0.2 rounded font-semibold">REKOMENDASI</span>' : ''}
            </h5>
            <p class="text-[10px] text-slate-400">${method.subtext}</p>
          </div>
        </div>

        <div class="text-right pl-2">
          <span class="text-[10px] text-slate-400 block">Biaya:</span>
          <span class="text-xs font-bold ${method.fee === 0 ? 'text-emerald-400' : 'text-slate-300'}">
            ${method.fee === 0 ? 'Gratis' : formatRupiah(method.fee)}
          </span>
        </div>
      `;

      card.addEventListener('click', () => selectPayment(method));
      subContainer.appendChild(card);
    });
  });
}

function selectPayment(method) {
  currentOrderState.selectedPayment = method;

  document.querySelectorAll('#payment-methods-container .selectable-card').forEach(card => {
    card.classList.remove('selected');
  });
  const activeCard = document.getElementById(`pay-card-${method.id}`);
  if (activeCard) activeCard.classList.add('selected');

  calculateTotals();
}

function setupPromoCode() {
  const promoInput = document.getElementById('promo-input');
  const promoBtn = document.getElementById('promo-apply-btn');
  const promoMessage = document.getElementById('promo-message');

  if (!promoBtn) return;

  promoBtn.addEventListener('click', () => {
    const code = promoInput.value.trim().toUpperCase();
    if (!code) {
      showPromoMessage('Masukkan kode promo terlebih dahulu!', 'text-rose-400');
      return;
    }

    const found = PROMO_CODES.find(p => p.code === code);
    if (!found) {
      showPromoMessage('Kode promo tidak valid atau telah berakhir.', 'text-rose-400');
      currentOrderState.appliedPromo = null;
      calculateTotals();
      return;
    }

    const subtotal = currentOrderState.selectedItem ? currentOrderState.selectedItem.price : 0;
    if (found.minSpend && subtotal < found.minSpend) {
      showPromoMessage(`Minimal belanja ${formatRupiah(found.minSpend)} untuk menggunakan kode ini.`, 'text-amber-400');
      currentOrderState.appliedPromo = null;
      calculateTotals();
      return;
    }

    currentOrderState.appliedPromo = found;
    showPromoMessage(`Kode ${found.code} berhasil dipasang! ${found.description}`, 'text-emerald-400');
    calculateTotals();
  });

  function showPromoMessage(msg, colorClass) {
    if (promoMessage) {
      promoMessage.className = `text-xs font-semibold mt-2 ${colorClass}`;
      promoMessage.textContent = msg;
    }
  }
}

function calculateTotals() {
  const item = currentOrderState.selectedItem;
  const payment = currentOrderState.selectedPayment;
  const promo = currentOrderState.appliedPromo;

  const subtotal = item ? item.price : 0;
  const fee = payment ? payment.fee : 0;
  
  let discount = 0;
  if (promo && subtotal > 0) {
    if (promo.discountNominal) {
      discount = promo.discountNominal;
    } else if (promo.discountPercent) {
      discount = Math.round((subtotal * promo.discountPercent) / 100);
      if (promo.maxDiscount && discount > promo.maxDiscount) {
        discount = promo.maxDiscount;
      }
    }
  }

  const grandTotal = Math.max(0, subtotal + fee - discount);

  currentOrderState.subtotal = subtotal;
  currentOrderState.fee = fee;
  currentOrderState.discount = discount;
  currentOrderState.total = grandTotal;

  // Update UI Elements
  updateOrderSummaryUI();
}

function updateOrderSummaryUI() {
  const summaryItem = document.getElementById('summary-item-name');
  const summarySubtotal = document.getElementById('summary-subtotal');
  const summaryFee = document.getElementById('summary-fee');
  const summaryDiscountRow = document.getElementById('summary-discount-row');
  const summaryDiscount = document.getElementById('summary-discount');
  const summaryTotal = document.getElementById('summary-total');
  const mobileBarTotal = document.getElementById('mobile-bottom-total');

  if (summaryItem) {
    summaryItem.textContent = currentOrderState.selectedItem 
      ? `${currentOrderState.selectedItem.name}`
      : 'Pilih nominal terlebih dahulu';
  }

  if (summarySubtotal) summarySubtotal.textContent = formatRupiah(currentOrderState.subtotal);
  if (summaryFee) summaryFee.textContent = currentOrderState.fee === 0 ? 'Gratis' : formatRupiah(currentOrderState.fee);
  
  if (summaryDiscountRow && summaryDiscount) {
    if (currentOrderState.discount > 0) {
      summaryDiscountRow.classList.remove('hidden');
      summaryDiscount.textContent = `- ${formatRupiah(currentOrderState.discount)}`;
    } else {
      summaryDiscountRow.classList.add('hidden');
    }
  }

  if (summaryTotal) summaryTotal.textContent = formatRupiah(currentOrderState.total);
  if (mobileBarTotal) mobileBarTotal.textContent = formatRupiah(currentOrderState.total);
}

function setupCheckoutListeners() {
  const submitBtn = document.getElementById('checkout-submit-btn');
  const mobileSubmitBtn = document.getElementById('mobile-checkout-submit-btn');

  function handleCheckoutClick() {
    validateAndOpenModal();
  }

  if (submitBtn) submitBtn.addEventListener('click', handleCheckoutClick);
  if (mobileSubmitBtn) mobileSubmitBtn.addEventListener('click', handleCheckoutClick);
}

function validateAndOpenModal() {
  const game = currentOrderState.game;
  const fields = game.fields || [];

  // Validate fields
  const accountData = {};
  for (let f of fields) {
    const inputEl = document.getElementById(`input-${f.id}`);
    if (!inputEl || !inputEl.value.trim()) {
      alert(`Mohon lengkapi data ${f.label} terlebih dahulu!`);
      if (inputEl) inputEl.focus();
      return;
    }
    accountData[f.id] = inputEl.value.trim();
  }

  if (!currentOrderState.selectedItem) {
    alert('Silakan pilih nominal top up terlebih dahulu!');
    return;
  }

  if (!currentOrderState.selectedPayment) {
    alert('Silakan pilih metode pembayaran terlebih dahulu!');
    return;
  }

  const waInput = document.getElementById('whatsapp-input');
  if (!waInput || !waInput.value.trim()) {
    alert('Mohon masukkan nomor WhatsApp untuk menerima bukti pembayaran!');
    if (waInput) waInput.focus();
    return;
  }

  currentOrderState.accountData = { ...currentOrderState.accountData, ...accountData };
  currentOrderState.whatsapp = waInput.value.trim();

  // Open Confirmation Modal
  openConfirmationModal();
}

function openConfirmationModal() {
  const modal = document.getElementById('checkout-confirm-modal');
  if (!modal) return;

  const mGame = document.getElementById('modal-conf-game');
  const mUser = document.getElementById('modal-conf-user');
  const mItem = document.getElementById('modal-conf-item');
  const mPay = document.getElementById('modal-conf-payment');
  const mTotal = document.getElementById('modal-conf-total');
  const mWa = document.getElementById('modal-conf-wa');

  const accString = Object.entries(currentOrderState.accountData)
    .filter(([k]) => k !== 'nickname')
    .map(([k, v]) => `${v}`)
    .join(' / ');

  const nick = currentOrderState.accountData.nickname || 'Pemain Terverifikasi';

  if (mGame) mGame.textContent = currentOrderState.game.name;
  if (mUser) mUser.textContent = `${accString} (${nick})`;
  if (mItem) mItem.textContent = currentOrderState.selectedItem.name;
  if (mPay) mPay.textContent = currentOrderState.selectedPayment.name;
  if (mTotal) mTotal.textContent = formatRupiah(currentOrderState.total);
  if (mWa) mWa.textContent = currentOrderState.whatsapp;

  modal.classList.remove('hidden');

  // Cancel & Confirm bindings
  const cancelBtn = document.getElementById('modal-conf-cancel');
  const confirmBtn = document.getElementById('modal-conf-proceed');

  if (cancelBtn) {
    cancelBtn.onclick = () => modal.classList.add('hidden');
  }

  if (confirmBtn) {
    confirmBtn.onclick = () => {
      modal.classList.add('hidden');
      createOfficialOrder();
    };
  }
}

function createOfficialOrder() {
  const invoiceNum = 'MOIZY-' + Math.floor(100000 + Math.random() * 900000);
  const now = new Date();

  const newOrder = {
    invoiceId: invoiceNum,
    createdAt: now.toISOString(),
    status: 'MENUNGGU_PEMBAYARAN',
    gameId: currentOrderState.game.id,
    gameName: currentOrderState.game.name,
    gamePublisher: currentOrderState.game.publisher,
    accountData: currentOrderState.accountData,
    item: currentOrderState.selectedItem,
    payment: currentOrderState.selectedPayment,
    promo: currentOrderState.appliedPromo ? currentOrderState.appliedPromo.code : null,
    subtotal: currentOrderState.subtotal,
    fee: currentOrderState.fee,
    discount: currentOrderState.discount,
    total: currentOrderState.total,
    whatsapp: currentOrderState.whatsapp,
    expiredAt: new Date(now.getTime() + 15 * 60 * 1000).toISOString() // 15 mins
  };

  saveOrderToStorage(newOrder);

  // Sync to Backend REST API if connected
  if (typeof MoizyAPI !== 'undefined') {
    MoizyAPI.createOrder(newOrder);
  }

  // Show Payment Action Modal / Screen
  showPaymentProcessingScreen(newOrder);
}

function showPaymentProcessingScreen(order) {
  const payModal = document.getElementById('payment-active-modal');
  if (!payModal) return;

  const invNumEl = document.getElementById('pay-invoice-number');
  const payTotalEl = document.getElementById('pay-total-amount');
  const payMethodEl = document.getElementById('pay-method-name');
  const payDetailBox = document.getElementById('pay-specific-details');
  const payStatusBadge = document.getElementById('pay-status-badge');

  if (invNumEl) invNumEl.textContent = order.invoiceId;
  if (payTotalEl) payTotalEl.textContent = formatRupiah(order.total);
  if (payMethodEl) payMethodEl.textContent = order.payment.name;

  // Render specific payment detail (QRIS or VA Number or Alfamart Code)
  if (payDetailBox) {
    if (order.payment.type === 'qris') {
      payDetailBox.innerHTML = `
        <div class="text-center p-4 bg-white rounded-2xl shadow-inner max-w-xs mx-auto">
          <div class="flex items-center justify-between mb-2 px-2">
            <span class="text-xs font-bold text-slate-800">QRIS NASIONAL</span>
            <span class="text-[10px] text-slate-500 font-semibold">NMID: ID10203049182</span>
          </div>
          <div class="p-2 border-2 border-slate-300 rounded-xl bg-white flex items-center justify-center">
            <!-- Simulated High Definition QRIS SVG -->
            <svg class="w-52 h-52" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect width="100" height="100" fill="white"/>
              <!-- Corner boxes -->
              <rect x="5" y="5" width="26" height="26" fill="black"/>
              <rect x="8" y="8" width="20" height="20" fill="white"/>
              <rect x="12" y="12" width="12" height="12" fill="black"/>
              
              <rect x="69" y="5" width="26" height="26" fill="black"/>
              <rect x="72" y="8" width="20" height="20" fill="white"/>
              <rect x="76" y="12" width="12" height="12" fill="black"/>
              
              <rect x="5" y="69" width="26" height="26" fill="black"/>
              <rect x="8" y="72" width="20" height="20" fill="white"/>
              <rect x="12" y="76" width="12" height="12" fill="black"/>

              <!-- Dense QR Matrix Simulation -->
              <rect x="36" y="6" width="5" height="5" fill="black"/>
              <rect x="45" y="6" width="5" height="5" fill="black"/>
              <rect x="55" y="6" width="7" height="5" fill="black"/>
              <rect x="36" y="16" width="8" height="5" fill="black"/>
              <rect x="50" y="16" width="10" height="5" fill="black"/>
              <rect x="40" y="25" width="20" height="5" fill="black"/>

              <rect x="6" y="38" width="88" height="4" fill="black"/>
              <rect x="12" y="46" width="16" height="6" fill="black"/>
              <rect x="34" y="46" width="30" height="8" fill="black"/>
              <rect x="70" y="46" width="18" height="6" fill="black"/>
              <rect x="6" y="58" width="24" height="5" fill="black"/>
              <rect x="36" y="58" width="14" height="6" fill="black"/>
              <rect x="56" y="58" width="28" height="5" fill="black"/>

              <rect x="36" y="70" width="12" height="10" fill="black"/>
              <rect x="52" y="70" width="18" height="6" fill="black"/>
              <rect x="74" y="70" width="20" height="8" fill="black"/>
              <rect x="36" y="84" width="24" height="8" fill="black"/>
              <rect x="66" y="82" width="28" height="12" fill="black"/>
            </svg>
          </div>
          <p class="text-[11px] text-slate-600 mt-2 font-medium">Buka aplikasi E-Wallet / Mobile Banking Anda, lalu Scan QR di atas</p>
          <span class="inline-block mt-1 text-[10px] text-cyan-600 font-bold bg-cyan-50 px-2 py-0.5 rounded">Otomatis Verifikasi 1-3 Detik</span>
        </div>
      `;
    } else if (order.payment.type === 'va') {
      const vaNum = '88019' + Math.floor(10000000 + Math.random() * 90000000);
      payDetailBox.innerHTML = `
        <div class="bg-[#0a1533] p-4 rounded-2xl border border-sky-800 text-left">
          <p class="text-xs text-slate-400 font-medium">Nomor Virtual Account:</p>
          <div class="flex items-center justify-between mt-1 mb-3">
            <span class="text-xl sm:text-2xl font-mono font-extrabold text-cyan-300 tracking-wider">${vaNum}</span>
            <button onclick="navigator.clipboard.writeText('${vaNum}'); alert('Nomor VA Berhasil Disalin!');" class="text-xs bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1">
              <i class="far fa-copy"></i> Salin
            </button>
          </div>
          <p class="text-[11px] text-slate-400">Pembayaran dapat dilakukan dari ATM, Internet Banking, atau Mobile Banking.</p>
        </div>
      `;
    } else {
      const payCode = 'PAY-' + Math.floor(10000000 + Math.random() * 90000000);
      payDetailBox.innerHTML = `
        <div class="bg-[#0a1533] p-4 rounded-2xl border border-sky-800 text-left">
          <p class="text-xs text-slate-400 font-medium">Kode Pembayaran Kasir:</p>
          <div class="flex items-center justify-between mt-1 mb-3">
            <span class="text-xl sm:text-2xl font-mono font-extrabold text-amber-400 tracking-wider">${payCode}</span>
            <button onclick="navigator.clipboard.writeText('${payCode}'); alert('Kode Berhasil Disalin!');" class="text-xs bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1">
              <i class="far fa-copy"></i> Salin
            </button>
          </div>
          <p class="text-[11px] text-slate-400">Tunjukkan kode bayar ini ke kasir ${order.payment.name} dan katakan pembayaran tagihan MOIZYSHOP.</p>
        </div>
      `;
    }
  }

  // 15-Minute Countdown Timer
  startPaymentCountdown(15 * 60);

  // Status simulation button
  const simulateBtn = document.getElementById('simulate-paid-btn');
  const printReceiptBtn = document.getElementById('print-receipt-btn');

  if (simulateBtn) {
    simulateBtn.onclick = () => {
      simulateBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Menunggu Verifikasi Bank...';
      simulateBtn.disabled = true;

      setTimeout(() => {
        updateOrderStatus(order.invoiceId, 'SUKSES');
        if (typeof MoizyAPI !== 'undefined') {
          MoizyAPI.simulatePayment(order.invoiceId);
        }
        if (payStatusBadge) {
          payStatusBadge.className = 'text-xs font-bold px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-400/30';
          payStatusBadge.textContent = 'PEMBAYARAN BERHASIL (SUKSES)';
        }

        // Show Success View
        simulateBtn.parentElement.innerHTML = `
          <div class="text-center p-4 bg-emerald-950/40 border border-emerald-500/40 rounded-2xl">
            <div class="w-14 h-14 rounded-full bg-emerald-500 text-slate-950 flex items-center justify-center text-2xl mx-auto mb-2 animate-bounce">
              <i class="fas fa-check"></i>
            </div>
            <h4 class="text-lg font-extrabold text-white">TOP UP BERHASIL DIKIRIM!</h4>
            <p class="text-xs text-emerald-300 mt-1">Item telah masuk ke akun game Anda secara otomatis. Terima kasih telah berbelanja di MOIZYSHOP!</p>
            <div class="flex flex-wrap items-center justify-center gap-3 mt-4">
              <button onclick="window.print()" class="text-xs font-bold bg-slate-800 hover:bg-slate-700 text-white px-4 py-2.5 rounded-xl border border-sky-800 flex items-center gap-2">
                <i class="fas fa-print"></i> Cetak / Simpan Nota
              </button>
              <a href="tracking.html?invoice=${order.invoiceId}" class="text-xs font-bold bg-cyan-500 hover:bg-cyan-400 text-slate-950 px-4 py-2.5 rounded-xl shadow-lg shadow-cyan-500/20 flex items-center gap-2">
                <i class="fas fa-receipt"></i> Lacak Status Pesanan
              </a>
            </div>
          </div>
        `;
      }, 1500);
    };
  }

  payModal.classList.remove('hidden');

  const closePayModal = document.getElementById('close-pay-modal');
  if (closePayModal) {
    closePayModal.onclick = () => payModal.classList.add('hidden');
  }
}

let paymentCountdownInterval = null;

function startPaymentCountdown(totalSeconds) {
  const timerEl = document.getElementById('payment-countdown-timer');
  if (!timerEl) return;

  if (paymentCountdownInterval) {
    clearInterval(paymentCountdownInterval);
  }

  let remain = totalSeconds;
  paymentCountdownInterval = setInterval(() => {
    remain--;
    if (remain <= 0) {
      clearInterval(paymentCountdownInterval);
      timerEl.textContent = '00:00 (Kedaluwarsa)';
      return;
    }
    const mins = Math.floor(remain / 60);
    const secs = remain % 60;
    timerEl.textContent = `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  }, 1000);
}

function setupGuideModal(game) {
  const guideBtn = document.getElementById('btn-show-id-guide');
  const modal = document.getElementById('id-guide-modal');
  const closeBtn = document.getElementById('close-id-guide');
  const guideText = document.getElementById('guide-modal-text');
  const guideTitle = document.getElementById('guide-modal-title');

  if (guideBtn && modal) {
    guideBtn.addEventListener('click', () => {
      if (guideTitle) guideTitle.textContent = `Cara Menemukan User ID ${game.name}`;
      if (guideText) guideText.textContent = game.guide ? game.guide.text : 'Buka menu profil game Anda untuk menemukan ID akun.';
      modal.classList.remove('hidden');
    });
  }

  if (closeBtn && modal) {
    closeBtn.addEventListener('click', () => modal.classList.add('hidden'));
  }
}

// ==========================================
// ORDER TRACKING CONTROLLER (tracking.html)
// ==========================================
function initTrackingPage() {
  const form = document.getElementById('tracking-search-form');
  const input = document.getElementById('tracking-search-input');
  const resultContainer = document.getElementById('tracking-result-box');
  const recentContainer = document.getElementById('recent-orders-list');

  // Check URL query param e.g. tracking.html?invoice=MOIZY-123456
  const urlParams = new URLSearchParams(window.location.search);
  const qInvoice = urlParams.get('invoice');
  if (qInvoice && input) {
    input.value = qInvoice;
    performTrack(qInvoice);
  }

  // Render recent orders from local storage
  renderRecentOrders();

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const query = input.value.trim();
      if (!query) {
        alert('Masukkan nomor invoice atau nomor WhatsApp!');
        return;
      }
      performTrack(query);
    });
  }

  async function performTrack(query) {
    if (!resultContainer) return;
    let order = findOrder(query);

    if (!order && typeof MoizyAPI !== 'undefined' && MoizyAPI.isBackendAvailable) {
      order = await MoizyAPI.getOrder(query);
    }

    if (!order) {
      resultContainer.classList.remove('hidden');
      resultContainer.innerHTML = `
        <div class="text-center py-10 bg-[#0f1c3f] rounded-2xl border border-sky-900/60 p-6">
          <i class="fas fa-search-minus text-4xl text-slate-500 mb-3"></i>
          <h4 class="text-base font-bold text-white">Pesanan Tidak Ditemukan</h4>
          <p class="text-xs text-slate-400 mt-1">Nomor invoice atau kontak "<strong>${query}</strong>" tidak terdaftar di sistem.</p>
        </div>
      `;
      return;
    }

    const isSuccess = order.status === 'SUKSES';
    const statusText = isSuccess ? 'Transaksi Berhasil / Sukses' : 'Menunggu Pembayaran';
    const statusColor = isSuccess ? 'text-emerald-400 bg-emerald-950/60 border-emerald-500/40' : 'text-amber-400 bg-amber-950/60 border-amber-500/40';

    resultContainer.classList.remove('hidden');
    resultContainer.innerHTML = `
      <div class="bg-[#0f1c3f] rounded-2xl border border-sky-800/80 p-6 shadow-xl relative overflow-hidden" id="printable-receipt">
        <div class="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-sky-900/80">
          <div>
            <span class="text-xs font-bold text-slate-400">NOMOR INVOICE</span>
            <h3 class="text-xl font-mono font-extrabold text-cyan-300">${order.invoiceId}</h3>
          </div>
          <div>
            <span class="inline-block text-xs font-bold px-3 py-1 rounded-full border ${statusColor}">
              ${statusText}
            </span>
          </div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 py-4 border-b border-sky-900/80 text-xs">
          <div>
            <p class="text-slate-400 mb-1">Game & Item:</p>
            <p class="font-bold text-white text-sm">${order.gameName}</p>
            <p class="text-cyan-400 font-semibold">${order.item.name}</p>
          </div>
          <div>
            <p class="text-slate-400 mb-1">Data Akun Penerima:</p>
            <p class="font-bold text-white">${Object.values(order.accountData).join(' / ')}</p>
            <p class="text-slate-400">WhatsApp: ${order.whatsapp}</p>
          </div>
        </div>

        <div class="py-4 border-b border-sky-900/80">
          <h5 class="text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">Rincian Pembayaran</h5>
          <div class="space-y-1.5 text-xs">
            <div class="flex justify-between text-slate-300">
              <span>Metode Pembayaran</span>
              <span class="font-semibold text-white">${order.payment.name}</span>
            </div>
            <div class="flex justify-between text-slate-300">
              <span>Harga Item</span>
              <span class="text-white">${formatRupiah(order.subtotal)}</span>
            </div>
            <div class="flex justify-between text-slate-300">
              <span>Biaya Layanan</span>
              <span class="text-white">${order.fee === 0 ? 'Gratis' : formatRupiah(order.fee)}</span>
            </div>
            ${order.discount > 0 ? `
              <div class="flex justify-between text-emerald-400">
                <span>Diskon Promo (${order.promo || 'Kupon'})</span>
                <span>- ${formatRupiah(order.discount)}</span>
              </div>
            ` : ''}
            <div class="flex justify-between text-sm font-extrabold text-amber-400 pt-2 border-t border-sky-950">
              <span>Total Pembayaran</span>
              <span>${formatRupiah(order.total)}</span>
            </div>
          </div>
        </div>

        <div class="pt-4 flex flex-wrap items-center justify-between gap-3">
          <p class="text-[11px] text-slate-400">Waktu Order: ${new Date(order.createdAt).toLocaleString('id-ID')}</p>
          <div class="flex gap-2">
            <button onclick="window.print()" class="text-xs font-bold bg-slate-800 hover:bg-slate-700 text-white px-3.5 py-2 rounded-xl border border-sky-800 flex items-center gap-1.5 transition-colors">
              <i class="fas fa-print"></i> Cetak Bukti
            </button>
            ${!isSuccess ? `
              <button onclick="updateOrderStatus('${order.invoiceId}', 'SUKSES'); location.reload();" class="text-xs font-bold bg-emerald-500 hover:bg-emerald-400 text-slate-950 px-3.5 py-2 rounded-xl transition-colors">
                <i class="fas fa-check"></i> Simulasi Bayar
              </button>
            ` : ''}
          </div>
        </div>
      </div>
    `;
  }

  function renderRecentOrders() {
    if (!recentContainer) return;
    const orders = getStoredOrders();

    if (orders.length === 0) {
      recentContainer.innerHTML = `
        <div class="text-center py-6 text-slate-500 text-xs">
          Belum ada riwayat pesanan di browser ini.
        </div>
      `;
      return;
    }

    recentContainer.innerHTML = '';
    orders.slice(0, 5).forEach(o => {
      const card = document.createElement('div');
      card.className = 'flex items-center justify-between p-3 rounded-xl bg-[#0a1329] border border-sky-950 hover:border-sky-800 transition-all cursor-pointer';
      const isSuccess = o.status === 'SUKSES';
      
      card.innerHTML = `
        <div>
          <span class="text-xs font-mono font-bold text-cyan-300">${o.invoiceId}</span>
          <h5 class="text-xs font-bold text-white">${o.gameName} - ${o.item.name}</h5>
          <p class="text-[10px] text-slate-400">${new Date(o.createdAt).toLocaleDateString('id-ID')}</p>
        </div>
        <div class="text-right">
          <span class="text-xs font-extrabold text-amber-400 block">${formatRupiah(o.total)}</span>
          <span class="text-[10px] font-bold ${isSuccess ? 'text-emerald-400' : 'text-amber-400'}">
            ${isSuccess ? 'SUKSES' : 'PENDING'}
          </span>
        </div>
      `;

      card.addEventListener('click', () => {
        if (input) input.value = o.invoiceId;
        performTrack(o.invoiceId);
      });

      recentContainer.appendChild(card);
    });
  }
}

// ==========================================
// CALCULATOR CONTROLLER (calculator.html)
// ==========================================
function initCalculatorPage() {
  const wrForm = document.getElementById('wr-calculator-form');
  const wrResult = document.getElementById('wr-result-box');

  if (wrForm) {
    wrForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const totalMatch = parseInt(document.getElementById('wr-total-match').value);
      const currentWr = parseFloat(document.getElementById('wr-current-pct').value);
      const targetWr = parseFloat(document.getElementById('wr-target-pct').value);

      if (isNaN(totalMatch) || isNaN(currentWr) || isNaN(targetWr)) {
        alert('Mohon isi semua data dengan benar!');
        return;
      }

      if (targetWr <= currentWr) {
        alert('Target winrate harus lebih tinggi dari winrate saat ini!');
        return;
      }

      if (targetWr >= 100) {
        alert('Target winrate tidak boleh mencapai atau melebihi 100%!');
        return;
      }

      // Formula: (currentWins + X) / (totalMatch + X) = targetWr / 100
      const currentWins = (currentWr / 100) * totalMatch;
      const targetRatio = targetWr / 100;
      const winsNeeded = Math.ceil((targetRatio * totalMatch - currentWins) / (1 - targetRatio));

      if (wrResult) {
        wrResult.classList.remove('hidden');
        wrResult.innerHTML = `
          <div class="text-center p-6 bg-gradient-to-br from-cyan-950/60 to-blue-950/60 border border-cyan-500/40 rounded-2xl">
            <p class="text-xs font-bold text-slate-300 uppercase tracking-wider">Hasil Perhitungan Winrate</p>
            <div class="text-4xl sm:text-5xl font-black text-cyan-300 my-2">
              ${winsNeeded} <span class="text-lg font-bold text-slate-200">Win Beruntun</span>
            </div>
            <p class="text-xs text-slate-300 max-w-md mx-auto">
              Anda memerlukan minimal <strong>${winsNeeded} kali kemenangan tanpa kalah (win streak)</strong> untuk menaikkan winrate dari <strong>${currentWr}%</strong> ke <strong>${targetWr}%</strong>.
            </p>
          </div>
        `;
      }
    });
  }

  // Zodiac / Magic Wheel Calculator
  const zodiacForm = document.getElementById('zodiac-calculator-form');
  const zodiacResult = document.getElementById('zodiac-result-box');

  if (zodiacForm) {
    zodiacForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const currentPoints = parseInt(document.getElementById('zodiac-current-points').value) || 0;
      const targetPoints = 100;

      if (currentPoints >= 100) {
        alert('Poin Anda sudah mencapai 100! Anda sudah bisa klaim skin.');
        return;
      }

      const diff = targetPoints - currentPoints;
      // In MLBB, 1 draw usually costs approx 20 diamonds (with CoA/discounts) or ~1200 - 1500 diamonds total
      const diamondsEstimateMin = diff * 12;
      const diamondsEstimateMax = diff * 20;

      if (zodiacResult) {
        zodiacResult.classList.remove('hidden');
        zodiacResult.innerHTML = `
          <div class="text-center p-6 bg-gradient-to-br from-amber-950/60 to-rose-950/60 border border-amber-500/40 rounded-2xl">
            <p class="text-xs font-bold text-slate-300 uppercase tracking-wider">Estimasi Diamond Dibutuhkan</p>
            <div class="text-3xl sm:text-4xl font-black text-amber-300 my-2">
              ~${diamondsEstimateMin} - ${diamondsEstimateMax} 💎
            </div>
            <p class="text-xs text-slate-300 max-w-md mx-auto">
              Anda membutuhkan sekitar <strong>${diff} poin lagi</strong> untuk menjamin skin Zodiac / Legend. Siapkan estimasi diamond di atas atau gunakan Crystal of Aurora untuk berhemat.
            </p>
            <a href="order.html?game=mobile-legends" class="inline-block mt-4 text-xs font-bold bg-amber-500 hover:bg-amber-400 text-slate-950 px-4 py-2 rounded-xl transition-colors">
              Top Up Diamond MLBB Sekarang
            </a>
          </div>
        `;
      }
    });
  }
}

// Auto Initialize based on current page
document.addEventListener('DOMContentLoaded', () => {
  initLiveTicker();
  initMobileMenu();

  const pathname = window.location.pathname.toLowerCase();

  if (pathname.includes('order.html')) {
    initOrderPage();
  } else if (pathname.includes('tracking.html')) {
    initTrackingPage();
  } else if (pathname.includes('calculator.html')) {
    initCalculatorPage();
  } else {
    // Default storefront index
    initStorefront();
  }
});
