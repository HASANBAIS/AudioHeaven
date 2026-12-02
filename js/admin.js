// AudioHaven - Filament Admin Panel Controller
// Features: Bilingual (ID & EN with ID default), Floating Flag Switcher, Product Image Upload, Secure Auth Gate

const ADMIN_TRANSLATIONS = {
  id: {
    lang_btn: "🇮🇩 ID",
    lang_name: "Bahasa Indonesia",
    switch_lang_title: "Klik untuk beralih ke English",
    brand_sub: "Panel Admin Filament",
    nav_group_main: "Utama",
    nav_dashboard: "Dashboard Ringkasan",
    nav_group_shop: "Toko Audio",
    nav_products: "Katalog Produk",
    nav_categories: "Kategori Produk",
    nav_orders: "Pesanan & Logistik",
    nav_group_users: "Manajemen Pengguna",
    nav_users: "Pengguna & Hak Akses",
    topbar_storefront: "Ke Toko Pembeli →",
    topbar_live_sync: "Sinkronisasi Filament Aktif",
    topbar_sign_out: "Keluar Akun",
    // Login Screen
    login_title: "AudioHaven Filament Admin",
    login_sub: "Masuk dengan hak akses administrator / seller toko",
    login_email: "Alamat Email *",
    login_password: "Kata Sandi *",
    login_default_pass: "Default: password123",
    login_remember: "Ingat sesi di perangkat ini",
    login_btn: "Masuk ke Panel Admin",
    login_instant: "Akses Cepat 1-Klik",
    login_as_admin: "Masuk sbg Admin",
    login_as_seller: "Masuk sbg Seller",
    login_return: "← Kembali ke Toko Pembeli",
    login_err_not_found: "Akun tidak ditemukan. Periksa kembali email Anda.",
    login_err_invalid_pass: "Kata sandi salah. (Default: password123)",
    login_err_denied: "Akses Ditolak: Akun ini adalah akun Pembeli. Hanya Administrator dan Seller yang memiliki akses pengelolaan.",
    // Dashboard
    dash_breadcrumb: "Dashboard",
    dash_title: "Ringkasan Panel AudioHaven Filament",
    dash_btn_new_prod: "Produk Baru",
    dash_btn_view_store: "Buka Toko Pembeli",
    stat_gmv: "Total Penjualan Kotor",
    stat_from_trans: "Dari {n} transaksi terselesaikan",
    stat_orders: "Total Pesanan Masuk",
    stat_qc_verified: "100% Lolos Uji Laboratorium Akustik",
    stat_products: "Katalog Gear Aktif",
    stat_across_cats: "Tersebar di {n} kategori audiophile",
    stat_users: "Akun Pengguna Terdaftar",
    stat_user_roles: "Admin, Seller & Pembeli Aktif",
    dash_recent_orders: "Pesanan Pelanggan Terbaru",
    dash_recent_sub: "Pembaruan status pemesanan dan pelacakan resi real-time",
    dash_view_all_orders: "Lihat semua pesanan →",
    th_order: "Pesanan",
    th_customer: "Pembeli",
    th_total: "Total",
    th_payment: "Pembayaran",
    th_status: "Status",
    th_logistics: "Logistik / Resi",
    th_action: "Aksi",
    btn_manage: "Kelola",
    // Products Resource
    prod_breadcrumb: "Katalog Produk",
    prod_title: "Manajemen Produk Audio",
    prod_search_ph: "Cari produk, konfigurasi driver, nama brand...",
    filter_all_cats: "Semua Kategori",
    filter_all_stock: "Semua Status Stok",
    filter_in_stock: "Stok Tersedia",
    filter_low_stock: "Stok Menipis (≤ 5)",
    filter_out_of_stock: "Stok Habis",
    th_product_name: "Produk Audio",
    th_category: "Kategori",
    th_price: "Harga",
    th_stock_status: "Ketersediaan Stok",
    th_driver_config: "Info / Spesifikasi",
    th_actions: "Tindakan",
    prod_no_results: "Tidak ada produk yang cocok dengan filter pencarian.",
    prod_showing: "Menampilkan <strong>{n}</strong> produk terdaftar",
    btn_prev: "Sebelumnya",
    btn_next: "Berikutnya",
    // Product Slide-over / Modal
    modal_prod_create: "Tambah Produk Baru",
    modal_prod_edit: "Edit Produk",
    lbl_prod_name: "Judul / Nama Produk *",
    ph_prod_name: "contoh: FiiO FA7 IEM / Sony WH-1000XM5",
    lbl_prod_cat: "Kategori *",
    lbl_prod_price: "Harga (IDR) *",
    lbl_prod_stock: "Jumlah Stok *",
    lbl_prod_image: "Foto / Gambar Produk *",
    btn_upload_image: "Upload Foto dari Perangkat",
    upload_hint: "Mendukung file PNG, JPG, JPEG, WEBP langsung dari penyimpanan laptop/PC Anda.",
    lbl_or_url: "Atau gunakan URL gambar online",
    lbl_prod_desc: "Deskripsi Produk *",
    ph_prod_desc: "Tuliskan deskripsi lengkap, keunggulan, atau detail produk...",
    btn_cancel: "Batal",
    btn_save_changes: "Simpan Perubahan",
    btn_create_product: "Tambah Produk",
    // Session Timeout
    timeout_badge_prefix: "Sesi:",
    timeout_badge_title: "Logout otomatis demi keamanan setelah 5 menit tanpa aktivitas",
    login_timeout_notice: "Sesi Anda berakhir otomatis karena tidak ada aktivitas selama 5 menit demi keamanan akun.",
    toast_session_timeout: "Sesi admin berakhir otomatis (5 menit tidak aktif).",
    // Orders Resource
    orders_breadcrumb: "Pesanan & Pelacakan Resi",
    orders_title: "Pesanan Pelanggan & Pengiriman Logistik",
    th_order_num: "No. Pesanan",
    th_cust_info: "Informasi Penerima & Alamat",
    th_items_bought: "Item yang Dibeli",
    th_total_pay: "Total Pembayaran",
    th_curr_stage: "Tahap Pengiriman",
    th_tracking_courier: "Nomor Resi / Kurir",
    btn_update_shipment: "Perbarui Status",
    // Manage Shipment Modal
    modal_shipment_title: "Kelola Pengiriman Pesanan #{id}",
    lbl_recipient: "Penerima:",
    lbl_shipment_status: "Status Pengiriman Paket *",
    status_pending: "Pending (Menunggu Verifikasi Toko)",
    status_processing: "Processing (Pemeriksaan QC Akustik Selesai)",
    status_shipped: "Shipped (Paket Diserahkan ke Kurir Ekspedisi)",
    status_out_delivery: "Out for Delivery (Kurir Sedang Menuju Alamat)",
    status_delivered: "Delivered (Paket Diterima Pembeli)",
    lbl_tracking_num: "Nomor Resi / Waybill",
    lbl_tracking_note: "Catatan Checkpoint (Muncul di Tracker Pembeli)",
    ph_tracking_note: "misal: Kurir SiCepat sedang menuju rumah penerima",
    btn_preview_tracker: "Pratinjau Pelacakan Pembeli →",
    btn_save_dispatch: "Simpan & Perbarui Status",
    // Categories Resource
    cat_breadcrumb: "Kategori Produk",
    cat_title: "Manajemen Kategori Audio",
    th_cat_name: "Nama Kategori",
    th_cat_desc: "Deskripsi",
    th_cat_count: "Jumlah Item",
    card_add_cat: "Tambah Kategori Baru",
    lbl_cat_name: "Nama Kategori *",
    lbl_cat_desc: "Deskripsi Kategori",
    btn_create_cat: "Simpan Kategori",
    // Users Resource
    users_breadcrumb: "Pengguna & Peran",
    users_title: "Manajemen Pengguna & Hak Akses",
    th_user_info: "Pengguna",
    th_email: "Email",
    th_role: "Peran (Role)",
    th_acc_status: "Status",
    th_reg_date: "Tanggal Terdaftar",
    role_admin: "Administrator",
    role_seller: "Seller Toko",
    role_buyer: "Pembeli Terverifikasi",
    badge_active: "Aktif",
    btn_delete: "Hapus",
    txt_protected: "Dilindungi",
    // Toasts & Alerts
    toast_logged_in: "Berhasil masuk sebagai {name} ({role})",
    toast_logged_out: "Anda telah keluar dari Filament Admin.",
    toast_prod_created: "Produk '{name}' berhasil ditambahkan!",
    toast_prod_updated: "Produk '{name}' berhasil diperbarui!",
    toast_prod_deleted: "Produk berhasil dihapus.",
    toast_img_loaded: "Foto berhasil dimuat dari perangkat!",
    toast_order_updated: "Pesanan #{id} berhasil diperbarui ke status '{status}'!",
    toast_lang_switched: "Bahasa panel diubah ke Bahasa Indonesia"
  },
  en: {
    lang_btn: "🇬🇧 EN",
    lang_name: "English",
    switch_lang_title: "Click to switch to Bahasa Indonesia",
    brand_sub: "Filament Admin Panel",
    nav_group_main: "Main",
    nav_dashboard: "Dashboard Overview",
    nav_group_shop: "Audio Gear Shop",
    nav_products: "Products Resource",
    nav_categories: "Product Categories",
    nav_orders: "Orders & Logistics",
    nav_group_users: "User Management",
    nav_users: "Users & Roles",
    topbar_storefront: "Customer Storefront →",
    topbar_live_sync: "Filament Live Sync",
    topbar_sign_out: "Sign Out",
    // Login Screen
    login_title: "AudioHaven Filament Admin",
    login_sub: "Sign in with administrative / seller privileges",
    login_email: "Email Address *",
    login_password: "Password *",
    login_default_pass: "Default: password123",
    login_remember: "Remember session on this device",
    login_btn: "Sign In to Panel",
    login_instant: "Instant 1-Click Access",
    login_as_admin: "Login as Admin",
    login_as_seller: "Login as Seller",
    login_return: "← Return to Customer Storefront",
    login_err_not_found: "Account not found. Please check your email.",
    login_err_invalid_pass: "Invalid password. (Default is password123)",
    login_err_denied: "Access Denied: This account is a Buyer. Only administrators and sellers have management access.",
    // Dashboard
    dash_breadcrumb: "Dashboard",
    dash_title: "AudioHaven Filament Overview",
    dash_btn_new_prod: "New Product",
    dash_btn_view_store: "View Buyer Store",
    stat_gmv: "Gross Merchandise Value",
    stat_from_trans: "From {n} completed transactions",
    stat_orders: "Total Orders Dispatched",
    stat_qc_verified: "100% Acoustic Lab QC verified",
    stat_products: "Active Audio Equipment",
    stat_across_cats: "Across {n} audiophile categories",
    stat_users: "Registered Accounts",
    stat_user_roles: "Admin, Sellers & Buyers Active",
    dash_recent_orders: "Recent Customer Orders",
    dash_recent_sub: "Live order status and package tracking updates",
    dash_view_all_orders: "View all orders →",
    th_order: "Order",
    th_customer: "Customer",
    th_total: "Total",
    th_payment: "Payment",
    th_status: "Status",
    th_logistics: "Logistics / Resi",
    th_action: "Action",
    btn_manage: "Manage",
    // Products Resource
    prod_breadcrumb: "Products Resource",
    prod_title: "Audio Products Management",
    prod_search_ph: "Search products, drivers, brand...",
    filter_all_cats: "All Categories",
    filter_all_stock: "All Stock Status",
    filter_in_stock: "In Stock",
    filter_low_stock: "Low Stock (≤ 5)",
    filter_out_of_stock: "Out of Stock",
    th_product_name: "Product",
    th_category: "Category",
    th_price: "Price",
    th_stock_status: "Stock Status",
    th_driver_config: "Info / Specifications",
    th_actions: "Actions",
    prod_no_results: "No products matching your criteria.",
    prod_showing: "Showing <strong>{n}</strong> listed products",
    btn_prev: "Previous",
    btn_next: "Next",
    // Product Slide-over / Modal
    modal_prod_create: "Add New Product",
    modal_prod_edit: "Edit Product",
    lbl_prod_name: "Product Title *",
    ph_prod_name: "e.g. FiiO FA7 IEM / Sony WH-1000XM5",
    lbl_prod_cat: "Category *",
    lbl_prod_price: "Price (IDR) *",
    lbl_prod_stock: "Stock Quantity *",
    lbl_prod_image: "Product Photo / Image *",
    btn_upload_image: "Upload Photo from Device",
    upload_hint: "Supports PNG, JPG, JPEG, WEBP directly from your laptop or PC storage.",
    lbl_or_url: "Or use an online image URL",
    lbl_prod_desc: "Product Description *",
    ph_prod_desc: "Enter product description, features, and details...",
    btn_cancel: "Cancel",
    btn_save_changes: "Save Changes",
    btn_create_product: "Add Product",
    // Session Timeout
    timeout_badge_prefix: "Session:",
    timeout_badge_title: "Auto sign-out for security after 5 minutes of inactivity",
    login_timeout_notice: "Your session expired automatically after 5 minutes of inactivity for security reasons.",
    toast_session_timeout: "Admin session timed out after 5 minutes of inactivity.",
    // Orders Resource
    orders_breadcrumb: "Orders & Tracking Resource",
    orders_title: "Customer Orders & Package Logistics",
    th_order_num: "Order #",
    th_cust_info: "Customer Information & Address",
    th_items_bought: "Items Purchased",
    th_total_pay: "Total Amount",
    th_curr_stage: "Current Stage",
    th_tracking_courier: "Tracking / Resi Number",
    btn_update_shipment: "Update Status",
    // Manage Shipment Modal
    modal_shipment_title: "Manage Order #{id}",
    lbl_recipient: "Recipient:",
    lbl_shipment_status: "Package Shipment Status *",
    status_pending: "Pending (Awaiting Verification)",
    status_processing: "Processing & Acoustic Tested",
    status_shipped: "Shipped (In Transit with Courier)",
    status_out_delivery: "Out for Delivery (Courier En Route)",
    status_delivered: "Delivered (Customer Received)",
    lbl_tracking_num: "Tracking / Resi Number",
    lbl_tracking_note: "Checkpoint Status Note (Shows on Buyer Tracker)",
    ph_tracking_note: "e.g. Courier Budi is arriving with package",
    btn_preview_tracker: "Preview Buyer Tracking View →",
    btn_save_dispatch: "Save & Dispatch",
    // Categories Resource
    cat_breadcrumb: "Categories",
    cat_title: "Product Categories Resource",
    th_cat_name: "Category Name",
    th_cat_desc: "Description",
    th_cat_count: "Items Listed",
    card_add_cat: "Add New Category",
    lbl_cat_name: "Category Name *",
    lbl_cat_desc: "Description",
    btn_create_cat: "Save Category",
    // Users Resource
    users_breadcrumb: "Users & Roles",
    users_title: "User Management & Role Access",
    th_user_info: "User",
    th_email: "Email",
    th_role: "Role",
    th_acc_status: "Status",
    th_reg_date: "Registered Date",
    role_admin: "Administrator",
    role_seller: "Store Seller",
    role_buyer: "Verified Customer",
    badge_active: "Active",
    btn_delete: "Delete",
    txt_protected: "Protected",
    // Toasts & Alerts
    toast_logged_in: "Authenticated as {name} ({role})",
    toast_logged_out: "You have signed out from Filament Admin.",
    toast_prod_created: "Product '{name}' created successfully!",
    toast_prod_updated: "Updated '{name}' successfully",
    toast_prod_deleted: "Product removed.",
    toast_img_loaded: "Photo loaded successfully from device!",
    toast_order_updated: "Order #{id} updated to '{status}'!",
    toast_lang_switched: "Language switched to English"
  }
};

const FilamentAdmin = {
  currentTab: 'dashboard',
  searchQuery: '',
  categoryFilter: 'all',
  stockFilter: 'all',
  mobileSidebarOpen: false,
  currentLang: localStorage.getItem('audiohaven_admin_lang') || 'id',
  IDLE_TIMEOUT_MS: 5 * 60 * 1000, // 5 minutes security timeout
  lastActivityTime: Date.now(),
  idleTimerInterval: null,
  timedOutReason: false,

  init() {
    this.bindEvents();
    this.renderFloatingLangButton();
    this.checkAuth();
  },

  // Translation Helper
  t(key, params = {}) {
    const langDict = ADMIN_TRANSLATIONS[this.currentLang] || ADMIN_TRANSLATIONS['id'];
    let text = langDict[key] || ADMIN_TRANSLATIONS['en'][key] || key;
    for (const [k, v] of Object.entries(params)) {
      text = text.replace(new RegExp(`\\{${k}\\}`, 'g'), v);
    }
    return text;
  },

  // Toggle Language between ID and EN (Defaults to ID)
  toggleLanguage() {
    this.currentLang = this.currentLang === 'id' ? 'en' : 'id';
    localStorage.setItem('audiohaven_admin_lang', this.currentLang);
    this.renderFloatingLangButton();
    this.updateTopbarText();
    this.checkAuth();
    this.showToast(this.t('toast_lang_switched'), 'info');
  },

  // Floating Language Switcher Widget (Bottom-Left Corner)
  renderFloatingLangButton() {
    let container = document.getElementById('fi-floating-lang-container');
    if (!container) {
      container = document.createElement('div');
      container.id = 'fi-floating-lang-container';
      container.className = 'fixed bottom-5 left-5 z-50';
      document.body.appendChild(container);
    }

    const flagSvg = this.currentLang === 'id'
      // Indonesian Flag SVG (Red top, White bottom)
      ? `<svg class="w-5 h-3.5 rounded-xs shadow-2xs border border-slate-300 overflow-hidden shrink-0" viewBox="0 0 600 400"><rect width="600" height="200" fill="#e11d48"/><rect y="200" width="600" height="200" fill="#ffffff"/></svg>`
      // UK Flag SVG (Union Jack)
      : `<svg class="w-5 h-3.5 rounded-xs shadow-2xs border border-slate-300 overflow-hidden shrink-0" viewBox="0 0 60 30"><clipPath id="uk-clip-admin"><path d="M0,0 v30 h60 v-30 z"/></clipPath><clipPath id="uk-diag-admin"><path d="M30,15 h30 v15 z v15 h-30 z h-30 v-15 z v-15 h30 z"/></clipPath><g clip-path="url(#uk-clip-admin)"><path d="M0,0 v30 h60 v-30 z" fill="#012169"/><path d="M0,0 L60,30 M60,0 L0,30" stroke="#fff" stroke-width="6"/><path d="M0,0 L60,30 M60,0 L0,30" clip-path="url(#uk-diag-admin)" stroke="#C8102E" stroke-width="4"/><path d="M30,0 v30 M0,15 h60" stroke="#fff" stroke-width="10"/><path d="M30,0 v30 M0,15 h60" stroke="#C8102E" stroke-width="6"/></g></svg>`;

    container.innerHTML = `
      <button 
        type="button" 
        onclick="FilamentAdmin.toggleLanguage()" 
        title="${this.t('switch_lang_title')}" 
        class="flex items-center gap-2 px-3.5 py-2.5 rounded-full bg-white/95 backdrop-blur-md border border-slate-200/90 shadow-xl hover:shadow-2xl text-slate-800 text-xs font-bold transition-all duration-200 hover:scale-105 active:scale-95 group cursor-pointer ring-1 ring-slate-900/10">
        ${flagSvg}
        <span class="tracking-wide text-slate-900 font-extrabold">${this.currentLang === 'id' ? 'ID' : 'EN'}</span>
        <span class="w-1 h-1 rounded-full bg-slate-300"></span>
        <span class="text-slate-600 group-hover:text-amber-600 transition-colors text-[11px] font-semibold">
          ${this.currentLang === 'id' ? 'Indonesia' : 'English'}
        </span>
        <svg class="w-3.5 h-3.5 text-slate-400 group-hover:text-amber-600 transition-colors ml-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4"/>
        </svg>
      </button>
    `;
  },

  // Update Topbar Text based on language
  updateTopbarText() {
    const sfEl = document.getElementById('fi-topbar-storefront-text');
    const syncEl = document.getElementById('fi-topbar-sync-text');
    const loEl = document.getElementById('fi-topbar-logout-text');
    if (sfEl) sfEl.textContent = this.t('topbar_storefront');
    if (syncEl) syncEl.textContent = this.t('topbar_live_sync');
    if (loEl) loEl.textContent = this.t('topbar_sign_out');
  },

  // Check Authentication Gate for Filament Admin (Strict: Login required on fresh visit & after 5-min idle timeout)
  checkAuth() {
    const adminUser = window.AudioHaven.getAdminUser();
    const authContainer = document.getElementById('fi-auth-container');
    const appContainer = document.getElementById('fi-app-container');

    // Enforce 5-minute idle check on page reload/restore
    if (adminUser) {
      const storedLastActive = parseInt(sessionStorage.getItem('audiohaven_admin_last_active') || '0', 10);
      if (storedLastActive > 0 && (Date.now() - storedLastActive) >= this.IDLE_TIMEOUT_MS) {
        this.stopIdleTimer();
        window.AudioHaven.logoutAdmin();
        sessionStorage.removeItem('audiohaven_admin_last_active');
        this.timedOutReason = true;
        if (authContainer) authContainer.classList.remove('hidden');
        if (appContainer) appContainer.classList.add('hidden');
        this.renderLoginScreen();
        return;
      }
    }

    if (!adminUser || (adminUser.role !== 'admin' && adminUser.role !== 'seller')) {
      this.stopIdleTimer();
      if (authContainer) authContainer.classList.remove('hidden');
      if (appContainer) appContainer.classList.add('hidden');
      this.renderLoginScreen();
    } else {
      if (authContainer) authContainer.classList.add('hidden');
      if (appContainer) appContainer.classList.remove('hidden');

      // Update sidebar username and avatar
      const avatarEl = document.getElementById('fi-sidebar-avatar');
      const nameEl = document.getElementById('fi-sidebar-username');
      const roleEl = document.getElementById('fi-sidebar-userrole');
      if (avatarEl) avatarEl.textContent = adminUser.name.charAt(0);
      if (nameEl) nameEl.textContent = adminUser.name;
      if (roleEl) roleEl.textContent = adminUser.role === 'admin' ? this.t('role_admin') : this.t('role_seller');

      this.updateTopbarText();
      this.startIdleTimer();
      this.renderSidebar();
      this.renderTab(this.currentTab);
    }
  },

  startIdleTimer() {
    this.resetIdleTimer(true);
    if (this.idleTimerInterval) {
      clearInterval(this.idleTimerInterval);
    }
    this.idleTimerInterval = setInterval(() => {
      this.checkIdleTimeoutTick();
    }, 1000);
  },

  stopIdleTimer() {
    if (this.idleTimerInterval) {
      clearInterval(this.idleTimerInterval);
      this.idleTimerInterval = null;
    }
  },

  resetIdleTimer(force = false) {
    const now = Date.now();
    if (!force && (now - this.lastActivityTime) < 1000) return;
    this.lastActivityTime = now;
    sessionStorage.setItem('audiohaven_admin_last_active', String(now));
    this.updateTimeoutBadge(this.IDLE_TIMEOUT_MS);
  },

  checkIdleTimeoutTick() {
    const adminUser = window.AudioHaven.getAdminUser();
    if (!adminUser) {
      this.stopIdleTimer();
      return;
    }
    const elapsed = Date.now() - this.lastActivityTime;
    const remaining = Math.max(0, this.IDLE_TIMEOUT_MS - elapsed);
    this.updateTimeoutBadge(remaining);

    if (remaining <= 0) {
      this.handleTimeoutLogout();
    }
  },

  updateTimeoutBadge(remainingMs) {
    const badge = document.getElementById('fi-session-timeout-badge');
    const textEl = document.getElementById('fi-session-timeout-text');
    if (!badge || !textEl) return;

    const totalSec = Math.ceil(remainingMs / 1000);
    const mins = String(Math.floor(totalSec / 60)).padStart(2, '0');
    const secs = String(totalSec % 60).padStart(2, '0');

    badge.title = this.t('timeout_badge_title');
    textEl.textContent = `${this.t('timeout_badge_prefix')} ${mins}:${secs}`;

    if (totalSec <= 30) {
      badge.className = 'inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-rose-50 text-rose-700 border border-rose-200 font-mono animate-pulse';
    } else {
      badge.className = 'inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-amber-50 text-amber-800 border border-amber-200 font-mono';
    }
  },

  handleTimeoutLogout() {
    this.stopIdleTimer();
    const modals = document.querySelectorAll('#fi-product-modal, #fi-shipment-modal, #tracking-modal');
    modals.forEach(m => m.remove());
    window.AudioHaven.logoutAdmin();
    sessionStorage.removeItem('audiohaven_admin_last_active');
    this.timedOutReason = true;
    this.showToast(this.t('toast_session_timeout'), 'error');
    this.checkAuth();
  },

  // Render Filament Admin Login Screen (Bilingual)
  renderLoginScreen() {
    const authContainer = document.getElementById('fi-auth-container');
    if (!authContainer) return;

    authContainer.innerHTML = `
      <div class="max-w-md w-full bg-white rounded-2xl border border-slate-200 shadow-2xl p-8 space-y-6">
        
        <!-- Filament Amber Header -->
        <div class="text-center space-y-2">
          <div class="w-12 h-12 rounded-xl bg-amber-500 text-white flex items-center justify-center font-extrabold mx-auto shadow-md shadow-amber-500/30">
            <svg class="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M13 10V3L4 14h7v7l9-11h-7z"/></svg>
          </div>
          <div>
            <h1 class="text-xl font-extrabold text-slate-900 tracking-tight">${this.t('login_title')}</h1>
            <p class="text-xs text-slate-500 mt-1">${this.t('login_sub')}</p>
          </div>
        </div>

        ${this.timedOutReason ? `
          <div id="fi-login-timeout-notice" class="p-3 bg-amber-50 border border-amber-200 rounded-lg text-amber-800 text-xs font-semibold leading-relaxed flex items-start gap-2">
            <svg class="w-4 h-4 text-amber-600 shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
            <span>${this.t('login_timeout_notice')}</span>
          </div>
        ` : ''}

        <!-- Login Form -->
        <form onsubmit="FilamentAdmin.handleAdminLogin(event)" class="space-y-4 text-xs">
          
          <div id="fi-login-error" class="hidden p-3 bg-rose-50 border border-rose-200 rounded-lg text-rose-700 text-xs font-semibold leading-relaxed">
            <!-- Injected on error -->
          </div>

          <div>
            <label class="block font-semibold text-slate-700 mb-1">${this.t('login_email')}</label>
            <input 
              type="email" 
              id="fi-auth-email" 
              required 
              value="admin@mail.com"
              placeholder="admin@mail.com" 
              class="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg text-slate-900 focus:outline-none focus:ring-1 focus:ring-amber-500 font-medium" 
            />
          </div>

          <div>
            <div class="flex items-center justify-between mb-1">
              <label class="font-semibold text-slate-700">${this.t('login_password')}</label>
              <span class="text-[11px] text-amber-600 font-semibold cursor-pointer">${this.t('login_default_pass')}</span>
            </div>
            <input 
              type="password" 
              id="fi-auth-password" 
              required 
              value="password123"
              class="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg text-slate-900 focus:outline-none focus:ring-1 focus:ring-amber-500 font-medium" 
            />
          </div>

          <div class="flex items-center justify-between pt-1">
            <label class="flex items-center gap-2 cursor-pointer text-slate-600">
              <input type="checkbox" id="fi-auth-remember" class="rounded border-slate-300 text-amber-600 focus:ring-amber-500" />
              <span>${this.t('login_remember')}</span>
            </label>
          </div>

          <button type="submit" class="fi-btn-primary w-full py-2.5 text-sm font-bold shadow-md shadow-amber-500/20">
            ${this.t('login_btn')}
          </button>

        </form>

        <!-- One-Click Quick Credentials -->
        <div class="pt-4 border-t border-slate-100 space-y-2">
          <p class="text-[11px] font-bold uppercase tracking-wider text-slate-400 text-center">${this.t('login_instant')}</p>
          <div class="grid grid-cols-2 gap-2">
            <button onclick="FilamentAdmin.quickAdminLogin('admin@mail.com')" class="p-2 rounded-lg bg-amber-50 hover:bg-amber-100 border border-amber-200 text-amber-800 text-xs font-semibold text-center transition-colors">
              ${this.t('login_as_admin')}
            </button>
            <button onclick="FilamentAdmin.quickAdminLogin('seller@mail.com')" class="p-2 rounded-lg bg-slate-100 hover:bg-slate-200 border border-slate-200 text-slate-800 text-xs font-semibold text-center transition-colors">
              ${this.t('login_as_seller')}
            </button>
          </div>
        </div>

        <div class="pt-2 text-center">
          <a href="index.html" class="text-xs text-slate-500 hover:text-amber-600 font-medium flex items-center justify-center gap-1">
            <span>&larr;</span> ${this.t('login_return')}
          </a>
        </div>

      </div>
    `;
  },

  handleAdminLogin(e) {
    e.preventDefault();
    const email = document.getElementById('fi-auth-email')?.value.trim();
    const password = document.getElementById('fi-auth-password')?.value;
    const remember = document.getElementById('fi-auth-remember')?.checked || false;
    const errorEl = document.getElementById('fi-login-error');

    const users = window.AudioHaven.getUsers();
    const match = users.find(u => u.email.toLowerCase() === email.toLowerCase());

    if (!match) {
      if (errorEl) {
        errorEl.classList.remove('hidden');
        errorEl.textContent = this.t('login_err_not_found');
      }
      return;
    }

    if (!window.AudioHaven.verifyPassword(password || '', match.password)) {
      if (errorEl) {
        errorEl.classList.remove('hidden');
        errorEl.textContent = this.t('login_err_invalid_pass');
      }
      return;
    }

    // Role check: Only admin or seller allowed
    if (match.role !== 'admin' && match.role !== 'seller') {
      if (errorEl) {
        errorEl.classList.remove('hidden');
        errorEl.textContent = this.t('login_err_denied');
      }
      return;
    }

    this.timedOutReason = false;
    window.AudioHaven.setAdminUser(match, remember);
    sessionStorage.setItem('audiohaven_admin_last_active', String(Date.now()));
    this.showToast(this.t('toast_logged_in', { name: match.name, role: match.role }), 'success');
    this.checkAuth();
  },

  quickAdminLogin(email) {
    const users = window.AudioHaven.getUsers();
    const match = users.find(u => u.email.toLowerCase() === email.toLowerCase());
    if (match) {
      this.timedOutReason = false;
      window.AudioHaven.setAdminUser(match, true);
      sessionStorage.setItem('audiohaven_admin_last_active', String(Date.now()));
      this.showToast(this.t('toast_logged_in', { name: match.name, role: match.role }), 'success');
      this.checkAuth();
    }
  },

  handleLogout() {
    this.stopIdleTimer();
    this.timedOutReason = false;
    sessionStorage.removeItem('audiohaven_admin_last_active');
    window.AudioHaven.logoutAdmin();
    this.showToast(this.t('toast_logged_out'), 'info');
    this.checkAuth();
  },

  // Switch Active Navigation Tab
  switchTab(tab) {
    this.currentTab = tab;
    this.searchQuery = '';
    this.categoryFilter = 'all';
    this.stockFilter = 'all';
    this.mobileSidebarOpen = false;
    this.renderSidebar();
    this.renderTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  },

  // Toggle Mobile Sidebar
  toggleMobileSidebar() {
    this.mobileSidebarOpen = !this.mobileSidebarOpen;
    const sidebar = document.getElementById('fi-sidebar');
    const backdrop = document.getElementById('fi-sidebar-backdrop');
    if (sidebar && backdrop) {
      if (this.mobileSidebarOpen) {
        sidebar.classList.remove('-translate-x-full');
        backdrop.classList.remove('hidden');
      } else {
        sidebar.classList.add('-translate-x-full');
        backdrop.classList.add('hidden');
      }
    }
  },

  // Render Filament Left Sidebar
  renderSidebar() {
    const products = window.AudioHaven.getProducts();
    const orders = window.AudioHaven.getOrders();
    const categories = window.AudioHaven.getCategories();
    const users = window.AudioHaven.getUsers();

    const activeOrdersCount = orders.filter(o => o.status !== 'Delivered').length;

    const navItems = [
      {
        group: this.t('nav_group_main'),
        items: [
          {
            id: 'dashboard',
            label: this.t('nav_dashboard'),
            icon: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/></svg>`,
            badge: null
          }
        ]
      },
      {
        group: this.t('nav_group_shop'),
        items: [
          {
            id: 'products',
            label: this.t('nav_products'),
            icon: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"/></svg>`,
            badge: products.length
          },
          {
            id: 'categories',
            label: this.t('nav_categories'),
            icon: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z"/></svg>`,
            badge: categories.length
          },
          {
            id: 'orders',
            label: this.t('nav_orders'),
            icon: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01"/></svg>`,
            badge: activeOrdersCount > 0 ? `${activeOrdersCount} Active` : null,
            badgeClass: 'fi-badge-amber'
          }
        ]
      },
      {
        group: this.t('nav_group_users'),
        items: [
          {
            id: 'users',
            label: this.t('nav_users'),
            icon: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"/></svg>`,
            badge: users.length
          }
        ]
      }
    ];

    const sidebarNavHtml = navItems.map(grp => `
      <div class="space-y-1 pt-4 first:pt-0">
        <h3 class="px-3 text-[11px] font-bold uppercase tracking-wider text-slate-400">${grp.group}</h3>
        <div class="space-y-0.5 mt-1">
          ${grp.items.map(item => `
            <a href="javascript:void(0)" onclick="FilamentAdmin.switchTab('${item.id}')" class="fi-sidebar-item ${this.currentTab === item.id ? 'active' : ''}">
              ${item.icon}
              <span class="flex-1">${item.label}</span>
              ${item.badge !== null ? `
                <span class="text-[11px] font-semibold px-2 py-0.5 rounded-full ${item.badgeClass ? item.badgeClass : 'bg-slate-100 text-slate-600'}">
                  ${item.badge}
                </span>
              ` : ''}
            </a>
          `).join('')}
        </div>
      </div>
    `).join('');

    const sidebarContainer = document.getElementById('fi-sidebar-nav');
    if (sidebarContainer) {
      sidebarContainer.innerHTML = sidebarNavHtml;
    }
  },

  // Render Selected Tab Content
  renderTab(tab) {
    const container = document.getElementById('fi-main-content');
    if (!container) return;

    switch (tab) {
      case 'dashboard':
        this.renderDashboardTab(container);
        break;
      case 'products':
        this.renderProductsTab(container);
        break;
      case 'categories':
        this.renderCategoriesTab(container);
        break;
      case 'orders':
        this.renderOrdersTab(container);
        break;
      case 'users':
        this.renderUsersTab(container);
        break;
      default:
        this.renderDashboardTab(container);
    }
  },

  /* -------------------------------------------------------------
   * 1. FILAMENT DASHBOARD TAB (STATS OVERVIEW WIDGET)
   * ------------------------------------------------------------- */
  renderDashboardTab(container) {
    const products = window.AudioHaven.getProducts();
    const orders = window.AudioHaven.getOrders();
    const users = window.AudioHaven.getUsers();
    const categories = window.AudioHaven.getCategories();

    const totalRevenue = orders.reduce((sum, o) => sum + (o.subtotal || 0), 0);
    const lowStockCount = products.filter(p => p.stock <= 5).length;
    const activeShipments = orders.filter(o => o.status === 'Out for Delivery' || o.status === 'Shipped').length;

    // Recent orders preview
    const recentOrders = orders.slice(0, 5);

    container.innerHTML = `
      <div class="space-y-6">
        
        <!-- Filament Breadcrumbs & Page Header -->
        <div class="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div class="flex items-center gap-2 text-xs text-slate-500 mb-1">
              <span>Admin</span>
              <span>/</span>
              <span class="text-slate-900 font-semibold">${this.t('dash_breadcrumb')}</span>
            </div>
            <h1 class="text-2xl font-bold tracking-tight text-slate-900">${this.t('dash_title')}</h1>
          </div>

          <div class="flex items-center gap-2">
            <button onclick="FilamentAdmin.openAddProductModal()" class="fi-btn-primary">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"/></svg>
              ${this.t('dash_btn_new_prod')}
            </button>
            <a href="index.html" target="_blank" class="fi-btn-secondary">
              <svg class="w-4 h-4 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/></svg>
              ${this.t('dash_btn_view_store')}
            </a>
          </div>
        </div>

        <!-- Filament Stats Overview Widget (4 Stat Cards) -->
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          
          <!-- Card 1: Total Revenue -->
          <div class="fi-stat-card space-y-2">
            <div class="flex items-center justify-between text-xs text-slate-500 font-medium">
              <span>${this.t('stat_gmv')}</span>
              <span class="fi-badge fi-badge-emerald">+18.2%</span>
            </div>
            <div class="text-xl sm:text-2xl font-extrabold text-slate-900 font-mono">
              ${window.TrackerEngine.formatRupiah(totalRevenue)}
            </div>
            <div class="flex items-center justify-between pt-1 text-[11px] text-slate-400">
              <span>${this.t('stat_from_trans', { n: orders.length })}</span>
              <div class="fi-sparkline">
                <div class="fi-sparkline-bar h-2"></div>
                <div class="fi-sparkline-bar h-3"></div>
                <div class="fi-sparkline-bar h-4"></div>
                <div class="fi-sparkline-bar h-6 active"></div>
              </div>
            </div>
          </div>

          <!-- Card 2: Orders & Logistics -->
          <div class="fi-stat-card space-y-2">
            <div class="flex items-center justify-between text-xs text-slate-500 font-medium">
              <span>${this.t('stat_orders')}</span>
              <span class="fi-badge fi-badge-amber">${activeShipments} In-Transit</span>
            </div>
            <div class="text-xl sm:text-2xl font-extrabold text-slate-900 font-mono">
              ${orders.length}
            </div>
            <div class="flex items-center justify-between pt-1 text-[11px] text-slate-400">
              <span>${this.t('stat_qc_verified')}</span>
              <div class="fi-sparkline">
                <div class="fi-sparkline-bar h-4"></div>
                <div class="fi-sparkline-bar h-5"></div>
                <div class="fi-sparkline-bar h-3"></div>
                <div class="fi-sparkline-bar h-5 active"></div>
              </div>
            </div>
          </div>

          <!-- Card 3: Active Gear Catalog -->
          <div class="fi-stat-card space-y-2">
            <div class="flex items-center justify-between text-xs text-slate-500 font-medium">
              <span>${this.t('stat_products')}</span>
              ${lowStockCount > 0 ? `<span class="fi-badge fi-badge-rose">${lowStockCount} ${this.t('filter_low_stock')}</span>` : `<span class="fi-badge fi-badge-emerald">Healthy</span>`}
            </div>
            <div class="text-xl sm:text-2xl font-extrabold text-slate-900 font-mono">
              ${products.length} Items
            </div>
            <div class="flex items-center justify-between pt-1 text-[11px] text-slate-400">
              <span>${this.t('stat_across_cats', { n: categories.length })}</span>
              <div class="fi-sparkline">
                <div class="fi-sparkline-bar h-5"></div>
                <div class="fi-sparkline-bar h-6 active"></div>
                <div class="fi-sparkline-bar h-4"></div>
                <div class="fi-sparkline-bar h-5"></div>
              </div>
            </div>
          </div>

          <!-- Card 4: Registered Users -->
          <div class="fi-stat-card space-y-2">
            <div class="flex items-center justify-between text-xs text-slate-500 font-medium">
              <span>${this.t('stat_users')}</span>
              <span class="fi-badge fi-badge-blue">${users.length} Active</span>
            </div>
            <div class="text-xl sm:text-2xl font-extrabold text-slate-900 font-mono">
              ${users.length} Users
            </div>
            <div class="flex items-center justify-between pt-1 text-[11px] text-slate-400">
              <span>${this.t('stat_user_roles')}</span>
              <div class="fi-sparkline">
                <div class="fi-sparkline-bar h-3"></div>
                <div class="fi-sparkline-bar h-4"></div>
                <div class="fi-sparkline-bar h-5"></div>
                <div class="fi-sparkline-bar h-6 active"></div>
              </div>
            </div>
          </div>

        </div>

        <!-- Section 2: Recent Orders & Shipment Dispatcher -->
        <div class="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-xs">
          <div class="p-4 border-b border-slate-100 flex items-center justify-between">
            <div>
              <h3 class="text-sm font-bold text-slate-900">${this.t('dash_recent_orders')}</h3>
              <p class="text-xs text-slate-500">${this.t('dash_recent_sub')}</p>
            </div>
            <button onclick="FilamentAdmin.switchTab('orders')" class="text-xs font-semibold text-amber-600 hover:text-amber-700">
              ${this.t('dash_view_all_orders')}
            </button>
          </div>

          <div class="overflow-x-auto">
            <table class="fi-table">
              <thead>
                <tr>
                  <th>${this.t('th_order')}</th>
                  <th>${this.t('th_customer')}</th>
                  <th>${this.t('th_total')}</th>
                  <th>${this.t('th_payment')}</th>
                  <th>${this.t('th_status')}</th>
                  <th>${this.t('th_logistics')}</th>
                  <th class="text-right">${this.t('th_action')}</th>
                </tr>
              </thead>
              <tbody>
                ${recentOrders.map(o => `
                  <tr>
                    <td class="font-mono font-bold text-slate-900">#${o.id}</td>
                    <td>
                      <div class="font-semibold">${o.buyerName}</div>
                      <div class="text-[11px] text-slate-400">${o.orderDate}</div>
                    </td>
                    <td class="font-mono font-semibold">${window.TrackerEngine.formatRupiah(o.subtotal + (o.shippingFee || 0))}</td>
                    <td class="text-slate-600 text-xs">${o.paymentMethod}</td>
                    <td>${this.getFilamentStatusBadge(o.status)}</td>
                    <td class="font-mono text-xs text-slate-600">
                      <div>${o.courierName}</div>
                      <div class="text-[11px] text-amber-600 font-bold">${o.trackingNumber}</div>
                    </td>
                    <td class="text-right">
                      <button onclick="FilamentAdmin.openManageShipmentModal('${o.id}')" class="fi-btn-secondary text-xs py-1 px-2.5">
                        ${this.t('btn_manage')}
                      </button>
                    </td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    `;
  },

  /* -------------------------------------------------------------
   * 2. FILAMENT PRODUCTS RESOURCE TAB
   * ------------------------------------------------------------- */
  renderProductsTab(container) {
    let products = window.AudioHaven.getProducts();
    const categories = window.AudioHaven.getCategories();

    // Search filter
    if (this.searchQuery.trim()) {
      const q = this.searchQuery.toLowerCase();
      products = products.filter(p => p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q));
    }

    // Category filter
    if (this.categoryFilter !== 'all') {
      products = products.filter(p => p.category.toLowerCase() === this.categoryFilter.toLowerCase());
    }

    // Stock filter
    if (this.stockFilter === 'in_stock') {
      products = products.filter(p => p.stock > 0);
    } else if (this.stockFilter === 'low_stock') {
      products = products.filter(p => p.stock > 0 && p.stock <= 5);
    } else if (this.stockFilter === 'out_of_stock') {
      products = products.filter(p => p.stock === 0);
    }

    container.innerHTML = `
      <div class="space-y-6">
        
        <!-- Header -->
        <div class="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div class="flex items-center gap-2 text-xs text-slate-500 mb-1">
              <span>Admin</span>
              <span>/</span>
              <span>${this.t('nav_group_shop')}</span>
              <span>/</span>
              <span class="text-slate-900 font-semibold">${this.t('prod_breadcrumb')}</span>
            </div>
            <h1 class="text-2xl font-bold tracking-tight text-slate-900">${this.t('prod_title')}</h1>
          </div>

          <button onclick="FilamentAdmin.openAddProductModal()" class="fi-btn-primary">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"/></svg>
            ${this.t('dash_btn_new_prod')}
          </button>
        </div>

        <!-- Filament Table Container -->
        <div class="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-xs">
          
          <!-- Filament Table Filter Bar -->
          <div class="p-3.5 border-b border-slate-100 flex flex-wrap items-center justify-between gap-3 bg-slate-50/50">
            <!-- Search -->
            <div class="relative flex-1 min-w-[220px] max-w-sm">
              <input 
                type="text" 
                placeholder="${this.t('prod_search_ph')}" 
                value="${this.searchQuery}"
                oninput="FilamentAdmin.handleProductSearch(this.value)"
                class="w-full pl-9 pr-3 py-1.5 text-xs bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-amber-500"
              />
              <svg class="w-4 h-4 text-slate-400 absolute left-2.5 top-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/></svg>
            </div>

            <!-- Category & Stock Filters -->
            <div class="flex items-center gap-2">
              <select onchange="FilamentAdmin.handleCategoryFilter(this.value)" class="text-xs p-1.5 bg-white border border-slate-200 rounded-lg text-slate-700">
                <option value="all">${this.t('filter_all_cats')}</option>
                ${categories.map(c => `<option value="${c.name}" ${this.categoryFilter === c.name ? 'selected' : ''}>${c.name}</option>`).join('')}
              </select>

              <select onchange="FilamentAdmin.handleStockFilter(this.value)" class="text-xs p-1.5 bg-white border border-slate-200 rounded-lg text-slate-700">
                <option value="all">${this.t('filter_all_stock')}</option>
                <option value="in_stock" ${this.stockFilter === 'in_stock' ? 'selected' : ''}>${this.t('filter_in_stock')}</option>
                <option value="low_stock" ${this.stockFilter === 'low_stock' ? 'selected' : ''}>${this.t('filter_low_stock')}</option>
                <option value="out_of_stock" ${this.stockFilter === 'out_of_stock' ? 'selected' : ''}>${this.t('filter_out_of_stock')}</option>
              </select>
            </div>
          </div>

          <!-- Table -->
          <div class="overflow-x-auto">
            <table class="fi-table">
              <thead>
                <tr>
                  <th class="w-12"><input type="checkbox" class="rounded border-slate-300 text-amber-600 focus:ring-amber-500"></th>
                  <th>${this.t('th_product_name')}</th>
                  <th>${this.t('th_category')}</th>
                  <th>${this.t('th_price')}</th>
                  <th>${this.t('th_stock_status')}</th>
                  <th>${this.t('th_driver_config')}</th>
                  <th class="text-right">${this.t('th_actions')}</th>
                </tr>
              </thead>
              <tbody>
                ${products.length === 0 ? `
                  <tr>
                    <td colspan="7" class="text-center py-8 text-slate-400 text-xs">
                      ${this.t('prod_no_results')}
                    </td>
                  </tr>
                ` : products.map(p => `
                  <tr class="${p.stock === 0 ? 'bg-slate-50/80 opacity-75' : ''}">
                    <td><input type="checkbox" class="rounded border-slate-300 text-amber-600 focus:ring-amber-500"></td>
                    <td>
                      <div class="flex items-center gap-3">
                        <img src="${p.image}" alt="${p.name}" class="w-10 h-10 object-cover rounded-lg border border-slate-200 ${p.stock === 0 ? 'filter grayscale contrast-75' : ''}" />
                        <div>
                          <div class="font-bold ${p.stock === 0 ? 'text-slate-600' : 'text-slate-900'}">${p.name}</div>
                        </div>
                      </div>
                    </td>
                    <td>
                      <span class="fi-badge fi-badge-slate">${p.category}</span>
                    </td>
                    <td class="font-mono font-bold text-slate-900">${window.TrackerEngine.formatRupiah(p.price)}</td>
                    <td>
                      ${p.stock > 5 ? `
                        <span class="fi-badge fi-badge-emerald">${p.stock} ${this.t('filter_in_stock')}</span>
                      ` : p.stock > 0 ? `
                        <span class="fi-badge fi-badge-amber">${p.stock} ${this.t('filter_low_stock')}</span>
                      ` : `
                        <span class="fi-badge fi-badge-rose">${this.t('filter_out_of_stock')}</span>
                      `}
                    </td>
                    <td class="text-xs text-slate-600 max-w-[200px] truncate">
                      ${p.specs ? (p.specs.driver || p.specs.dacChip || p.specs.type || p.category) : p.category}
                    </td>
                    <td class="text-right">
                      <div class="flex items-center justify-end gap-1">
                        <button onclick="FilamentAdmin.openEditProductModal('${p.id}')" class="p-1.5 text-slate-500 hover:text-amber-600 rounded hover:bg-slate-100" title="Edit">
                          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"/></svg>
                        </button>
                        <button onclick="FilamentAdmin.deleteProduct('${p.id}')" class="p-1.5 text-slate-500 hover:text-rose-600 rounded hover:bg-slate-100" title="Delete">
                          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/></svg>
                        </button>
                      </div>
                    </td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>

          <!-- Filament Table Footer Pagination -->
          <div class="p-3 border-t border-slate-100 bg-slate-50/50 flex items-center justify-between text-xs text-slate-500">
            <span>${this.t('prod_showing', { n: products.length })}</span>
            <div class="flex items-center gap-1">
              <button disabled class="px-2.5 py-1 rounded bg-white border border-slate-200 opacity-50 cursor-not-allowed">${this.t('btn_prev')}</button>
              <button disabled class="px-2.5 py-1 rounded bg-white border border-slate-200 opacity-50 cursor-not-allowed">${this.t('btn_next')}</button>
            </div>
          </div>

        </div>

      </div>
    `;
  },

  handleProductSearch(val) {
    this.searchQuery = val;
    const container = document.getElementById('fi-main-content');
    if (container) this.renderProductsTab(container);
  },

  handleCategoryFilter(val) {
    this.categoryFilter = val;
    const container = document.getElementById('fi-main-content');
    if (container) this.renderProductsTab(container);
  },

  handleStockFilter(val) {
    this.stockFilter = val;
    const container = document.getElementById('fi-main-content');
    if (container) this.renderProductsTab(container);
  },

  /* -------------------------------------------------------------
   * 3. FILAMENT ORDERS & LOGISTICS RESOURCE TAB
   * ------------------------------------------------------------- */
  renderOrdersTab(container) {
    const orders = window.AudioHaven.getOrders();

    container.innerHTML = `
      <div class="space-y-6">
        
        <div class="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div class="flex items-center gap-2 text-xs text-slate-500 mb-1">
              <span>Admin</span>
              <span>/</span>
              <span>${this.t('nav_group_shop')}</span>
              <span>/</span>
              <span class="text-slate-900 font-semibold">${this.t('orders_breadcrumb')}</span>
            </div>
            <h1 class="text-2xl font-bold tracking-tight text-slate-900">${this.t('orders_title')}</h1>
          </div>
        </div>

        <div class="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-xs">
          <div class="overflow-x-auto">
            <table class="fi-table">
              <thead>
                <tr>
                  <th>${this.t('th_order_num')}</th>
                  <th>${this.t('th_cust_info')}</th>
                  <th>${this.t('th_items_bought')}</th>
                  <th>${this.t('th_total_pay')}</th>
                  <th>${this.t('th_curr_stage')}</th>
                  <th>${this.t('th_tracking_courier')}</th>
                  <th class="text-right">${this.t('th_actions')}</th>
                </tr>
              </thead>
              <tbody>
                ${orders.map(o => `
                  <tr>
                    <td class="font-mono font-bold text-slate-900">#${o.id}</td>
                    <td>
                      <div class="font-bold text-slate-900">${o.buyerName}</div>
                      <div class="text-[11px] text-slate-500">${o.shippingAddress}</div>
                      <div class="text-[11px] text-slate-400 mt-0.5">${o.buyerPhone}</div>
                    </td>
                    <td>
                      <div class="space-y-1">
                        ${o.items.map(item => `
                          <div class="text-xs text-slate-700">
                            <span class="font-semibold">${item.qty}x</span> ${item.name}
                          </div>
                        `).join('')}
                      </div>
                    </td>
                    <td class="font-mono font-bold text-slate-900">${window.TrackerEngine.formatRupiah(o.subtotal + (o.shippingFee || 0))}</td>
                    <td>
                      ${this.getFilamentStatusBadge(o.status)}
                    </td>
                    <td class="font-mono text-xs">
                      <div class="font-bold text-amber-700">${o.trackingNumber}</div>
                      <div class="text-[11px] text-slate-400">${o.courierName}</div>
                    </td>
                    <td class="text-right">
                      <div class="flex items-center justify-end gap-2">
                        <button onclick="FilamentAdmin.openManageShipmentModal('${o.id}')" class="fi-btn-secondary text-xs py-1 px-3">
                          <svg class="w-3.5 h-3.5 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"/></svg>
                          ${this.t('btn_update_shipment')}
                        </button>
                      </div>
                    </td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    `;
  },

  /* -------------------------------------------------------------
   * 4. FILAMENT CATEGORIES RESOURCE TAB
   * ------------------------------------------------------------- */
  renderCategoriesTab(container) {
    const categories = window.AudioHaven.getCategories();
    const products = window.AudioHaven.getProducts();

    container.innerHTML = `
      <div class="space-y-6">
        
        <div class="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div class="flex items-center gap-2 text-xs text-slate-500 mb-1">
              <span>Admin</span>
              <span>/</span>
              <span>${this.t('nav_group_shop')}</span>
              <span>/</span>
              <span class="text-slate-900 font-semibold">${this.t('cat_breadcrumb')}</span>
            </div>
            <h1 class="text-2xl font-bold tracking-tight text-slate-900">${this.t('cat_title')}</h1>
          </div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
          
          <!-- Categories Table -->
          <div class="md:col-span-2 bg-white border border-slate-200 rounded-xl overflow-hidden shadow-xs">
            <table class="fi-table">
              <thead>
                <tr>
                  <th>${this.t('th_cat_name')}</th>
                  <th>${this.t('th_cat_desc')}</th>
                  <th>${this.t('th_cat_count')}</th>
                  <th class="text-right">${this.t('th_actions')}</th>
                </tr>
              </thead>
              <tbody>
                ${categories.map(cat => {
      const count = products.filter(p => p.category === cat.name).length;
      return `
                    <tr>
                      <td class="font-bold text-slate-900">${cat.name}</td>
                      <td class="text-xs text-slate-500">${cat.description || 'Audiophile category'}</td>
                      <td>
                        <span class="fi-badge fi-badge-amber">${count} items</span>
                      </td>
                      <td class="text-right">
                        <button onclick="FilamentAdmin.deleteCategory('${cat.id}')" class="text-xs text-rose-600 hover:text-rose-800 font-semibold">
                          ${this.t('btn_delete')}
                        </button>
                      </td>
                    </tr>
                  `;
    }).join('')}
              </tbody>
            </table>
          </div>

          <!-- Add Category Card -->
          <div class="bg-white border border-slate-200 rounded-xl p-5 shadow-xs space-y-4">
            <h3 class="text-sm font-bold text-slate-900">${this.t('card_add_cat')}</h3>
            <form onsubmit="FilamentAdmin.handleAddCategory(event)" class="space-y-3 text-xs">
              <div>
                <label class="block font-semibold text-slate-700 mb-1">${this.t('lbl_cat_name')}</label>
                <input type="text" id="fi-cat-name" required placeholder="e.g. Wireless DAC" class="w-full p-2 border border-slate-200 rounded-lg focus:ring-1 focus:ring-amber-500" />
              </div>
              <div>
                <label class="block font-semibold text-slate-700 mb-1">${this.t('lbl_cat_desc')}</label>
                <textarea id="fi-cat-desc" rows="2" placeholder="Category purpose..." class="w-full p-2 border border-slate-200 rounded-lg focus:ring-1 focus:ring-amber-500"></textarea>
              </div>
              <button type="submit" class="fi-btn-primary w-full text-xs">
                ${this.t('btn_create_cat')}
              </button>
            </form>
          </div>

        </div>

      </div>
    `;
  },

  handleAddCategory(e) {
    e.preventDefault();
    const name = document.getElementById('fi-cat-name').value.trim();
    const description = document.getElementById('fi-cat-desc').value.trim();
    if (!name) return;

    try {
      window.AudioHaven.addCategory(name, description);
      this.showToast(`Category "${name}" created!`, 'success');
      this.renderSidebar();
      const container = document.getElementById('fi-main-content');
      if (container) this.renderCategoriesTab(container);
    } catch (err) {
      this.showToast(err.message, 'error');
    }
  },

  deleteCategory(catId) {
    if (confirm('Delete this category? Products in this category will remain.')) {
      window.AudioHaven.deleteCategory(catId);
      this.showToast('Category deleted', 'info');
      this.renderSidebar();
      const container = document.getElementById('fi-main-content');
      if (container) this.renderCategoriesTab(container);
    }
  },

  /* -------------------------------------------------------------
   * 5. FILAMENT USERS RESOURCE TAB
   * ------------------------------------------------------------- */
  renderUsersTab(container) {
    const users = window.AudioHaven.getUsers();

    container.innerHTML = `
      <div class="space-y-6">
        
        <div class="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div class="flex items-center gap-2 text-xs text-slate-500 mb-1">
              <span>Admin</span>
              <span>/</span>
              <span>${this.t('nav_group_users')}</span>
              <span>/</span>
              <span class="text-slate-900 font-semibold">${this.t('users_breadcrumb')}</span>
            </div>
            <h1 class="text-2xl font-bold tracking-tight text-slate-900">${this.t('users_title')}</h1>
          </div>
        </div>

        <div class="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-xs">
          <table class="fi-table">
            <thead>
              <tr>
                <th>${this.t('th_user_info')}</th>
                <th>${this.t('th_email')}</th>
                <th>${this.t('th_role')}</th>
                <th>${this.t('th_acc_status')}</th>
                <th>${this.t('th_reg_date')}</th>
                <th class="text-right">${this.t('th_actions')}</th>
              </tr>
            </thead>
            <tbody>
              ${users.map(u => `
                <tr>
                  <td>
                    <div class="font-bold text-slate-900">${u.name}</div>
                    <div class="text-[11px] text-slate-400">${u.phone || '-'}</div>
                  </td>
                  <td class="font-mono text-slate-600">${u.email}</td>
                  <td>
                    ${u.role === 'admin' ? `<span class="fi-badge fi-badge-purple">${this.t('role_admin')}</span>` :
        u.role === 'seller' ? `<span class="fi-badge fi-badge-amber">${this.t('role_seller')}</span>` :
          `<span class="fi-badge fi-badge-blue">${this.t('role_buyer')}</span>`}
                  </td>
                  <td>
                    <span class="fi-badge fi-badge-emerald">${this.t('badge_active')}</span>
                  </td>
                  <td class="text-slate-500 font-mono text-xs">${u.joinedDate || '2026-06-15'}</td>
                  <td class="text-right">
                    ${u.role !== 'admin' ? `
                      <button onclick="FilamentAdmin.deleteUser('${u.id}')" class="text-xs text-rose-600 hover:text-rose-800 font-semibold">
                        ${this.t('btn_delete')}
                      </button>
                    ` : `<span class="text-slate-400 text-xs italic">${this.t('txt_protected')}</span>`}
                  </td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>

      </div>
    `;
  },

  deleteUser(userId) {
    if (confirm('Delete this user account?')) {
      window.AudioHaven.deleteUser(userId);
      this.showToast('User deleted', 'info');
      this.renderSidebar();
      const container = document.getElementById('fi-main-content');
      if (container) this.renderUsersTab(container);
    }
  },

  /* -------------------------------------------------------------
   * 6. FILAMENT MODALS (ADD/EDIT PRODUCT & LOCAL FILE UPLOAD)
   * ------------------------------------------------------------- */
  openAddProductModal() {
    this.openProductSlideOver(null);
  },

  openEditProductModal(productId) {
    const product = window.AudioHaven.getProductById(productId);
    this.openProductSlideOver(product);
  },

  openProductSlideOver(product = null) {
    const isEdit = !!product;
    const categories = window.AudioHaven.getCategories();
    const defaultImg = product ? product.image : 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=800';

    const modalHtml = `
      <div id="fi-product-modal" class="fixed inset-0 z-50 flex items-center justify-end bg-slate-900/60 backdrop-blur-xs fi-modal-overlay">
        <div class="bg-white h-full w-full max-w-xl shadow-2xl border-l border-slate-200 flex flex-col justify-between fi-slideover-content">
          
          <div class="p-6 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
            <div>
              <span class="text-xs font-mono font-bold uppercase tracking-wider text-amber-600">Filament Resource Form</span>
              <h3 class="text-lg font-bold text-slate-900">${isEdit ? this.t('modal_prod_edit') : this.t('modal_prod_create')}</h3>
            </div>
            <button onclick="document.getElementById('fi-product-modal').remove()" class="p-2 text-slate-400 hover:text-slate-600 rounded">✕</button>
          </div>

          <form id="fi-product-form" onsubmit="FilamentAdmin.handleSaveProduct(event, '${product ? product.id : ''}')" class="p-6 overflow-y-auto space-y-4 text-xs flex-1">
            <div>
              <label class="block font-semibold text-slate-700 mb-1">${this.t('lbl_prod_name')}</label>
              <input type="text" id="fi-p-name" required value="${product ? product.name : ''}" placeholder="${this.t('ph_prod_name')}" class="w-full p-2.5 border border-slate-200 rounded-lg focus:ring-1 focus:ring-amber-500 font-medium" />
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label class="block font-semibold text-slate-700 mb-1">${this.t('lbl_prod_cat')}</label>
                <select id="fi-p-category" class="w-full p-2.5 border border-slate-200 rounded-lg text-slate-800">
                  ${categories.map(c => `
                    <option value="${c.name}" ${product && product.category === c.name ? 'selected' : ''}>${c.name}</option>
                  `).join('')}
                </select>
              </div>

              <div>
                <label class="block font-semibold text-slate-700 mb-1">${this.t('lbl_prod_price')}</label>
                <input type="number" id="fi-p-price" required min="1000" step="1000" value="${product ? product.price : 500000}" class="w-full p-2.5 border border-slate-200 rounded-lg text-slate-800 font-mono" />
              </div>

              <div>
                <label class="block font-semibold text-slate-700 mb-1">${this.t('lbl_prod_stock')}</label>
                <input type="number" id="fi-p-stock" required min="0" value="${product ? product.stock : 10}" class="w-full p-2.5 border border-slate-200 rounded-lg text-slate-800 font-mono" />
              </div>
            </div>

            <!-- Image File Upload Component with FileReader -->
            <div>
              <label class="block font-semibold text-slate-700 mb-1">${this.t('lbl_prod_image')}</label>
              
              <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-3">
                <div class="flex items-center gap-4">
                  <!-- Thumbnail Preview Box -->
                  <div class="relative w-20 h-20 rounded-lg border-2 border-slate-300 bg-white flex items-center justify-center overflow-hidden shrink-0 shadow-2xs">
                    <img id="fi-p-image-preview" src="${defaultImg}" class="w-full h-full object-cover" />
                    <div id="fi-p-image-placeholder" class="hidden text-slate-400 flex flex-col items-center justify-center p-2 text-center">
                      <svg class="w-6 h-6 text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg>
                    </div>
                  </div>

                  <!-- Upload Button & File Input -->
                  <div class="flex-1 space-y-1.5">
                    <input 
                      type="file" 
                      id="fi-p-image-file" 
                      accept="image/*" 
                      class="hidden" 
                      onchange="FilamentAdmin.handleImageUpload(event)" 
                    />
                    <button 
                      type="button" 
                      onclick="document.getElementById('fi-p-image-file').click()" 
                      class="fi-btn-secondary text-xs flex items-center gap-2 py-2 px-3.5 shadow-2xs">
                      <svg class="w-4 h-4 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12"/>
                      </svg>
                      <span class="font-bold">${this.t('btn_upload_image')}</span>
                    </button>
                    <p class="text-[11px] text-slate-400 leading-snug">
                      ${this.t('upload_hint')}
                    </p>
                  </div>
                </div>

                <!-- Fallback URL collapsible -->
                <div class="pt-2 border-t border-slate-200/60">
                  <details class="text-[11px] text-slate-500 cursor-pointer">
                    <summary class="hover:text-amber-600 font-semibold">${this.t('lbl_or_url')}</summary>
                    <div class="mt-2">
                      <input 
                        type="url" 
                        id="fi-p-image-url" 
                        oninput="FilamentAdmin.handleImageUrlInput(this.value)" 
                        value="${defaultImg}" 
                        placeholder="https://..." 
                        class="w-full p-2 border border-slate-200 rounded-lg text-slate-800 font-mono text-[11px] bg-white" 
                      />
                    </div>
                  </details>
                  <!-- Hidden input preserving resolved Base64 / URL value -->
                  <input type="hidden" id="fi-p-image-val" value="${defaultImg}" />
                </div>
              </div>
            </div>

            <div>
              <label class="block font-semibold text-slate-700 mb-1">${this.t('lbl_prod_desc')}</label>
              <textarea id="fi-p-desc" required rows="3" placeholder="${this.t('ph_prod_desc')}" class="w-full p-2.5 border border-slate-200 rounded-lg text-slate-800 leading-relaxed">${product ? product.description : ''}</textarea>
            </div>
          </form>

          <div class="p-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between">
            <button type="button" onclick="document.getElementById('fi-product-modal').remove()" class="fi-btn-secondary text-xs">
              ${this.t('btn_cancel')}
            </button>
            <button type="button" onclick="document.getElementById('fi-product-form').requestSubmit()" class="fi-btn-primary text-xs">
              ${isEdit ? this.t('btn_save_changes') : this.t('btn_create_product')}
            </button>
          </div>

        </div>
      </div>
    `;

    document.body.insertAdjacentHTML('beforeend', modalHtml);
  },

  // Handle Local Image File Upload (PNG, JPG, WEBP via FileReader)
  handleImageUpload(e) {
    const file = e.target.files && e.target.files[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      this.showToast('Format file harus berupa gambar (PNG, JPG, WEBP, JPEG).', 'error');
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      const dataUrl = event.target.result;
      const previewImg = document.getElementById('fi-p-image-preview');
      const placeholder = document.getElementById('fi-p-image-placeholder');
      const urlInput = document.getElementById('fi-p-image-url');
      const hiddenVal = document.getElementById('fi-p-image-val');

      if (previewImg) {
        previewImg.src = dataUrl;
        previewImg.classList.remove('hidden');
      }
      if (placeholder) {
        placeholder.classList.add('hidden');
      }
      if (urlInput) urlInput.value = dataUrl;
      if (hiddenVal) hiddenVal.value = dataUrl;

      this.showToast(this.t('toast_img_loaded'), 'success');
    };
    reader.readAsDataURL(file);
  },

  handleImageUrlInput(val) {
    const previewImg = document.getElementById('fi-p-image-preview');
    const placeholder = document.getElementById('fi-p-image-placeholder');
    const hiddenVal = document.getElementById('fi-p-image-val');

    if (previewImg) {
      if (val.trim()) {
        previewImg.src = val.trim();
        previewImg.classList.remove('hidden');
        if (placeholder) placeholder.classList.add('hidden');
      } else {
        previewImg.classList.add('hidden');
        if (placeholder) placeholder.classList.remove('hidden');
      }
    }
    if (hiddenVal) hiddenVal.value = val.trim();
  },

  handleSaveProduct(e, existingId) {
    e.preventDefault();
    const name = document.getElementById('fi-p-name').value.trim();
    const category = document.getElementById('fi-p-category').value;
    const price = parseInt(document.getElementById('fi-p-price').value) || 0;
    const stock = parseInt(document.getElementById('fi-p-stock').value) || 0;
    const image = document.getElementById('fi-p-image-val')?.value || document.getElementById('fi-p-image-url')?.value || 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=800';
    const description = document.getElementById('fi-p-desc').value.trim();

    const currentUser = window.AudioHaven.getAdminUser();
    const sellerName = (currentUser && currentUser.storeName) ? currentUser.storeName : 'AudioHaven';

    if (existingId) {
      const existing = window.AudioHaven.getProductById(existingId);
      window.AudioHaven.updateProduct(existingId, {
        name, category, price, stock, image, description,
        specs: (existing && existing.specs) ? existing.specs : { type: category }
      });
      this.showToast(this.t('toast_prod_updated', { name }), 'success');
    } else {
      window.AudioHaven.addProduct({
        name, category, price, stock, image, description,
        sellerName,
        specs: { type: category }
      });
      this.showToast(this.t('toast_prod_created', { name }), 'success');
    }

    const modal = document.getElementById('fi-product-modal');
    if (modal) modal.remove();
    this.renderSidebar();
    const container = document.getElementById('fi-main-content');
    if (container) this.renderProductsTab(container);
  },

  deleteProduct(id) {
    if (confirm('Delete this product?')) {
      window.AudioHaven.deleteProduct(id);
      this.showToast(this.t('toast_prod_deleted'), 'info');
      this.renderSidebar();
      const container = document.getElementById('fi-main-content');
      if (container) this.renderProductsTab(container);
    }
  },

  // Modal to Manage Order Logistics & Package Tracking
  openManageShipmentModal(orderId) {
    const order = window.AudioHaven.getOrderById(orderId);
    if (!order) return;

    const modalHtml = `
      <div id="fi-shipment-modal" class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs fi-modal-overlay">
        <div class="bg-white rounded-2xl shadow-2xl border border-slate-200 max-w-lg w-full p-6 fi-modal-content space-y-5">
          
          <div class="flex items-center justify-between border-b border-slate-100 pb-3">
            <div>
              <span class="text-xs font-mono font-bold uppercase tracking-wider text-amber-600">Package Logistics Controller</span>
              <h3 class="text-base font-bold text-slate-900">${this.t('modal_shipment_title', { id: order.id })}</h3>
            </div>
            <button onclick="document.getElementById('fi-shipment-modal').remove()" class="p-1.5 text-slate-400 hover:text-slate-600 rounded">✕</button>
          </div>

          <div class="space-y-4 text-xs">
            <div class="p-3 bg-slate-50 border border-slate-200 rounded-lg space-y-1">
              <p class="font-bold text-slate-800">${this.t('lbl_recipient')} ${order.buyerName} (${order.buyerPhone})</p>
              <p class="text-slate-500">${order.shippingAddress}</p>
            </div>

            <div>
              <label class="block font-semibold text-slate-700 mb-1">${this.t('lbl_shipment_status')}</label>
              <select id="shipment-status-select" class="w-full p-2.5 border border-slate-200 rounded-lg font-bold text-slate-800 focus:ring-1 focus:ring-amber-500">
                <option value="Pending" ${order.status === 'Pending' ? 'selected' : ''}>${this.t('status_pending')}</option>
                <option value="Processing" ${order.status === 'Processing' ? 'selected' : ''}>${this.t('status_processing')}</option>
                <option value="Shipped" ${order.status === 'Shipped' ? 'selected' : ''}>${this.t('status_shipped')}</option>
                <option value="Out for Delivery" ${order.status === 'Out for Delivery' ? 'selected' : ''}>${this.t('status_out_delivery')}</option>
                <option value="Delivered" ${order.status === 'Delivered' ? 'selected' : ''}>${this.t('status_delivered')}</option>
              </select>
            </div>

            <div>
              <label class="block font-semibold text-slate-700 mb-1">${this.t('lbl_tracking_num')}</label>
              <input type="text" id="shipment-tracking-num" value="${order.trackingNumber}" class="w-full p-2.5 border border-slate-200 rounded-lg font-mono font-bold text-slate-800" />
            </div>

            <div>
              <label class="block font-semibold text-slate-700 mb-1">${this.t('lbl_tracking_note')}</label>
              <input type="text" id="shipment-note" placeholder="${this.t('ph_tracking_note')}" class="w-full p-2.5 border border-slate-200 rounded-lg text-slate-800" />
            </div>
          </div>

          <div class="pt-4 border-t border-slate-100 flex items-center justify-between">
            <button onclick="window.TrackerEngine && window.TrackerEngine.renderTrackingModal ? document.body.insertAdjacentHTML('beforeend', window.TrackerEngine.renderTrackingModal(window.AudioHaven.getOrderById('${order.id}'))) : null" class="text-xs text-amber-600 hover:underline font-semibold">
              ${this.t('btn_preview_tracker')}
            </button>

            <div class="flex items-center gap-2">
              <button onclick="document.getElementById('fi-shipment-modal').remove()" class="fi-btn-secondary text-xs">
                ${this.t('btn_cancel')}
              </button>
              <button onclick="FilamentAdmin.saveShipmentUpdate('${order.id}')" class="fi-btn-primary text-xs">
                ${this.t('btn_save_dispatch')}
              </button>
            </div>
          </div>

        </div>
      </div>
    `;

    document.body.insertAdjacentHTML('beforeend', modalHtml);
  },

  saveShipmentUpdate(orderId) {
    const newStatus = document.getElementById('shipment-status-select').value;
    const trackingNum = document.getElementById('shipment-tracking-num').value.trim();
    const note = document.getElementById('shipment-note').value.trim();

    const orders = window.AudioHaven.getOrders();
    const order = orders.find(o => o.id === orderId);
    if (order) {
      if (trackingNum) order.trackingNumber = trackingNum;
      window.AudioHaven.setOrders(orders);
      window.AudioHaven.updateOrderStatus(orderId, newStatus, note || `Stage updated to: ${newStatus}`);
    }

    const modal = document.getElementById('fi-shipment-modal');
    if (modal) modal.remove();

    this.showToast(this.t('toast_order_updated', { id: orderId, status: newStatus }), 'success');
    this.renderTab(this.currentTab);
  },

  getFilamentStatusBadge(status) {
    switch (status) {
      case 'Delivered':
        return '<span class="fi-badge fi-badge-emerald"><span class="w-1.5 h-1.5 rounded-full bg-emerald-600"></span>Delivered</span>';
      case 'Out for Delivery':
        return '<span class="fi-badge fi-badge-blue"><span class="w-1.5 h-1.5 rounded-full bg-blue-600 animate-pulse"></span>Out for Delivery</span>';
      case 'Shipped':
        return '<span class="fi-badge fi-badge-amber"><span class="w-1.5 h-1.5 rounded-full bg-amber-600"></span>Shipped</span>';
      case 'Processing':
        return '<span class="fi-badge fi-badge-purple"><span class="w-1.5 h-1.5 rounded-full bg-purple-600"></span>Processing & Tested</span>';
      case 'Pending':
      default:
        return '<span class="fi-badge fi-badge-slate"><span class="w-1.5 h-1.5 rounded-full bg-slate-400"></span>Pending</span>';
    }
  },

  showToast(message, type = 'info') {
    let container = document.getElementById('fi-toast-container');
    if (!container) {
      container = document.createElement('div');
      container.id = 'fi-toast-container';
      container.className = 'fixed top-5 right-5 z-50 flex flex-col gap-2 max-w-sm pointer-events-none';
      document.body.appendChild(container);
    }

    const toast = document.createElement('div');
    const bg = type === 'success' ? 'bg-amber-600 text-white' : type === 'error' ? 'bg-rose-600 text-white' : 'bg-slate-900 text-white';
    toast.className = `p-3.5 rounded-xl shadow-xl text-xs font-semibold flex items-center gap-2 pointer-events-auto transform transition-all duration-300 -translate-y-2 opacity-0 ${bg}`;
    toast.innerHTML = `
      <span>${type === 'success' ? '✓' : type === 'error' ? '⚠' : 'ℹ'}</span>
      <span>${message}</span>
    `;

    container.appendChild(toast);
    setTimeout(() => toast.classList.remove('-translate-y-2', 'opacity-0'), 10);
    setTimeout(() => {
      toast.classList.add('-translate-y-2', 'opacity-0');
      setTimeout(() => toast.remove(), 300);
    }, 3200);
  },

  bindEvents() {
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        const modals = document.querySelectorAll('#fi-product-modal, #fi-shipment-modal, #tracking-modal');
        modals.forEach(m => m.remove());
      }
    });

    // Reset 5-minute security idle timer on user interactions
    const activityEvents = ['mousemove', 'mousedown', 'keydown', 'scroll', 'touchstart', 'click'];
    activityEvents.forEach((evt) => {
      window.addEventListener(evt, () => {
        if (window.AudioHaven && window.AudioHaven.getAdminUser()) {
          this.resetIdleTimer(false);
        }
      }, { passive: true });
    });
  }
};

window.FilamentAdmin = FilamentAdmin;
document.addEventListener('DOMContentLoaded', () => {
  FilamentAdmin.init();
});
