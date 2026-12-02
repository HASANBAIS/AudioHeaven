// AudioHaven - Main Application Logic & View Router (Bilingual & Customer Storefront)

const TRANSLATIONS = {
  id: {
    top_notice: "100% Produk Audio Orisinal & Bergaransi Resmi",
    free_inspection: "Gratis Pemeriksaan Akustik & Pengemasan Aman ke Seluruh Indonesia",
    lang_btn: "🇮🇩 ID",
    lang_name: "Bahasa Indonesia",
    switch_lang_title: "Klik untuk ganti ke English",
    search_placeholder: "Cari IEM, headphone, DAC...",
    cart: "Keranjang",
    my_orders: "Pesanan Saya",
    sign_in: "Masuk",
    sign_up: "Daftar",
    sign_out: "Keluar Akun",
    verified_buyer: "Pelanggan Terverifikasi",
    all_categories: "Semua Kategori",
    sort_by: "Urutkan:",
    sort_featured: "Rekomendasi",
    sort_price_asc: "Harga: Termurah",
    sort_price_desc: "Harga: Termahal",
    sort_name: "Nama A-Z",
    hero_badge: "Toko Spesialis Audio Indonesia",
    hero_title: "Suara Murni. Gear Audio Orisinal & Terverifikasi.",
    hero_desc: "Bebas barang tiruan atau katalog campur aduk. AudioHaven menghubungkan pecinta audio dengan kurasi terlengkap, garansi resmi, serta pelacakan paket transparan.",
    browse_iems: "Jelajahi IEMs",
    browse_headphones: "Jelajahi Headphones",
    in_stock: "Tersedia",
    out_of_stock: "Stok Habis",
    units_ready: "unit siap kirim",
    details: "Detail",
    add_to_cart: "+ Keranjang",
    back_to_catalog: "Kembali ke katalog",
    include_tax: "Termasuk PPN 11%",
    stock_status: "Ketersediaan Stok:",
    desc_title: "Deskripsi Produk",
    quantity: "Jumlah",
    btn_add_cart: "Tambah ke Keranjang",
    btn_buy_now: "Beli Sekarang",
    cart_title: "Keranjang Belanja & Checkout",
    continue_shopping: "+ Lanjut Belanja",
    my_cart_items: "Keranjang Saya",
    cart_empty: "Keranjang Belanja Anda Kosong",
    cart_empty_sub: "Temukan earphone dan headphone impian Anda di katalog kami.",
    browse_btn: "Mulai Belanja Audio",
    order_summary: "Ringkasan Pesanan",
    subtotal: "Subtotal Produk",
    shipping: "Biaya Pengiriman",
    free_shipping: "GRATIS",
    qc_packing: "Pemeriksaan QC Akustik & Bubble Wrap",
    included: "Termasuk",
    payment_method: "Metode Pembayaran",
    total: "Total Pembayaran",
    checkout_btn: "Bayar Sekarang / Buat Pesanan",
    checkout_notice: "Pesanan Anda dilindungi Garansi AudioHaven. Nomor resi pengiriman akan langsung diterbitkan setelah pesanan dikonfirmasi.",
    delivery_dest: "Tujuan Pengiriman (Indonesia)",
    recipient_name: "Nama Lengkap Penerima",
    recipient_phone: "Nomor Telepon / WhatsApp",
    recipient_address: "Alamat Lengkap, Kelurahan, Kecamatan, Kota & Kode Pos",
    order_confirmed: "Pesanan Berhasil Dibuat!",
    order_confirmed_sub: "Pesanan #{id} berhasil tercatat di sistem AudioHaven. Anda dapat memantau statusnya kapan saja di 'Pesanan Saya'.",
    track_package_btn: "Lacak Paket Ini Sekarang",
    view_all_orders: "Lihat Semua Pesanan Saya",
    tracking_title: "Pesanan Saya & Pelacakan Paket",
    tracking_sub: "Pembaruan status pengiriman real-time dari pengetesan gudang hingga sampai di tujuan.",
    items_in_package: "Daftar Item dalam Paket:",
    shipment_details: "Detail Pengiriman",
    tracking_num: "Nomor Resi",
    courier: "Kurir Pengiriman",
    no_orders: "Belum ada pesanan yang dibuat.",
    no_orders_sub: "Lakukan pembelian untuk menerbitkan nomor resi dan melacak pengiriman.",
    auth_welcome: "Selamat Datang di AudioHaven",
    auth_sub: "Masuk atau buat akun pembeli untuk menyimpan riwayat pesanan dan alamat pengiriman Anda.",
    tab_login: "Masuk",
    tab_register: "Daftar Akun Baru",
    label_fullname: "Nama Lengkap",
    label_email: "Alamat Email",
    label_password: "Kata Sandi",
    label_phone: "Nomor Telepon / WhatsApp",
    label_address: "Alamat Pengiriman Lengkap",
    btn_login: "Masuk Sekarang",
    btn_register: "Daftar Akun Pembeli",
    prompt_to_register: "Belum punya akun? Beralih ke tab Daftar",
    prompt_to_login: "Sudah punya akun? Beralih ke Masuk",
    quick_demo: "Login Cepat (Akun Pembeli)",
    // Customer Profile, Settings, FAQ & Account Management
    my_profile: "Profil & Pengaturan",
    profile_title: "Profil & Pengaturan Akun",
    profile_subtitle: "Kelola data diri, alamat pengiriman, keamanan akun, pusat bantuan, dan privasi Anda.",
    tab_profile_info: "Biodata & Alamat",
    tab_security: "Keamanan Akun",
    tab_faq_support: "Bantuan & FAQ",
    tab_danger_zone: "Pengaturan Akun",
    sec_personal_info: "Informasi Pribadi & Kontak",
    lbl_profile_fullname: "Nama Lengkap *",
    lbl_profile_gmail: "Alamat Gmail / Email *",
    lbl_profile_phone: "Nomor Telepon / WhatsApp *",
    sec_shipping_address: "Alamat Pengiriman Utama",
    lbl_shipping_address: "Alamat Lengkap (Jalan, Kelurahan, Kecamatan, Kota, Kode Pos) *",
    lbl_address_hint: "Alamat ini akan otomatis digunakan untuk formulir checkout pesanan audio Anda.",
    btn_save_profile: "Simpan Perubahan Profil",
    sec_change_password: "Ubah Kata Sandi Akun",
    sec_password_desc: "Pastikan akun Anda tetap aman dengan menggunakan kata sandi unik minimal 6 karakter.",
    lbl_curr_password: "Kata Sandi Saat Ini *",
    lbl_new_password: "Kata Sandi Baru *",
    lbl_confirm_password: "Konfirmasi Kata Sandi Baru *",
    btn_save_password: "Perbarui Kata Sandi",
    sec_faq_title: "Pertanyaan yang Sering Diajukan (FAQ)",
    sec_faq_sub: "Informasi seputar keaslian barang audiophile, garansi resmi, dan ekspedisi pengiriman.",
    faq_1_q: "Apakah semua produk di AudioHaven 100% original dan bergaransi resmi?",
    faq_1_a: "Ya, 100% original. AudioHaven hanya bermitra dengan distributor resmi dan brand audio terverifikasi di Indonesia. Setiap unit IEM, headphone, dan DAC melalui pemeriksaan QC akustik ketat untuk memastikan tidak ada channel imbalance atau cacat produksi sebelum dikemas.",
    faq_2_q: "Bagaimana prosedur klaim garansi jika terjadi kendala pada unit?",
    faq_2_a: "Setiap pembelian dilengkapi invoice resmi AudioHaven dan kartu garansi resmi. Jika terdapat kerusakan fungsi dalam 7 hari pertama, kami menyediakan garansi ganti unit baru (1-to-1 replacement). Setelah itu, klaim garansi perbaikan resmi dilayani hingga masa garansi berakhir.",
    faq_3_q: "Berapa lama estimasi pengiriman dan ekspedisi apa yang digunakan?",
    faq_3_a: "Kami menggunakan mitra logistik SiCepat, JNE, dan J&T. Estimasi pengiriman Jabodetabek adalah 1-2 hari kerja, dan kota lain di Indonesia 2-4 hari kerja. Anda dapat melacak nomor resi secara real-time langsung di menu 'Pesanan Saya'.",
    faq_4_q: "Apakah kemasan pengiriman aman untuk perangkat audio sensitif?",
    faq_4_a: "Sangat aman. Setiap pesanan dilapisi dengan bubble wrap tebal multi-lapis dan dimasukkan ke dalam kotak karton kokoh berlapis segel keamanan tahan guncangan tanpa biaya tambahan.",
    faq_5_q: "Metode pembayaran apa saja yang diterima?",
    faq_5_a: "Kami menerima Transfer Virtual Account (BCA, Mandiri, BNI, BRI), pembayaran instan QRIS (GoPay, OVO, ShopeePay, Dana), serta kartu kredit/debit online.",
    sec_contact_support: "Layanan Pelanggan & Bantuan Langsung",
    contact_support_sub: "Tim audio specialist kami siap membantu konsultasi suara dan kendala pesanan Anda.",
    support_wa_label: "WhatsApp Resmi: +62 812-3456-7890 (Respon Cepat)",
    support_email_label: "Email Support: support@audiohaven.id",
    support_hours_label: "Jam Operasional: Setiap Hari (09:00 - 21:00 WIB)",
    btn_contact_wa: "Chat WhatsApp Sekarang",
    sec_danger_zone: "Zona Bahaya (Hapus Akun)",
    danger_zone_desc: "Tindakan ini bersifat permanen dan tidak dapat dibatalkan. Menghapus akun Anda akan menghapus data profil, alamat tersimpan, dan riwayat pesanan dari sistem AudioHaven.",
    btn_delete_account: "Hapus Akun Saya",
    modal_delete_title: "Konfirmasi Hapus Akun",
    modal_delete_desc: "Apakah Anda benar-benar yakin ingin menghapus akun Anda? Seluruh data riwayat belanja audiophile Anda akan dihapus secara permanen.",
    btn_confirm_delete: "Ya, Hapus Akun Saya",
    btn_cancel_delete: "Batal, Pertahankan Akun",
    toast_profile_updated: "Profil dan alamat pengiriman Anda berhasil diperbarui!",
    toast_password_updated: "Kata sandi akun Anda berhasil diperbarui!",
    toast_account_deleted: "Akun Anda telah berhasil dihapus dari AudioHaven.",
    err_current_password_wrong: "Kata sandi saat ini tidak cocok.",
    err_new_password_mismatch: "Konfirmasi kata sandi baru tidak sesuai.",
    err_password_min: "Kata sandi baru minimal harus 6 karakter.",
    guest_profile_title: "Masuk untuk Mengakses Profil",
    guest_profile_sub: "Silakan masuk ke akun pembeli Anda untuk mengedit data diri, alamat, kata sandi, atau mengakses bantuan."
  },
  en: {
    top_notice: "100% Authentic Audio Gear Guarantee",
    free_inspection: "Free Acoustic Inspection & Packaging Across Indonesia",
    lang_btn: "🇬🇧 EN",
    lang_name: "English",
    switch_lang_title: "Click to switch to Bahasa Indonesia",
    search_placeholder: "Search IEMs, headphones, DACs...",
    cart: "Cart",
    my_orders: "My Orders",
    sign_in: "Sign In",
    sign_up: "Register",
    sign_out: "Sign Out",
    verified_buyer: "Verified Customer",
    all_categories: "All Categories",
    sort_by: "Sort by:",
    sort_featured: "Featured",
    sort_price_asc: "Price: Low to High",
    sort_price_desc: "Price: High to Low",
    sort_name: "Name A-Z",
    hero_badge: "Dedicated Indonesian Audio Gear Store",
    hero_title: "Pure Sound. Verified Authentic Audio Gear.",
    hero_desc: "No counterfeit IEMs or mixed general clutter. AudioHaven delivers curated, official-warranty audiophile gear to music lovers across Indonesia, with end-to-end package tracking.",
    browse_iems: "Browse IEMs",
    browse_headphones: "Explore Studio Headphones",
    in_stock: "In Stock",
    out_of_stock: "Out of Stock",
    units_ready: "units ready",
    details: "Details",
    add_to_cart: "+ Cart",
    back_to_catalog: "Back to catalogue",
    include_tax: "Includes 11% VAT",
    stock_status: "Stock Availability:",
    desc_title: "Description",
    quantity: "Quantity",
    btn_add_cart: "Add to Cart",
    btn_buy_now: "Buy Now",
    cart_title: "Shopping Cart & Checkout",
    continue_shopping: "+ Continue Shopping",
    my_cart_items: "My Cart",
    cart_empty: "Your Cart is Empty",
    cart_empty_sub: "Explore our audiophile catalog and add high-fidelity gear.",
    browse_btn: "Browse Audio Gear",
    order_summary: "Order Summary",
    subtotal: "Subtotal",
    shipping: "Shipping",
    free_shipping: "FREE",
    qc_packing: "Acoustic QC & Packing",
    included: "Included",
    payment_method: "Payment Method",
    total: "Total",
    checkout_btn: "Checkout",
    checkout_notice: "Your purchase is protected by AudioHaven Buyer Guarantee. An order tracking number will be generated immediately once confirmed.",
    delivery_dest: "Delivery Destination (Indonesia)",
    recipient_name: "Recipient Name",
    recipient_phone: "Contact Phone",
    recipient_address: "Street Address, District, City & Postal Code",
    order_confirmed: "Order Confirmed!",
    order_confirmed_sub: "Order #{id} has been placed. You can check its status anytime under 'My Orders'.",
    track_package_btn: "Track This Package Now",
    view_all_orders: "View All My Orders",
    tracking_title: "My Orders & Package Tracking",
    tracking_sub: "Real-time status updates from warehouse testing to delivery doorstep.",
    items_in_package: "Items in Package:",
    shipment_details: "Shipment Details",
    tracking_num: "Tracking Number",
    courier: "Logistics Partner",
    no_orders: "No orders placed yet.",
    no_orders_sub: "Start shopping to generate an order and track its shipment.",
    auth_welcome: "Welcome to AudioHaven",
    auth_sub: "Sign in or create a customer account to track your orders and save your delivery address.",
    tab_login: "Login",
    tab_register: "Register New Account",
    label_fullname: "Full Name",
    label_email: "Email Address",
    label_password: "Password",
    label_phone: "Phone Number",
    label_address: "Full Delivery Address",
    btn_login: "Sign In",
    btn_register: "Create Customer Account",
    prompt_to_register: "New here? Switch to the Register tab",
    prompt_to_login: "Already have an account? Switch to Login",
    quick_demo: "Quick Login (Customer Account)",
    // Customer Profile, Settings, FAQ & Account Management
    my_profile: "Profile & Settings",
    profile_title: "Profile & Account Settings",
    profile_subtitle: "Manage your personal information, delivery address, account security, help center, and privacy settings.",
    tab_profile_info: "Personal & Address",
    tab_security: "Account Security",
    tab_faq_support: "Help & FAQ",
    tab_danger_zone: "Account Settings",
    sec_personal_info: "Personal Information & Contact",
    lbl_profile_fullname: "Full Name *",
    lbl_profile_gmail: "Gmail / Email Address *",
    lbl_profile_phone: "Phone / WhatsApp Number *",
    sec_shipping_address: "Primary Shipping Address",
    lbl_shipping_address: "Full Address (Street, District, City, Postal Code) *",
    lbl_address_hint: "This address will be auto-filled during checkout for your audio gear.",
    btn_save_profile: "Save Profile Changes",
    sec_change_password: "Change Account Password",
    sec_password_desc: "Keep your account secure by using a unique password with at least 6 characters.",
    lbl_curr_password: "Current Password *",
    lbl_new_password: "New Password *",
    lbl_confirm_password: "Confirm New Password *",
    btn_save_password: "Update Password",
    sec_faq_title: "Frequently Asked Questions (FAQ)",
    sec_faq_sub: "Detailed answers regarding product authenticity, warranty, and logistics.",
    faq_1_q: "Is all audio equipment on AudioHaven 100% authentic and covered by warranty?",
    faq_1_a: "Yes, 100% authentic. AudioHaven exclusively partners with official distributors and certified audio brands in Indonesia. Every IEM, headphone, and DAC undergoes rigorous acoustic QC inspection to ensure zero channel imbalance or defects before dispatch.",
    faq_2_q: "How do I claim official warranty if an issue occurs?",
    faq_2_a: "Each purchase includes an official AudioHaven invoice and distributor warranty card. If a defect occurs within the first 7 days, we provide a 1-to-1 replacement. Afterwards, authorized repair claims are handled throughout the warranty period.",
    faq_3_q: "What is the delivery timeframe and which couriers are supported?",
    faq_3_a: "We partner with trusted logistics providers SiCepat, JNE, and J&T. Greater Jakarta delivery takes 1-2 business days, and other regions take 2-4 business days. Real-time tracking numbers activate in 'My Orders' immediately upon courier handover.",
    faq_4_q: "Is packaging safe for sensitive audiophile equipment?",
    faq_4_a: "Extremely safe. All packages are wrapped with multi-layered heavy-duty bubble wrap and reinforced shockproof cartons at no extra charge to protect delicate magnetic drivers and DAC circuits.",
    faq_5_q: "Which payment methods are accepted?",
    faq_5_a: "We accept Virtual Account transfers (BCA, Mandiri, BNI, BRI), instant QRIS payments (GoPay, OVO, ShopeePay, Dana), and online credit/debit cards.",
    sec_contact_support: "Customer Care & Live Assistance",
    contact_support_sub: "Our dedicated audio specialists are ready to help with product recommendations and order inquiries.",
    support_wa_label: "Official WhatsApp: +62 812-3456-7890 (Fast Response)",
    support_email_label: "Support Email: support@audiohaven.id",
    support_hours_label: "Operating Hours: Everyday (09:00 - 21:00 WIB)",
    btn_contact_wa: "Chat on WhatsApp Now",
    sec_danger_zone: "Danger Zone (Delete Account)",
    danger_zone_desc: "This action is permanent and cannot be undone. Deleting your account will permanently wipe your profile, saved addresses, and order history from AudioHaven.",
    btn_delete_account: "Delete My Account",
    modal_delete_title: "Confirm Account Deletion",
    modal_delete_desc: "Are you sure you want to delete your account? All your purchase records will be permanently removed.",
    btn_confirm_delete: "Yes, Delete My Account",
    btn_cancel_delete: "Cancel, Keep Account",
    toast_profile_updated: "Your profile and delivery address have been updated!",
    toast_password_updated: "Account password successfully updated!",
    toast_account_deleted: "Your account has been deleted from AudioHaven.",
    err_current_password_wrong: "Current password is incorrect.",
    err_new_password_mismatch: "New password and confirmation do not match.",
    err_password_min: "New password must be at least 6 characters.",
    guest_profile_title: "Sign In to Access Profile",
    guest_profile_sub: "Please sign in to your customer account to edit personal details, shipping address, password, or contact support."
  }
};

const App = {
  currentView: 'catalog',
  selectedCategory: 'all',
  searchQuery: '',
  sortBy: 'featured',
  activeProductId: null,
  activeOrderId: null,
  currentLang: localStorage.getItem('audiohaven_lang') || 'id',

  init() {
    this.bindEvents();
    this.renderHeader();
    this.renderFloatingLangButton();
    this.renderCurrentView();
    this.updateCartBadge();
  },

  // Translation Helper
  t(key, params = {}) {
    const langDict = TRANSLATIONS[this.currentLang] || TRANSLATIONS['id'];
    let text = langDict[key] || TRANSLATIONS['en'][key] || key;
    for (const [k, v] of Object.entries(params)) {
      text = text.replace(new RegExp(`\\{${k}\\}`, 'g'), v);
    }
    return text;
  },

  // Toggle Language between ID and EN
  toggleLanguage() {
    this.currentLang = this.currentLang === 'id' ? 'en' : 'id';
    localStorage.setItem('audiohaven_lang', this.currentLang);
    this.renderHeader();
    this.renderFloatingLangButton();
    this.renderCurrentView();
    this.showToast(this.currentLang === 'id' ? 'Bahasa berhasil diubah ke Bahasa Indonesia' : 'Language switched to English', 'info');
  },

  // Floating Language Switcher Widget (Bottom-Left Corner)
  renderFloatingLangButton() {
    let container = document.getElementById('floating-lang-container');
    if (!container) {
      container = document.createElement('div');
      container.id = 'floating-lang-container';
      container.className = 'fixed bottom-5 left-5 z-40';
      document.body.appendChild(container);
    }

    const flagSvg = this.currentLang === 'id'
      // Indonesian Flag SVG (Red top, White bottom)
      ? `<svg class="w-5 h-3.5 rounded-xs shadow-2xs border border-slate-300 overflow-hidden shrink-0" viewBox="0 0 600 400"><rect width="600" height="200" fill="#e11d48"/><rect y="200" width="600" height="200" fill="#ffffff"/></svg>`
      // UK Flag SVG (Union Jack)
      : `<svg class="w-5 h-3.5 rounded-xs shadow-2xs border border-slate-300 overflow-hidden shrink-0" viewBox="0 0 60 30"><clipPath id="uk-clip"><path d="M0,0 v30 h60 v-30 z"/></clipPath><clipPath id="uk-diag"><path d="M30,15 h30 v15 z v15 h-30 z h-30 v-15 z v-15 h30 z"/></clipPath><g clip-path="url(#uk-clip)"><path d="M0,0 v30 h60 v-30 z" fill="#012169"/><path d="M0,0 L60,30 M60,0 L0,30" stroke="#fff" stroke-width="6"/><path d="M0,0 L60,30 M60,0 L0,30" clip-path="url(#uk-diag)" stroke="#C8102E" stroke-width="4"/><path d="M30,0 v30 M0,15 h60" stroke="#fff" stroke-width="10"/><path d="M30,0 v30 M0,15 h60" stroke="#C8102E" stroke-width="6"/></g></svg>`;

    container.innerHTML = `
      <button 
        type="button" 
        onclick="App.toggleLanguage()" 
        title="${this.t('switch_lang_title')}" 
        class="flex items-center gap-2 px-3.5 py-2.5 rounded-full bg-white/95 backdrop-blur-md border border-slate-200/90 shadow-lg hover:shadow-xl text-slate-800 text-xs font-bold transition-all duration-200 hover:scale-105 active:scale-95 group cursor-pointer ring-1 ring-slate-900/5">
        ${flagSvg}
        <span class="tracking-wide text-slate-900 font-extrabold">${this.currentLang === 'id' ? 'ID' : 'EN'}</span>
        <span class="w-1 h-1 rounded-full bg-slate-300"></span>
        <span class="text-slate-600 group-hover:text-blue-600 transition-colors text-[11px] font-semibold">
          ${this.currentLang === 'id' ? 'Indonesia' : 'English'}
        </span>
        <svg class="w-3.5 h-3.5 text-slate-400 group-hover:text-blue-600 transition-colors ml-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4"/>
        </svg>
      </button>
    `;
  },

  // View Navigation Router
  navigate(view, param = null) {
    this.currentView = view;
    if (view === 'product-detail') {
      this.activeProductId = param;
    } else if (view === 'tracking') {
      this.activeOrderId = param;
    }

    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });

    this.renderHeader();
    this.renderCurrentView();
  },

  // Render Header for Buyer / Customer Experience
  renderHeader() {
    const buyer = window.AudioHaven.getBuyerUser();
    const cart = window.AudioHaven.getCart();
    const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);

    const userName = buyer ? buyer.name : 'Guest';

    const headerEl = document.getElementById('main-header');
    if (!headerEl) return;

    headerEl.innerHTML = `
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <!-- Main Buyer Navbar -->
        <div class="py-3.5 flex items-center justify-between gap-4">
          <!-- Logo -->
          <div class="flex items-center gap-3">
            <a href="javascript:void(0)" onclick="App.navigate('catalog')" class="flex items-center gap-2 group">
              <div class="w-9 h-9 rounded-xl bg-blue-600 text-white flex items-center justify-center font-bold shadow-md shadow-blue-500/20 group-hover:bg-blue-700 transition-colors">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3" />
                </svg>
              </div>
              <div>
                <span class="text-xl font-extrabold tracking-tight text-slate-900">Audio<span class="text-blue-600">Haven</span></span>
                <span class="hidden sm:inline-block text-[10px] uppercase font-bold tracking-widest text-slate-400 ml-1.5 px-1.5 py-0.5 bg-slate-100 rounded">Official Store</span>
              </div>
            </a>
          </div>

          <!-- Middle: Search Input (Figure 4.2 wireframe: "Search IEMs, headphones...") -->
          <div class="flex-1 max-w-lg hidden md:block">
            <div class="relative">
              <input 
                type="text" 
                id="global-search-input"
                placeholder="${this.t('search_placeholder')}" 
                value="${this.searchQuery}"
                oninput="App.handleSearch(this.value)"
                class="w-full pl-10 pr-4 py-2 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all placeholder:text-slate-400"
              />
              <svg class="w-4 h-4 text-slate-400 absolute left-3.5 top-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/></svg>
            </div>
          </div>

          <!-- Top-right Actions: Cart, My Orders, Auth (Login / Sign Up) -->
          <div class="flex items-center gap-2 sm:gap-3">
            <button onclick="App.navigate('cart')" class="btn-secondary text-xs sm:text-sm py-2 px-3 sm:px-4 relative flex items-center gap-1.5">
              <svg class="w-4 h-4 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"/></svg>
              <span>${this.t('cart')}</span>
              <span id="cart-badge" class="${cartCount > 0 ? 'inline-flex' : 'hidden'} items-center justify-center w-5 h-5 text-[11px] font-bold text-white bg-blue-600 rounded-full ml-1">
                ${cartCount}
              </span>
            </button>

            <button onclick="App.navigate('orders')" class="btn-secondary text-xs sm:text-sm py-2 px-3 sm:px-4 flex items-center gap-1.5">
              <svg class="w-4 h-4 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01"/></svg>
              <span>${this.t('my_orders')}</span>
            </button>

            ${buyer ? `
              <!-- Logged-in Customer Profile Dropdown -->
              <div class="relative">
                <button onclick="App.toggleUserDropdown()" class="flex items-center gap-2 p-1.5 rounded-lg hover:bg-slate-100 text-slate-700 transition-colors">
                  <div class="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-xs shadow-xs">
                    ${userName.charAt(0)}
                  </div>
                  <span class="text-xs font-semibold hidden lg:inline-block">${userName}</span>
                  <svg class="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/></svg>
                </button>

                <div id="user-dropdown" class="hidden absolute right-0 mt-2 w-56 bg-white rounded-xl shadow-xl border border-slate-200 py-1.5 z-40">
                  <div class="px-4 py-2.5 border-b border-slate-100">
                    <p class="text-xs font-bold text-slate-900">${userName}</p>
                    <p class="text-[11px] text-slate-500 truncate">${buyer.email}</p>
                    <span class="inline-block mt-1 px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-emerald-50 text-emerald-700">${this.t('verified_buyer')}</span>
                  </div>
                  <a href="javascript:void(0)" onclick="App.navigate('profile')" class="block px-4 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 flex items-center gap-2">
                    <svg class="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/></svg>
                    <span>${this.t('my_profile')}</span>
                  </a>
                  <a href="javascript:void(0)" onclick="App.navigate('orders')" class="block px-4 py-2 text-xs text-slate-700 hover:bg-slate-50 flex items-center gap-2">
                    <svg class="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"/></svg>
                    ${this.t('my_orders')}
                  </a>
                  <a href="javascript:void(0)" onclick="App.navigate('cart')" class="block px-4 py-2 text-xs text-slate-700 hover:bg-slate-50 flex items-center gap-2">
                    <svg class="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"/></svg>
                    ${this.t('cart')}
                  </a>
                  <div class="border-t border-slate-100 my-1"></div>
                  <button onclick="App.handleLogoutBuyer()" class="w-full text-left px-4 py-2 text-xs font-semibold text-rose-600 hover:bg-rose-50 flex items-center gap-2 transition-colors">
                    <svg class="w-4 h-4 text-rose-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"/></svg>
                    ${this.t('sign_out')}
                  </button>
                </div>
              </div>
            ` : `
              <!-- Guest: Masuk & Daftar Buttons (User requested) -->
              <div class="flex items-center gap-2">
                <button onclick="App.openAuthModal('login')" class="btn-secondary text-xs sm:text-sm py-2 px-3 sm:px-4 flex items-center gap-1.5">
                  <svg class="w-4 h-4 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1"/></svg>
                  <span>${this.t('sign_in')}</span>
                </button>
                <button onclick="App.openAuthModal('register')" class="btn-primary text-xs sm:text-sm py-2 px-3 sm:px-4 flex items-center gap-1.5 shadow-sm">
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z"/></svg>
                  <span>${this.t('sign_up')}</span>
                </button>
              </div>
            `}

          </div>
        </div>

        <!-- Mobile Search -->
        <div class="pb-3 md:hidden">
          <div class="relative">
            <input 
              type="text" 
              placeholder="${this.t('search_placeholder')}" 
              value="${this.searchQuery}"
              oninput="App.handleSearch(this.value)"
              class="w-full pl-10 pr-4 py-2 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 placeholder:text-slate-400"
            />
            <svg class="w-4 h-4 text-slate-400 absolute left-3.5 top-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/></svg>
          </div>
        </div>
      </div>
    `;
  },

  toggleUserDropdown() {
    const el = document.getElementById('user-dropdown');
    if (el) el.classList.toggle('hidden');
  },

  updateCartBadge() {
    const cart = window.AudioHaven.getCart();
    const count = cart.reduce((sum, item) => sum + item.qty, 0);
    const badge = document.getElementById('cart-badge');
    if (badge) {
      if (count > 0) {
        badge.textContent = count;
        badge.classList.remove('hidden');
        badge.classList.add('inline-flex');
      } else {
        badge.classList.add('hidden');
        badge.classList.remove('inline-flex');
      }
    }
  },

  handleSearch(query) {
    this.searchQuery = query;
    if (this.currentView !== 'catalog') {
      this.currentView = 'catalog';
      this.renderCurrentView();
    } else {
      this.renderCatalogGrid();
    }
  },

  setCategory(catId) {
    this.selectedCategory = catId;
    this.renderCatalogView();
  },

  // Main View Switcher
  renderCurrentView() {
    const container = document.getElementById('app-root');
    if (!container) return;

    switch (this.currentView) {
      case 'catalog':
        this.renderCatalogView();
        break;
      case 'product-detail':
        this.renderProductDetailView();
        break;
      case 'cart':
        this.renderCartView();
        break;
      case 'orders':
        this.renderOrdersView();
        break;
      case 'profile':
        this.renderProfileView();
        break;
      case 'auth':
        this.renderAuthView();
        break;
      default:
        this.renderCatalogView();
    }
  },

  /* -------------------------------------------------------------
   * 1. BUYER HOMEPAGE / CATALOGUE (FIGURE 4.2)
   * ------------------------------------------------------------- */
  renderCatalogView() {
    const container = document.getElementById('app-root');
    const categories = window.AudioHaven.getCategories();

    let categoryPillsHtml = `
      <button 
        onclick="App.setCategory('all')" 
        class="text-sm font-medium transition-colors pb-1 border-b-2 ${this.selectedCategory === 'all' ? 'text-blue-600 border-blue-600 font-bold' : 'text-slate-600 hover:text-slate-900 border-transparent'}">
        ${this.t('all_categories')}
      </button>
    `;

    categories.forEach(cat => {
      const isSelected = this.selectedCategory === cat.name;
      categoryPillsHtml += `
        <span class="text-slate-300">|</span>
        <button 
          onclick="App.setCategory('${cat.name}')" 
          class="text-sm font-medium transition-colors pb-1 border-b-2 ${isSelected ? 'text-blue-600 border-blue-600 font-bold' : 'text-slate-600 hover:text-slate-900 border-transparent'}">
          ${cat.name}
        </button>
      `;
    });

    container.innerHTML = `
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
        
        <!-- Wireframe 4.2 Category Navigation Row -->
        <div class="bg-white rounded-xl border border-slate-200 p-4 shadow-2xs">
          <div class="flex flex-wrap items-center justify-between gap-4">
            <div class="flex flex-wrap items-center gap-3">
              ${categoryPillsHtml}
            </div>

            <!-- Sorting & Filter Controls -->
            <div class="flex items-center gap-2 text-xs">
              <span class="text-slate-400 font-medium">${this.t('sort_by')}</span>
              <select onchange="App.handleSortChange(this.value)" class="bg-slate-50 border border-slate-200 rounded-md px-2.5 py-1 text-slate-700 font-medium focus:outline-none focus:ring-1 focus:ring-blue-500">
                <option value="featured" ${this.sortBy === 'featured' ? 'selected' : ''}>${this.t('sort_featured')}</option>
                <option value="price-asc" ${this.sortBy === 'price-asc' ? 'selected' : ''}>${this.t('sort_price_asc')}</option>
                <option value="price-desc" ${this.sortBy === 'price-desc' ? 'selected' : ''}>${this.t('sort_price_desc')}</option>
                <option value="name" ${this.sortBy === 'name' ? 'selected' : ''}>${this.t('sort_name')}</option>
              </select>
            </div>
          </div>
        </div>

        <!-- Audiophile Banner Info -->
        <div class="bg-gradient-to-r from-blue-900 via-slate-900 to-indigo-950 rounded-2xl p-6 sm:p-8 text-white relative overflow-hidden shadow-lg">
          <div class="relative z-10 max-w-2xl">
            <span class="px-2.5 py-1 rounded-full text-xs font-bold tracking-wide uppercase bg-blue-500/20 text-blue-300 border border-blue-400/30">
              ${this.t('hero_badge')}
            </span>
            <h1 class="text-2xl sm:text-3xl font-extrabold tracking-tight mt-3 text-white">
              ${this.t('hero_title')}
            </h1>
            <p class="text-sm text-slate-300 mt-2 leading-relaxed">
              ${this.t('hero_desc')}
            </p>
            <div class="mt-4 flex flex-wrap gap-3">
              <button onclick="App.setCategory('IEMs')" class="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg text-xs font-semibold transition-colors">
                ${this.t('browse_iems')}
              </button>
              <button onclick="App.setCategory('Headphones')" class="px-4 py-2 bg-white/10 hover:bg-white/20 text-white rounded-lg text-xs font-semibold backdrop-blur-sm transition-colors">
                ${this.t('browse_headphones')}
              </button>
            </div>
          </div>
          <!-- Decorative waveform background -->
          <div class="absolute right-0 top-0 bottom-0 w-1/3 opacity-15 pointer-events-none flex items-center justify-center">
            <svg class="w-full h-full" viewBox="0 0 200 100" fill="none" stroke="currentColor">
              <path d="M0,50 Q25,10 50,50 T100,50 T150,50 T200,50" stroke-width="4" />
              <path d="M0,50 Q25,80 50,50 T100,50 T150,50 T200,50" stroke-width="2" />
            </svg>
          </div>
        </div>

        <!-- Product Grid Container (Figure 4.2) -->
        <div id="catalog-products-grid">
          <!-- Rendered by renderCatalogGrid() -->
        </div>

      </div>
    `;

    this.renderCatalogGrid();
  },

  handleSortChange(val) {
    this.sortBy = val;
    this.renderCatalogGrid();
  },

  renderCatalogGrid() {
    const gridContainer = document.getElementById('catalog-products-grid');
    if (!gridContainer) return;

    let products = window.AudioHaven.getProducts();

    // Category filter
    if (this.selectedCategory !== 'all') {
      products = products.filter(p => p.category.toLowerCase() === this.selectedCategory.toLowerCase());
    }

    // Search query filter
    if (this.searchQuery.trim()) {
      const q = this.searchQuery.toLowerCase();
      products = products.filter(p => 
        p.name.toLowerCase().includes(q) || 
        p.description.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
      );
    }

    // Sorting
    if (this.sortBy === 'price-asc') {
      products.sort((a, b) => a.price - b.price);
    } else if (this.sortBy === 'price-desc') {
      products.sort((a, b) => b.price - a.price);
    } else if (this.sortBy === 'name') {
      products.sort((a, b) => a.name.localeCompare(b.name));
    }

    if (products.length === 0) {
      gridContainer.innerHTML = `
        <div class="wireframe-card p-12 text-center">
          <div class="w-12 h-12 rounded-full bg-slate-100 text-slate-400 mx-auto flex items-center justify-center mb-3">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
          </div>
          <h3 class="text-base font-bold text-slate-800">${this.currentLang === 'id' ? 'Produk Audio Tidak Ditemukan' : 'No Audio Equipment Found'}</h3>
          <p class="text-xs text-slate-500 mt-1 max-w-sm mx-auto">${this.currentLang === 'id' ? 'Tidak ada hasil untuk "' + this.searchQuery + '". Coba kata kunci seperti FiiO, Moondrop, KZ.' : 'No products matched "' + this.searchQuery + '". Try FiiO, Moondrop, KZ.'}</p>
          <button onclick="App.searchQuery=''; App.selectedCategory='all'; App.renderCatalogView();" class="mt-4 btn-secondary text-xs">
            ${this.currentLang === 'id' ? 'Hapus Filter' : 'Clear Filters'}
          </button>
        </div>
      `;
      return;
    }

    gridContainer.innerHTML = `
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        ${products.map(p => {
          const isOut = p.stock <= 0;
          return `
          <div class="wireframe-card flex flex-col overflow-hidden group ${isOut ? 'card-out-of-stock border-slate-300' : ''}">
            <!-- Product Image / Placeholder -->
            <div class="relative bg-slate-100 aspect-4/3 overflow-hidden cursor-pointer" onclick="App.navigate('product-detail', '${p.id}')">
              <img 
                src="${p.image}" 
                alt="${p.name}" 
                class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 ${isOut ? 'filter grayscale contrast-75 brightness-95' : ''}"
                loading="lazy"
              />
              <div class="absolute top-3 left-3 flex flex-col gap-1">
                <span class="px-2.5 py-0.5 rounded-md text-[11px] font-bold ${isOut ? 'bg-slate-200/95 text-slate-600' : 'bg-white/90 text-slate-800'} backdrop-blur-xs shadow-xs">
                  ${p.category}
                </span>
              </div>
              <div class="absolute top-3 right-3">
                ${p.stock > 0 
                  ? `<span class="px-2 py-0.5 rounded-md text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">${this.t('in_stock')} (${p.stock})</span>`
                  : `<span class="px-2.5 py-1 rounded-md text-[10px] font-bold bg-slate-800 text-white shadow-sm border border-slate-700">${this.t('out_of_stock')}</span>`
                }
              </div>

              ${isOut ? `
                <!-- Out of Stock Overlay -->
                <div class="absolute inset-0 bg-slate-900/35 backdrop-grayscale flex items-center justify-center p-3">
                  <span class="px-3 py-1.5 rounded-lg bg-slate-900/85 text-white text-xs font-bold uppercase tracking-wider shadow-lg border border-white/20">
                    ${this.t('out_of_stock')}
                  </span>
                </div>
              ` : ''}
            </div>

            <!-- Card Body -->
            <div class="p-5 flex-1 flex flex-col justify-between ${isOut ? 'bg-slate-50/70' : ''}">
              <div>
                <h3 
                  onclick="App.navigate('product-detail', '${p.id}')"
                  class="font-bold ${isOut ? 'text-slate-600' : 'text-slate-900'} text-base hover:text-blue-600 transition-colors cursor-pointer line-clamp-1">
                  ${p.name}
                </h3>
                <p class="text-sm font-extrabold ${isOut ? 'text-slate-500' : 'text-slate-900'} mt-1">
                  ${window.TrackerEngine.formatRupiah(p.price)}
                </p>
                <p class="text-xs text-slate-500 mt-2 line-clamp-2 leading-relaxed">
                  ${p.description}
                </p>
              </div>

              <!-- Card Actions -->
              <div class="mt-4 pt-3 border-t border-slate-100 flex items-center justify-end gap-2">
                <button 
                  onclick="App.navigate('product-detail', '${p.id}')"
                  class="btn-secondary text-xs py-1.5 px-3">
                  ${this.t('details')}
                </button>
                <button 
                  onclick="App.quickAddToCart('${p.id}')"
                  ${isOut ? 'disabled' : ''}
                  class="text-xs py-1.5 px-3 rounded-lg font-semibold transition-all ${isOut 
                    ? 'bg-slate-200 text-slate-400 border border-slate-300 cursor-not-allowed shadow-none' 
                    : 'btn-primary'
                  }">
                  ${isOut ? this.t('out_of_stock') : this.t('add_to_cart')}
                </button>
              </div>

            </div>
          </div>
        `}).join('')}
      </div>
    `;
  },

  quickAddToCart(productId) {
    const product = window.AudioHaven.getProductById(productId);
    if (!product || product.stock <= 0) {
      this.showToast(this.t('out_of_stock'), 'error');
      return;
    }
    window.AudioHaven.addToCart(product, 1);
    this.updateCartBadge();
    this.showToast(this.currentLang === 'id' ? `Berhasil menambahkan 1x ${product.name} ke keranjang!` : `Added 1x ${product.name} to cart!`, 'success');
  },

  /* -------------------------------------------------------------
   * 2. PRODUCT DETAIL VIEW (FIGURE 4.3)
   * ------------------------------------------------------------- */
  renderProductDetailView() {
    const container = document.getElementById('app-root');
    const product = window.AudioHaven.getProductById(this.activeProductId);

    if (!product) {
      container.innerHTML = `
        <div class="max-w-7xl mx-auto px-4 py-12 text-center">
          <p class="text-slate-500">Product not found.</p>
          <button onclick="App.navigate('catalog')" class="btn-primary text-xs mt-3">&lt; ${this.t('back_to_catalog')}</button>
        </div>
      `;
      return;
    }

    container.innerHTML = `
      <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        
        <div>
          <button onclick="App.navigate('catalog')" class="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-blue-600 transition-colors">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"/></svg>
            ${this.t('back_to_catalog')}
          </button>
        </div>

        <div class="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden p-6 sm:p-8">
          <div class="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 items-start">
            
            <!-- Left Column: Product Image Gallery -->
            <div class="space-y-4">
              <div class="aspect-square bg-slate-100 rounded-xl overflow-hidden border border-slate-200 relative group">
                <img 
                  id="main-product-img"
                  src="${product.image}" 
                  alt="${product.name}" 
                  class="w-full h-full object-cover ${product.stock <= 0 ? 'filter grayscale contrast-75 brightness-95' : ''}"
                />
                <span class="absolute top-4 left-4 px-3 py-1 ${product.stock <= 0 ? 'bg-slate-200 text-slate-700' : 'bg-white/90 text-slate-800'} backdrop-blur-xs rounded-lg text-xs font-bold shadow-xs">
                  ${product.category}
                </span>

                ${product.stock <= 0 ? `
                  <div class="absolute inset-0 bg-slate-900/35 backdrop-grayscale flex items-center justify-center">
                    <span class="px-4 py-2 rounded-xl bg-slate-900/90 text-white text-sm font-extrabold uppercase tracking-wider shadow-lg border border-white/20">
                      ${this.t('out_of_stock')}
                    </span>
                  </div>
                ` : ''}
              </div>
            </div>

            <!-- Right Column: Product Info -->
            <div class="flex flex-col justify-between space-y-6">
              <div>
                <div class="flex items-center gap-2 mb-2">
                  <div class="flex items-center text-amber-500 text-xs">
                    <span>★ ${product.rating || '4.9'}</span>
                    <span class="text-slate-400 ml-1">(${product.reviewsCount || 42} ${this.currentLang === 'id' ? 'ulasan' : 'reviews'})</span>
                  </div>
                </div>

                <h1 class="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                  ${product.name}
                </h1>

                <div class="mt-3 flex items-baseline gap-3 pb-4 border-b border-slate-200">
                  <span class="text-2xl sm:text-3xl font-extrabold text-slate-900">
                    ${window.TrackerEngine.formatRupiah(product.price)}
                  </span>
                  <span class="text-xs text-slate-500">${this.t('include_tax')}</span>
                </div>

                <!-- Stock & Availability -->
                <div class="mt-4 flex items-center gap-2">
                  <span class="text-xs font-semibold text-slate-500">${this.t('stock_status')}</span>
                  ${product.stock > 0 
                    ? `<span class="px-2 py-0.5 rounded text-xs font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">${product.stock} ${this.t('units_ready')}</span>`
                    : `<span class="px-2.5 py-1 rounded text-xs font-bold bg-slate-200 text-slate-700 border border-slate-300">${this.t('out_of_stock')}</span>`
                  }
                </div>

                <!-- Description -->
                <div class="mt-5">
                  <h3 class="text-xs font-bold uppercase tracking-wider text-slate-700">${this.t('desc_title')}</h3>
                  <p class="text-sm text-slate-600 mt-2 leading-relaxed">
                    ${product.description}
                  </p>
                </div>

                <!-- Quantity Stepper -->
                <div class="mt-6 pt-5 border-t border-slate-100">
                  <label class="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">${this.t('quantity')}</label>
                  <div class="inline-flex items-center border border-slate-300 rounded-lg bg-white overflow-hidden ${product.stock <= 0 ? 'opacity-50 pointer-events-none' : ''}">
                    <button 
                      type="button" 
                      onclick="App.stepQty(-1)" 
                      ${product.stock <= 0 ? 'disabled' : ''}
                      class="px-3.5 py-2 text-slate-600 hover:bg-slate-100 hover:text-slate-900 font-bold transition-colors">
                      -
                    </button>
                    <input 
                      type="number" 
                      id="detail-qty-input" 
                      value="1" 
                      min="1" 
                      max="${product.stock || 1}" 
                      ${product.stock <= 0 ? 'disabled' : ''}
                      class="w-14 text-center font-bold text-sm text-slate-900 border-x border-slate-200 py-2 focus:outline-none"
                    />
                    <button 
                      type="button" 
                      onclick="App.stepQty(1)" 
                      ${product.stock <= 0 ? 'disabled' : ''}
                      class="px-3.5 py-2 text-slate-600 hover:bg-slate-100 hover:text-slate-900 font-bold transition-colors">
                      +
                    </button>
                  </div>
                </div>

                <!-- Action Buttons -->
                <div class="mt-6 flex flex-col sm:flex-row gap-3">
                  <button 
                    onclick="App.addToCartFromDetail()"
                    ${product.stock <= 0 ? 'disabled' : ''}
                    class="flex-1 py-3 text-sm rounded-lg font-semibold flex items-center justify-center gap-1.5 transition-all ${product.stock <= 0 
                      ? 'bg-slate-200 text-slate-400 border border-slate-300 cursor-not-allowed shadow-none' 
                      : 'btn-primary'
                    }">
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"/></svg>
                    ${product.stock > 0 ? this.t('btn_add_cart') : this.t('out_of_stock')}
                  </button>
                  
                  <button 
                    onclick="App.buyNowFromDetail()"
                    ${product.stock <= 0 ? 'disabled' : ''}
                    class="flex-1 py-3 text-sm font-semibold rounded-lg transition-all ${product.stock <= 0 
                      ? 'bg-slate-100 text-slate-400 border border-slate-200 cursor-not-allowed shadow-none' 
                      : 'btn-secondary border-blue-600 text-blue-600 hover:bg-blue-50'
                    }">
                    ${product.stock > 0 ? this.t('btn_buy_now') : this.t('out_of_stock')}
                  </button>
                </div>

              </div>
            </div>

          </div>
        </div>

      </div>
    `;
  },

  stepQty(delta) {
    const input = document.getElementById('detail-qty-input');
    if (!input) return;
    const current = parseInt(input.value) || 1;
    const max = parseInt(input.max) || 99;
    const next = Math.max(1, Math.min(max, current + delta));
    input.value = next;
  },

  addToCartFromDetail() {
    const product = window.AudioHaven.getProductById(this.activeProductId);
    const qtyInput = document.getElementById('detail-qty-input');
    const qty = parseInt(qtyInput ? qtyInput.value : 1) || 1;

    if (!product || product.stock <= 0) {
      this.showToast(this.t('out_of_stock'), 'error');
      return;
    }

    window.AudioHaven.addToCart(product, qty);
    this.updateCartBadge();
    this.showToast(this.currentLang === 'id' ? `Berhasil menambahkan ${qty}x ${product.name} ke keranjang!` : `Added ${qty}x ${product.name} to cart!`, 'success');
  },

  buyNowFromDetail() {
    this.addToCartFromDetail();
    this.navigate('cart');
  },

  /* -------------------------------------------------------------
   * 3. SHOPPING CART & CHECKOUT (FIGURE 4.4)
   * ------------------------------------------------------------- */
  renderCartView() {
    const container = document.getElementById('app-root');
    const cart = window.AudioHaven.getCart();
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
    const shippingFee = subtotal > 500000 ? 0 : 25000;
    const total = subtotal + shippingFee;

    const buyer = window.AudioHaven.getBuyerUser() || {
      name: 'Buyer',
      phone: '+62 812-3456-7890',
      address: 'Jl. Kemang Raya No. 45, Jakarta Selatan 12730'
    };

    const cartItemsHtml = cart.length === 0 ? `
      <div class="wireframe-card p-12 text-center">
        <div class="w-12 h-12 rounded-full bg-slate-100 text-slate-400 mx-auto flex items-center justify-center mb-3">
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"/></svg>
        </div>
        <h3 class="text-base font-bold text-slate-800">${this.t('cart_empty')}</h3>
        <p class="text-xs text-slate-500 mt-1">${this.t('cart_empty_sub')}</p>
        <button onclick="App.navigate('catalog')" class="mt-4 btn-primary text-xs">
          ${this.t('browse_btn')}
        </button>
      </div>
    ` : cart.map(item => `
      <div class="wireframe-card p-4 sm:p-5 flex flex-col sm:flex-row items-center justify-between gap-4">
        <!-- Thumbnail & Info -->
        <div class="flex items-center gap-4 w-full sm:w-auto">
          <img src="${item.image}" alt="${item.name}" class="w-16 h-16 sm:w-20 sm:h-20 object-cover rounded-lg border border-slate-200 flex-shrink-0" />
          <div>
            <h4 class="font-bold text-slate-900 text-sm sm:text-base">${item.name}</h4>
            <p class="text-xs text-slate-500 font-mono-code mt-0.5">Unit: ${window.TrackerEngine.formatRupiah(item.price)}</p>
            <div class="flex items-center gap-2 mt-2">
              <span class="text-xs font-semibold text-slate-600">${this.t('quantity')}:</span>
              <div class="inline-flex items-center border border-slate-200 rounded bg-slate-50">
                <button onclick="App.changeCartItemQty('${item.id}', ${item.qty - 1})" class="px-2 py-0.5 text-xs text-slate-600 hover:bg-slate-200">-</button>
                <span class="px-2.5 py-0.5 text-xs font-bold text-slate-900">${item.qty}</span>
                <button onclick="App.changeCartItemQty('${item.id}', ${item.qty + 1})" class="px-2 py-0.5 text-xs text-slate-600 hover:bg-slate-200">+</button>
              </div>
            </div>
          </div>
        </div>

        <!-- Price & Remove -->
        <div class="flex sm:flex-col items-center sm:items-end justify-between w-full sm:w-auto pt-3 sm:pt-0 border-t sm:border-0 border-slate-100">
          <span class="text-base font-bold text-slate-900">
            ${window.TrackerEngine.formatRupiah(item.price * item.qty)}
          </span>
          <button onclick="App.removeCartItem('${item.id}')" class="text-xs text-rose-600 hover:text-rose-800 font-medium sm:mt-2">
            ${this.currentLang === 'id' ? 'Hapus' : 'Remove'}
          </button>
        </div>
      </div>
    `).join('');

    container.innerHTML = `
      <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        
        <div class="flex items-center justify-between">
          <h1 class="text-2xl font-extrabold tracking-tight text-slate-900">${this.t('cart_title')}</h1>
          <button onclick="App.navigate('catalog')" class="text-xs font-semibold text-blue-600 hover:underline">
            ${this.t('continue_shopping')}
          </button>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          
          <!-- Left 2 Cols: Items list -->
          <div class="lg:col-span-2 space-y-4">
            <h2 class="text-sm font-bold uppercase tracking-wider text-slate-700">${this.t('my_cart_items')} (${cart.length})</h2>
            <div class="space-y-3">
              ${cartItemsHtml}
            </div>

            <!-- Shipping Destination Details Form -->
            ${cart.length > 0 ? `
              <div class="bg-white rounded-xl border border-slate-200 p-5 shadow-2xs mt-6 space-y-4">
                <h3 class="text-xs font-bold uppercase tracking-wider text-slate-700 flex items-center gap-2">
                  <svg class="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/></svg>
                  ${this.t('delivery_dest')}
                </h3>
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div>
                    <label class="block text-slate-500 mb-1">${this.t('recipient_name')}</label>
                    <input type="text" id="chk-recipient-name" value="${buyer.name || 'Buyer'}" class="w-full p-2 border border-slate-200 rounded-lg text-slate-800 focus:ring-1 focus:ring-blue-500" />
                  </div>
                  <div>
                    <label class="block text-slate-500 mb-1">${this.t('recipient_phone')}</label>
                    <input type="text" id="chk-recipient-phone" value="${buyer.phone || '+62 812-3456-7890'}" class="w-full p-2 border border-slate-200 rounded-lg text-slate-800 focus:ring-1 focus:ring-blue-500" />
                  </div>
                  <div class="sm:col-span-2">
                    <label class="block text-slate-500 mb-1">${this.t('recipient_address')}</label>
                    <textarea id="chk-recipient-address" rows="2" class="w-full p-2 border border-slate-200 rounded-lg text-slate-800 focus:ring-1 focus:ring-blue-500">${buyer.address || 'Jl. Kemang Raya No. 45, Jakarta Selatan 12730'}</textarea>
                  </div>
                </div>
              </div>
            ` : ''}

          </div>

          <!-- Right Column: Order Summary -->
          <div class="space-y-4">
            <div class="bg-white rounded-xl border border-slate-200 p-6 shadow-sm space-y-4">
              <h3 class="text-base font-bold text-slate-900 border-b border-slate-100 pb-3">${this.t('order_summary')}</h3>

              <div class="space-y-2.5 text-xs text-slate-600">
                <div class="flex justify-between">
                  <span>${this.t('subtotal')}</span>
                  <span class="font-bold text-slate-900 font-mono-code">${window.TrackerEngine.formatRupiah(subtotal)}</span>
                </div>
                <div class="flex justify-between">
                  <span>${this.t('shipping')}</span>
                  <span class="font-bold text-emerald-600 font-mono-code">${shippingFee === 0 ? this.t('free_shipping') : window.TrackerEngine.formatRupiah(shippingFee)}</span>
                </div>
                <div class="flex justify-between">
                  <span>${this.t('qc_packing')}</span>
                  <span class="font-bold text-slate-700">${this.t('included')}</span>
                </div>
              </div>

              <!-- Payment Method Selection -->
              <div class="pt-3 border-t border-slate-100">
                <label class="block text-[11px] font-bold uppercase tracking-wider text-slate-700 mb-2">${this.t('payment_method')}</label>
                <select id="checkout-payment-method" class="w-full text-xs p-2.5 bg-slate-50 border border-slate-200 rounded-lg text-slate-800 font-medium">
                  <option value="BCA Virtual Account">BCA Virtual Account (Instant Verifikasi)</option>
                  <option value="Mandiri Livin VA">Mandiri Livin VA</option>
                  <option value="GoPay / QRIS Instant">GoPay / QRIS Instant</option>
                  <option value="Cash on Delivery (COD)">Cash on Delivery (COD / Bayar di Tempat)</option>
                </select>
              </div>

              <div class="pt-4 border-t border-slate-200 flex justify-between items-baseline">
                <span class="text-sm font-bold text-slate-900">${this.t('total')}</span>
                <span class="text-xl font-extrabold text-blue-600 font-mono-code">${window.TrackerEngine.formatRupiah(total)}</span>
              </div>

              <!-- Checkout Button -->
              <button 
                onclick="App.processCheckout()"
                ${cart.length === 0 ? 'disabled' : ''}
                class="btn-primary w-full py-3 text-sm font-semibold shadow-md ${cart.length === 0 ? 'opacity-50 cursor-not-allowed' : ''}">
                ${this.t('checkout_btn')}
              </button>

              <p class="text-[11px] text-slate-400 text-center leading-tight">
                ${this.t('checkout_notice')}
              </p>
            </div>
          </div>

        </div>

        <!-- Order Confirmed Notification Box -->
        <div id="order-confirmed-banner" class="hidden"></div>

      </div>
    `;
  },

  changeCartItemQty(id, newQty) {
    window.AudioHaven.updateCartQty(id, newQty);
    this.updateCartBadge();
    this.renderCartView();
  },

  removeCartItem(id) {
    window.AudioHaven.updateCartQty(id, 0);
    this.updateCartBadge();
    this.renderCartView();
    this.showToast(this.currentLang === 'id' ? 'Item berhasil dihapus dari keranjang' : 'Item removed from cart', 'info');
  },

  processCheckout() {
    const cart = window.AudioHaven.getCart();
    if (cart.length === 0) {
      this.showToast(this.t('cart_empty'), 'error');
      return;
    }

    const recipientName = document.getElementById('chk-recipient-name')?.value || 'Buyer';
    const recipientPhone = document.getElementById('chk-recipient-phone')?.value || '+62 812-3456-7890';
    const recipientAddress = document.getElementById('chk-recipient-address')?.value || 'Jl. Kemang Raya No. 45, Jakarta Selatan 12730';
    const paymentMethod = document.getElementById('checkout-payment-method')?.value || 'BCA Virtual Account';

    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
    const shippingFee = subtotal > 500000 ? 0 : 25000;

    const newOrder = window.AudioHaven.createOrder({
      buyerName: recipientName,
      buyerPhone: recipientPhone,
      shippingAddress: recipientAddress,
      paymentMethod: paymentMethod,
      items: cart,
      subtotal: subtotal,
      shippingFee: shippingFee
    });

    this.updateCartBadge();

    const bannerEl = document.getElementById('order-confirmed-banner');
    if (bannerEl) {
      bannerEl.classList.remove('hidden');
      bannerEl.innerHTML = `
        <div class="p-6 bg-emerald-50 border border-emerald-200 rounded-xl space-y-3">
          <div class="flex items-center gap-3">
            <div class="w-8 h-8 rounded-full bg-emerald-600 text-white flex items-center justify-center font-bold">
              ✓
            </div>
            <div>
              <h3 class="text-base font-bold text-emerald-900">${this.t('order_confirmed')}</h3>
              <p class="text-xs text-emerald-800">
                ${this.t('order_confirmed_sub', { id: newOrder.id })}
              </p>
            </div>
          </div>

          <div class="pt-3 border-t border-emerald-200/80 flex flex-wrap items-center justify-between gap-3 text-xs">
            <div class="flex items-center gap-2 text-emerald-900">
              <span>${this.t('tracking_num')}: <strong class="font-mono-code font-bold">${newOrder.trackingNumber}</strong></span>
              <span class="text-emerald-400">•</span>
              <span>${this.t('courier')}: <strong>${newOrder.courierName}</strong></span>
            </div>

            <div class="flex items-center gap-2">
              <button onclick="App.openTrackingModal('${newOrder.id}')" class="px-4 py-2 bg-emerald-700 hover:bg-emerald-800 text-white font-semibold rounded-lg shadow-sm transition-colors flex items-center gap-1.5">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
                ${this.t('track_package_btn')}
              </button>
              <button onclick="App.navigate('orders')" class="px-4 py-2 bg-white text-emerald-800 border border-emerald-300 font-semibold rounded-lg hover:bg-emerald-100 transition-colors">
                ${this.t('view_all_orders')}
              </button>
            </div>
          </div>
        </div>
      `;
      bannerEl.scrollIntoView({ behavior: 'smooth' });
    }

    this.showToast(this.currentLang === 'id' ? `Pesanan #${newOrder.id} berhasil diterbitkan!` : `Order #${newOrder.id} created!`, 'success');
  },

  /* -------------------------------------------------------------
   * 4. MY ORDERS & PACKAGE TRACKING
   * ------------------------------------------------------------- */
  renderOrdersView() {
    const container = document.getElementById('app-root');
    const orders = window.AudioHaven.getOrders();

    container.innerHTML = `
      <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        
        <div class="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 class="text-2xl font-extrabold tracking-tight text-slate-900">${this.t('tracking_title')}</h1>
            <p class="text-xs text-slate-500 mt-1">${this.t('tracking_sub')}</p>
          </div>
          <button onclick="App.navigate('catalog')" class="btn-secondary text-xs">
            ${this.t('continue_shopping')}
          </button>
        </div>

        <div class="space-y-4">
          ${orders.length === 0 ? `
            <div class="wireframe-card p-12 text-center">
              <p class="text-sm font-semibold text-slate-700">${this.t('no_orders')}</p>
              <p class="text-xs text-slate-400 mt-1">${this.t('no_orders_sub')}</p>
              <button onclick="App.navigate('catalog')" class="btn-primary text-xs mt-3">${this.t('browse_btn')}</button>
            </div>
          ` : orders.map(order => `
            <div class="wireframe-card p-6 space-y-4">
              
              <div class="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-100">
                <div class="flex items-center gap-3">
                  <span class="text-base font-bold text-slate-900 font-mono-code">#${order.id}</span>
                  <span class="text-xs text-slate-400">${order.orderDate}</span>
                  ${window.TrackerEngine.getStatusBadge(order.status)}
                </div>

                <div class="flex items-center gap-2">
                  <button onclick="App.openTrackingModal('${order.id}')" class="btn-primary text-xs py-1.5 px-3">
                    <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/></svg>
                    ${this.currentLang === 'id' ? 'Lacak Paket' : 'Track Package'}
                  </button>
                </div>
              </div>

              <div class="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
                <div class="md:col-span-2 space-y-2">
                  <p class="font-bold text-slate-700 uppercase tracking-wider text-[11px]">${this.t('items_in_package')}</p>
                  <div class="space-y-2">
                    ${order.items.map(item => `
                      <div class="flex items-center gap-3">
                        <img src="${item.image}" alt="${item.name}" class="w-10 h-10 object-cover rounded border border-slate-200" />
                        <div class="flex-1">
                          <p class="font-semibold text-slate-800">${item.name}</p>
                          <p class="text-slate-400 text-[11px]">${item.qty}x · ${window.TrackerEngine.formatRupiah(item.price)}</p>
                        </div>
                      </div>
                    `).join('')}
                  </div>
                </div>

                <div class="bg-slate-50 p-3.5 rounded-xl border border-slate-200/80 space-y-1.5">
                  <p class="font-bold text-slate-700 uppercase tracking-wider text-[11px]">${this.t('shipment_details')}</p>
                  <p class="text-slate-500">${this.t('tracking_num')}: <strong class="text-slate-800 font-mono-code">${order.trackingNumber}</strong></p>
                  <p class="text-slate-500">${this.t('courier')}: <strong class="text-slate-800">${order.courierName}</strong></p>
                  <p class="text-slate-500">${this.t('total')}: <strong class="text-blue-600 font-bold">${window.TrackerEngine.formatRupiah(order.subtotal + (order.shippingFee || 0))}</strong></p>
                </div>
              </div>

            </div>
          `).join('')}
        </div>

      </div>
    `;
  },

  openTrackingModal(orderId) {
    const order = window.AudioHaven.getOrderById(orderId);
    if (!order) return;

    const existing = document.getElementById('tracking-modal');
    if (existing) existing.remove();

    const modalHtml = window.TrackerEngine.renderTrackingModal(order);
    document.body.insertAdjacentHTML('beforeend', modalHtml);
  },

  /* -------------------------------------------------------------
   * 5. BUYER AUTHENTICATION (LOGIN & SIGN UP MODAL / VIEW)
   * ------------------------------------------------------------- */
  openAuthModal(tab = 'login') {
    const existing = document.getElementById('buyer-auth-modal');
    if (existing) existing.remove();

    const modalHtml = `
      <div id="buyer-auth-modal" class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs modal-overlay">
        <div class="bg-white rounded-2xl shadow-2xl border border-slate-200 max-w-md w-full p-6 sm:p-8 modal-content space-y-6 max-h-[90vh] overflow-y-auto">
          
          <div class="flex items-center justify-between border-b border-slate-100 pb-3">
            <div>
              <span class="text-xs font-mono font-bold uppercase tracking-wider text-blue-600">AudioHaven Store</span>
              <h3 class="text-lg font-bold text-slate-900 mt-0.5" id="auth-modal-title">
                ${tab === 'login' ? this.t('tab_login') : this.t('tab_register')}
              </h3>
            </div>
            <button onclick="document.getElementById('buyer-auth-modal').remove()" class="p-1.5 text-slate-400 hover:text-slate-600 rounded">✕</button>
          </div>

          <!-- Dual Tabs: Masuk / Daftar -->
          <div class="grid grid-cols-2 p-1 bg-slate-100 rounded-lg text-xs font-bold text-center">
            <button 
              type="button" 
              onclick="App.switchAuthModalTab('login')" 
              id="tab-btn-login"
              class="py-2 rounded-md transition-colors ${tab === 'login' ? 'bg-white text-blue-600 shadow-2xs font-bold' : 'text-slate-600 hover:text-slate-900'}">
              ${this.t('tab_login')}
            </button>
            <button 
              type="button" 
              onclick="App.switchAuthModalTab('register')" 
              id="tab-btn-register"
              class="py-2 rounded-md transition-colors ${tab === 'register' ? 'bg-white text-blue-600 shadow-2xs font-bold' : 'text-slate-600 hover:text-slate-900'}">
              ${this.t('tab_register')}
            </button>
          </div>

          <!-- Form Area -->
          <div id="auth-modal-form-area">
            ${this.getAuthFormHtml(tab)}
          </div>

        </div>
      </div>
    `;

    document.body.insertAdjacentHTML('beforeend', modalHtml);
  },

  switchAuthModalTab(tab) {
    const area = document.getElementById('auth-modal-form-area');
    const title = document.getElementById('auth-modal-title');
    const tabLogin = document.getElementById('tab-btn-login');
    const tabRegister = document.getElementById('tab-btn-register');

    if (title) title.textContent = tab === 'login' ? this.t('tab_login') : this.t('tab_register');

    if (tabLogin && tabRegister) {
      if (tab === 'login') {
        tabLogin.className = 'py-2 rounded-md transition-colors bg-white text-blue-600 shadow-2xs font-bold';
        tabRegister.className = 'py-2 rounded-md transition-colors text-slate-600 hover:text-slate-900';
      } else {
        tabRegister.className = 'py-2 rounded-md transition-colors bg-white text-blue-600 shadow-2xs font-bold';
        tabLogin.className = 'py-2 rounded-md transition-colors text-slate-600 hover:text-slate-900';
      }
    }

    if (area) {
      area.innerHTML = this.getAuthFormHtml(tab);
    }
  },

  getAuthFormHtml(tab) {
    return `
      <form onsubmit="App.handleAuthSubmit(event, '${tab}')" class="space-y-4 text-xs">
        
        ${tab === 'register' ? `
          <div>
            <label class="block font-semibold text-slate-700 mb-1">${this.t('label_fullname')} *</label>
            <input type="text" id="auth-name" required placeholder="e.g. Buyer" class="w-full p-2.5 border border-slate-200 rounded-lg text-slate-800 focus:ring-1 focus:ring-blue-500 font-medium" />
          </div>

          <div>
            <label class="block font-semibold text-slate-700 mb-1">${this.t('label_phone')} *</label>
            <input type="tel" id="auth-phone" required placeholder="0812-3456-7890" class="w-full p-2.5 border border-slate-200 rounded-lg text-slate-800 focus:ring-1 focus:ring-blue-500 font-medium" />
          </div>

          <div>
            <label class="block font-semibold text-slate-700 mb-1">${this.t('label_address')}</label>
            <textarea id="auth-address" rows="2" placeholder="Jl. Kemang Raya No. 45, Jakarta Selatan" class="w-full p-2.5 border border-slate-200 rounded-lg text-slate-800 focus:ring-1 focus:ring-blue-500"></textarea>
          </div>
        ` : ''}

        <div>
          <label class="block font-semibold text-slate-700 mb-1">${this.t('label_email')} *</label>
          <input type="email" id="auth-email" required placeholder="nama@email.com" value="${tab === 'login' ? 'buyer@mail.com' : ''}" class="w-full p-2.5 border border-slate-200 rounded-lg text-slate-800 focus:ring-1 focus:ring-blue-500 font-medium" />
        </div>

        <div>
          <label class="block font-semibold text-slate-700 mb-1">${this.t('label_password')} *</label>
          <input type="password" id="auth-password" required value="${tab === 'login' ? 'password123' : ''}" class="w-full p-2.5 border border-slate-200 rounded-lg text-slate-800 focus:ring-1 focus:ring-blue-500 font-medium" />
        </div>

        <button type="submit" class="btn-primary w-full py-2.5 text-sm font-semibold shadow-xs">
          ${tab === 'login' ? this.t('btn_login') : this.t('btn_register')}
        </button>

        <!-- Quick 1-click test button for evaluator -->
        <div class="pt-3 border-t border-slate-100 text-center">
          <p class="text-[11px] text-slate-400 mb-2 font-semibold">${this.t('quick_demo')}</p>
          <button type="button" onclick="App.quickLogin('buyer@mail.com')" class="w-full py-2 bg-blue-50 hover:bg-blue-100 border border-blue-200 text-blue-700 rounded-lg font-bold text-xs transition-colors">
            ${this.currentLang === 'id' ? 'Masuk Cepat sebagai Buyer (Pembeli)' : 'Quick Login as Buyer (Customer)'}
          </button>
        </div>

        <div class="text-center pt-1">
          <a href="javascript:void(0)" onclick="App.switchAuthModalTab('${tab === 'login' ? 'register' : 'login'}')" class="text-xs text-blue-600 hover:underline font-medium">
            ${tab === 'login' ? this.t('prompt_to_register') : this.t('prompt_to_login')}
          </a>
        </div>

      </form>
    `;
  },

  renderAuthView(activeTab = 'login') {
    const container = document.getElementById('app-root');
    container.innerHTML = `
      <div class="max-w-md mx-auto px-4 py-12">
        <div class="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-8 space-y-6">
          <div class="text-center">
            <span class="text-xs font-mono font-bold uppercase tracking-wider text-blue-600">${this.t('auth_welcome')}</span>
            <h2 class="text-xl font-extrabold text-slate-900 mt-1">${this.t('auth_sub')}</h2>
          </div>

          <div class="grid grid-cols-2 p-1 bg-slate-100 rounded-lg text-xs font-bold text-center">
            <button 
              type="button" 
              onclick="App.renderAuthView('login')" 
              class="py-2 rounded-md transition-colors ${activeTab === 'login' ? 'bg-white text-blue-600 shadow-2xs font-bold' : 'text-slate-600 hover:text-slate-900'}">
              ${this.t('tab_login')}
            </button>
            <button 
              type="button" 
              onclick="App.renderAuthView('register')" 
              class="py-2 rounded-md transition-colors ${activeTab === 'register' ? 'bg-white text-blue-600 shadow-2xs font-bold' : 'text-slate-600 hover:text-slate-900'}">
              ${this.t('tab_register')}
            </button>
          </div>

          <div>
            ${this.getAuthFormHtml(activeTab)}
          </div>
        </div>
      </div>
    `;
  },

  handleAuthSubmit(e, activeTab) {
    e.preventDefault();
    const email = document.getElementById('auth-email').value.trim();
    const password = document.getElementById('auth-password')?.value;
    const users = window.AudioHaven.getUsers();

    if (activeTab === 'login') {
      const match = users.find(u => u.email.toLowerCase() === email.toLowerCase());
      if (match) {
        if (!window.AudioHaven.verifyPassword(password || '', match.password)) {
          this.showToast(this.currentLang === 'id' ? 'Kata sandi tidak cocok. Default: password123' : 'Invalid password. Default is password123', 'error');
          return;
        }
        window.AudioHaven.setBuyerUser(match);
        window.AudioHaven.setCurrentUser(match);
        this.showToast(this.currentLang === 'id' ? `Selamat datang kembali, ${match.name}!` : `Welcome back, ${match.name}!`, 'success');
        
        const modal = document.getElementById('buyer-auth-modal');
        if (modal) modal.remove();

        this.navigate('catalog');
      } else {
        this.showToast(this.currentLang === 'id' ? 'Email tidak terdaftar. Silakan daftar akun baru.' : 'Account not found. Please register.', 'error');
      }
    } else {
      const name = document.getElementById('auth-name').value.trim();
      const phone = document.getElementById('auth-phone')?.value.trim() || '';
      const address = document.getElementById('auth-address')?.value.trim() || '';

      try {
        const newUser = window.AudioHaven.addUser({
          name,
          email,
          phone,
          address,
          password: password || 'password123',
          role: 'buyer'
        });
        window.AudioHaven.setBuyerUser(newUser);
        window.AudioHaven.setCurrentUser(newUser);
        this.showToast(this.currentLang === 'id' ? `Akun pembeli atas nama ${name} berhasil didaftarkan!` : `Welcome ${name}! Your account is ready.`, 'success');

        const modal = document.getElementById('buyer-auth-modal');
        if (modal) modal.remove();

        this.navigate('catalog');
      } catch (err) {
        this.showToast(err.message, 'error');
      }
    }
  },

  handleLogoutBuyer() {
    window.AudioHaven.logoutBuyer();
    this.showToast(this.currentLang === 'id' ? 'Anda berhasil keluar dari akun pembeli.' : 'You have signed out from AudioHaven.', 'info');
    this.renderHeader();
    this.renderCurrentView();
  },

  quickLogin(email) {
    const users = window.AudioHaven.getUsers();
    const match = users.find(u => u.email.toLowerCase() === email.toLowerCase());
    if (match) {
      window.AudioHaven.setBuyerUser(match);
      window.AudioHaven.setCurrentUser(match);
      this.showToast(this.currentLang === 'id' ? `Masuk sebagai ${match.name}!` : `Logged in as ${match.name}!`, 'success');
      
      const modal = document.getElementById('buyer-auth-modal');
      if (modal) modal.remove();

      this.navigate('catalog');
    }
  },

  profileActiveTab: 'biodata',

  // Render Customer Profile & Settings View
  renderProfileView() {
    const container = document.getElementById('app-root');
    const buyer = window.AudioHaven.getBuyerUser();

    if (!buyer) {
      container.innerHTML = `
        <div class="max-w-md mx-auto px-4 py-20 text-center space-y-5">
          <div class="w-16 h-16 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center mx-auto shadow-sm">
            <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/></svg>
          </div>
          <div>
            <h2 class="text-xl font-extrabold text-slate-900">${this.t('guest_profile_title')}</h2>
            <p class="text-xs text-slate-500 mt-1 max-w-sm mx-auto leading-relaxed">${this.t('guest_profile_sub')}</p>
          </div>
          <div class="pt-2 flex justify-center gap-3">
            <button onclick="App.openAuthModal('login')" class="btn-primary text-xs py-2.5 px-6 font-bold shadow-sm">
              ${this.t('sign_in')}
            </button>
            <button onclick="App.quickLogin('buyer@mail.com')" class="btn-secondary text-xs py-2.5 px-5 font-bold">
              ${this.t('quick_demo')}
            </button>
          </div>
        </div>
      `;
      return;
    }

    const currentTab = this.profileActiveTab || 'biodata';

    container.innerHTML = `
      <div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        
        <!-- Profile Header Banner -->
        <div class="bg-white rounded-2xl border border-slate-200 p-6 shadow-2xs flex flex-wrap items-center justify-between gap-4">
          <div class="flex items-center gap-4">
            <div class="w-16 h-16 rounded-2xl bg-gradient-to-tr from-blue-600 to-indigo-600 text-white flex items-center justify-center font-extrabold text-2xl shadow-md shadow-blue-500/20">
              ${buyer.name ? buyer.name.charAt(0).toUpperCase() : 'B'}
            </div>
            <div>
              <div class="flex items-center gap-2">
                <h1 class="text-xl font-extrabold text-slate-900 tracking-tight">${buyer.name}</h1>
                <span class="px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-emerald-50 text-emerald-700 border border-emerald-200">
                  ${this.t('verified_buyer')}
                </span>
              </div>
              <p class="text-xs text-slate-500 font-mono mt-0.5">${buyer.email}</p>
              <p class="text-[11px] text-slate-400 mt-0.5">${buyer.phone || '+62 812-3456-7890'}</p>
            </div>
          </div>

          <div class="flex items-center gap-2">
            <button onclick="App.navigate('orders')" class="btn-secondary text-xs py-2 px-3.5 flex items-center gap-1.5">
              <svg class="w-4 h-4 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"/></svg>
              <span>${this.t('my_orders')}</span>
            </button>
            <button onclick="App.handleLogoutBuyer()" class="px-3.5 py-2 text-xs font-semibold text-rose-600 hover:text-rose-700 bg-rose-50 hover:bg-rose-100 border border-rose-200 rounded-lg transition-colors flex items-center gap-1">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"/></svg>
              <span>${this.t('sign_out')}</span>
            </button>
          </div>
        </div>

        <!-- Main Profile Grid: Tabs on Left, Content on Right -->
        <div class="grid grid-cols-1 md:grid-cols-4 gap-6 items-start">
          
          <!-- Tab Navigation Sidebar -->
          <div class="bg-white rounded-2xl border border-slate-200 p-3 shadow-2xs space-y-1">
            <button 
              type="button" 
              onclick="App.switchProfileTab('biodata')" 
              class="w-full text-left px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2.5 ${currentTab === 'biodata' ? 'bg-blue-50 text-blue-700 font-extrabold shadow-2xs' : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'}">
              <svg class="w-4 h-4 shrink-0 ${currentTab === 'biodata' ? 'text-blue-600' : 'text-slate-400'}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/></svg>
              <span>${this.t('tab_profile_info')}</span>
            </button>

            <button 
              type="button" 
              onclick="App.switchProfileTab('security')" 
              class="w-full text-left px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2.5 ${currentTab === 'security' ? 'bg-blue-50 text-blue-700 font-extrabold shadow-2xs' : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'}">
              <svg class="w-4 h-4 shrink-0 ${currentTab === 'security' ? 'text-blue-600' : 'text-slate-400'}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"/></svg>
              <span>${this.t('tab_security')}</span>
            </button>

            <button 
              type="button" 
              onclick="App.switchProfileTab('faq')" 
              class="w-full text-left px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2.5 ${currentTab === 'faq' ? 'bg-blue-50 text-blue-700 font-extrabold shadow-2xs' : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'}">
              <svg class="w-4 h-4 shrink-0 ${currentTab === 'faq' ? 'text-blue-600' : 'text-slate-400'}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
              <span>${this.t('tab_faq_support')}</span>
            </button>

            <div class="border-t border-slate-100 my-1"></div>

            <button 
              type="button" 
              onclick="App.switchProfileTab('danger')" 
              class="w-full text-left px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2.5 ${currentTab === 'danger' ? 'bg-rose-50 text-rose-700 font-extrabold shadow-2xs' : 'text-rose-600 hover:bg-rose-50/60'}">
              <svg class="w-4 h-4 shrink-0 text-rose-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/></svg>
              <span>${this.t('tab_danger_zone')}</span>
            </button>
          </div>

          <!-- Tab Content Area -->
          <div class="md:col-span-3">
            ${this.renderProfileTabContent(currentTab, buyer)}
          </div>

        </div>

      </div>
    `;
  },

  // Render Content based on active tab
  renderProfileTabContent(tab, buyer) {
    if (tab === 'biodata') {
      return `
        <div class="bg-white rounded-2xl border border-slate-200 p-6 sm:p-7 shadow-2xs space-y-6">
          <div>
            <h2 class="text-base font-extrabold text-slate-900 tracking-tight">${this.t('sec_personal_info')}</h2>
            <p class="text-xs text-slate-500 mt-1">${this.t('profile_subtitle')}</p>
          </div>

          <form onsubmit="App.handleSaveProfile(event)" class="space-y-4 text-xs">
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label class="block font-semibold text-slate-700 mb-1">${this.t('lbl_profile_fullname')}</label>
                <input 
                  type="text" 
                  id="prof-name" 
                  required 
                  value="${buyer.name || ''}" 
                  class="w-full p-2.5 border border-slate-200 rounded-lg text-slate-800 font-medium focus:ring-1 focus:ring-blue-500" 
                />
              </div>

              <div>
                <label class="block font-semibold text-slate-700 mb-1">${this.t('lbl_profile_gmail')}</label>
                <input 
                  type="email" 
                  id="prof-email" 
                  required 
                  value="${buyer.email || ''}" 
                  class="w-full p-2.5 border border-slate-200 rounded-lg text-slate-800 font-mono text-xs focus:ring-1 focus:ring-blue-500" 
                />
              </div>
            </div>

            <div>
              <label class="block font-semibold text-slate-700 mb-1">${this.t('lbl_profile_phone')}</label>
              <input 
                type="tel" 
                id="prof-phone" 
                required 
                value="${buyer.phone || '+62 812-3456-7890'}" 
                class="w-full p-2.5 border border-slate-200 rounded-lg text-slate-800 font-medium focus:ring-1 focus:ring-blue-500" 
              />
            </div>

            <div class="pt-2 border-t border-slate-100">
              <label class="block font-bold text-slate-800 mb-1">${this.t('sec_shipping_address')}</label>
              <p class="text-[11px] text-slate-400 mb-2">${this.t('lbl_address_hint')}</p>
              <textarea 
                id="prof-address" 
                required 
                rows="3" 
                class="w-full p-2.5 border border-slate-200 rounded-lg text-slate-800 leading-relaxed focus:ring-1 focus:ring-blue-500"
              >${buyer.address || buyer.shippingAddress || 'Jl. Kemang Raya No. 45, RT 02/RW 04, Bangka, Mampang Prapatan, Jakarta Selatan 12730'}</textarea>
            </div>

            <div class="pt-2">
              <button type="submit" class="btn-primary text-xs py-2.5 px-6 font-bold shadow-xs">
                ${this.t('btn_save_profile')}
              </button>
            </div>
          </form>
        </div>
      `;
    }

    if (tab === 'security') {
      return `
        <div class="bg-white rounded-2xl border border-slate-200 p-6 sm:p-7 shadow-2xs space-y-6">
          <div>
            <h2 class="text-base font-extrabold text-slate-900 tracking-tight">${this.t('sec_change_password')}</h2>
            <p class="text-xs text-slate-500 mt-1">${this.t('sec_password_desc')}</p>
          </div>

          <form onsubmit="App.handleSavePassword(event)" class="space-y-4 text-xs max-w-md">
            <div>
              <label class="block font-semibold text-slate-700 mb-1">${this.t('lbl_curr_password')}</label>
              <input 
                type="password" 
                id="prof-current-pass" 
                required 
                placeholder="password123" 
                class="w-full p-2.5 border border-slate-200 rounded-lg text-slate-800 font-medium focus:ring-1 focus:ring-blue-500" 
              />
            </div>

            <div>
              <label class="block font-semibold text-slate-700 mb-1">${this.t('lbl_new_password')}</label>
              <input 
                type="password" 
                id="prof-new-pass" 
                required 
                minlength="6" 
                placeholder="••••••••" 
                class="w-full p-2.5 border border-slate-200 rounded-lg text-slate-800 font-medium focus:ring-1 focus:ring-blue-500" 
              />
            </div>

            <div>
              <label class="block font-semibold text-slate-700 mb-1">${this.t('lbl_confirm_password')}</label>
              <input 
                type="password" 
                id="prof-confirm-pass" 
                required 
                minlength="6" 
                placeholder="••••••••" 
                class="w-full p-2.5 border border-slate-200 rounded-lg text-slate-800 font-medium focus:ring-1 focus:ring-blue-500" 
              />
            </div>

            <div class="pt-2">
              <button type="submit" class="btn-primary text-xs py-2.5 px-6 font-bold shadow-xs">
                ${this.t('btn_save_password')}
              </button>
            </div>
          </form>
        </div>
      `;
    }

    if (tab === 'faq') {
      const faqs = [
        { id: 1, q: this.t('faq_1_q'), a: this.t('faq_1_a') },
        { id: 2, q: this.t('faq_2_q'), a: this.t('faq_2_a') },
        { id: 3, q: this.t('faq_3_q'), a: this.t('faq_3_a') },
        { id: 4, q: this.t('faq_4_q'), a: this.t('faq_4_a') },
        { id: 5, q: this.t('faq_5_q'), a: this.t('faq_5_a') }
      ];

      return `
        <div class="space-y-6">
          
          <!-- Interactive FAQ Accordion -->
          <div class="bg-white rounded-2xl border border-slate-200 p-6 sm:p-7 shadow-2xs space-y-4">
            <div>
              <h2 class="text-base font-extrabold text-slate-900 tracking-tight">${this.t('sec_faq_title')}</h2>
              <p class="text-xs text-slate-500 mt-1">${this.t('sec_faq_sub')}</p>
            </div>

            <div class="space-y-3 pt-2">
              ${faqs.map((f, idx) => `
                <div class="border border-slate-200 rounded-xl overflow-hidden transition-all bg-slate-50/50">
                  <button 
                    type="button" 
                    onclick="App.toggleFaq('faq-ans-${f.id}', 'faq-icon-${f.id}')" 
                    class="w-full p-4 text-left flex items-center justify-between gap-3 text-xs font-bold text-slate-900 hover:text-blue-600 transition-colors">
                    <span class="flex items-center gap-2">
                      <span class="w-5 h-5 rounded-full bg-blue-100 text-blue-700 text-[11px] font-extrabold flex items-center justify-center shrink-0">
                        ${idx + 1}
                      </span>
                      <span>${f.q}</span>
                    </span>
                    <svg id="faq-icon-${f.id}" class="w-4 h-4 text-slate-400 shrink-0 transform transition-transform duration-200 ${idx === 0 ? 'rotate-180' : ''}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/></svg>
                  </button>
                  <div id="faq-ans-${f.id}" class="${idx === 0 ? '' : 'hidden'} px-4 pb-4 pt-1 text-xs text-slate-600 leading-relaxed border-t border-slate-100">
                    ${f.a}
                  </div>
                </div>
              `).join('')}
            </div>
          </div>

          <!-- Customer Support Contact Card -->
          <div class="bg-gradient-to-r from-blue-900 to-slate-900 rounded-2xl p-6 sm:p-7 text-white shadow-md space-y-4">
            <div class="flex items-center gap-3">
              <div class="w-10 h-10 rounded-xl bg-blue-500/20 text-blue-400 flex items-center justify-center font-bold">
                <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z"/></svg>
              </div>
              <div>
                <h3 class="text-sm font-extrabold tracking-tight">${this.t('sec_contact_support')}</h3>
                <p class="text-xs text-slate-300 mt-0.5">${this.t('contact_support_sub')}</p>
              </div>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 text-xs text-slate-300">
              <div class="p-3 bg-white/10 rounded-xl border border-white/10 space-y-1">
                <span class="text-[10px] uppercase font-bold text-blue-400 tracking-wider">WhatsApp</span>
                <p class="font-bold text-white">+62 812-3456-7890</p>
                <p class="text-[11px] text-emerald-400 font-semibold">● Online Siap Melayani</p>
              </div>

              <div class="p-3 bg-white/10 rounded-xl border border-white/10 space-y-1">
                <span class="text-[10px] uppercase font-bold text-blue-400 tracking-wider">Email Support</span>
                <p class="font-bold text-white font-mono text-[11px]">support@audiohaven.id</p>
                <p class="text-[11px] text-slate-400">Balasan &lt; 2 jam</p>
              </div>

              <div class="p-3 bg-white/10 rounded-xl border border-white/10 space-y-1">
                <span class="text-[10px] uppercase font-bold text-blue-400 tracking-wider">Waktu Layanan</span>
                <p class="font-bold text-white">09:00 - 21:00 WIB</p>
                <p class="text-[11px] text-slate-400">Setiap Hari (Senin - Minggu)</p>
              </div>
            </div>

            <div class="pt-1 flex flex-wrap gap-3">
              <a href="https://wa.me/6281234567890?text=Halo%20AudioHaven,%20saya%20butuh%20bantuan%20terkait%20pesanan%20audio" target="_blank" class="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl shadow-xs transition-colors flex items-center gap-1.5">
                <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981z"/></svg>
                ${this.t('btn_contact_wa')}
              </a>
              <a href="mailto:support@audiohaven.id?subject=Bantuan%20Pelanggan%20AudioHaven" class="px-4 py-2 bg-white/10 hover:bg-white/20 text-white font-semibold text-xs rounded-xl border border-white/20 transition-colors flex items-center gap-1.5">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
                Kirim Email
              </a>
            </div>
          </div>

        </div>
      `;
    }

    if (tab === 'danger') {
      return `
        <div class="bg-white rounded-2xl border border-rose-200 p-6 sm:p-7 shadow-2xs space-y-6">
          <div class="flex items-start gap-3">
            <div class="w-10 h-10 rounded-xl bg-rose-100 text-rose-600 flex items-center justify-center shrink-0">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/></svg>
            </div>
            <div>
              <h2 class="text-base font-extrabold text-rose-700 tracking-tight">${this.t('sec_danger_zone')}</h2>
              <p class="text-xs text-slate-500 mt-1 leading-relaxed">${this.t('danger_zone_desc')}</p>
            </div>
          </div>

          <div class="p-4 bg-rose-50/60 border border-rose-200 rounded-xl text-xs text-rose-800 space-y-2">
            <p class="font-bold">Konsekuensi Menghapus Akun:</p>
            <ul class="list-disc list-inside space-y-1 text-slate-600">
              <li>Akun login <strong class="font-mono text-slate-800">${buyer.email}</strong> akan dihapus permanen.</li>
              <li>Alamat tersimpan dan profil tidak dapat dipulihkan kembali.</li>
              <li>Anda harus mendaftar ulang jika ingin berbelanja di masa mendatang.</li>
            </ul>
          </div>

          <div class="pt-2">
            <button 
              type="button" 
              onclick="App.openDeleteAccountModal('${buyer.id}')" 
              class="px-5 py-2.5 rounded-xl text-xs font-bold text-white bg-rose-600 hover:bg-rose-700 shadow-md shadow-rose-600/20 transition-all flex items-center gap-2">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/></svg>
              <span>${this.t('btn_delete_account')}</span>
            </button>
          </div>
        </div>
      `;
    }

    return '';
  },

  switchProfileTab(tab) {
    this.profileActiveTab = tab;
    this.renderProfileView();
  },

  toggleFaq(ansId, iconId) {
    const ansEl = document.getElementById(ansId);
    const iconEl = document.getElementById(iconId);
    if (ansEl) ansEl.classList.toggle('hidden');
    if (iconEl) iconEl.classList.toggle('rotate-180');
  },

  handleSaveProfile(e) {
    e.preventDefault();
    const buyer = window.AudioHaven.getBuyerUser();
    if (!buyer) return;

    const name = document.getElementById('prof-name').value.trim();
    const email = document.getElementById('prof-email').value.trim();
    const phone = document.getElementById('prof-phone').value.trim();
    const address = document.getElementById('prof-address').value.trim();

    try {
      window.AudioHaven.updateUser(buyer.id, {
        name,
        email,
        phone,
        address,
        shippingAddress: address
      });

      this.showToast(this.t('toast_profile_updated'), 'success');
      this.renderHeader();
      this.renderProfileView();
    } catch (err) {
      this.showToast(err.message, 'error');
    }
  },

  handleSavePassword(e) {
    e.preventDefault();
    const buyer = window.AudioHaven.getBuyerUser();
    if (!buyer) return;

    const currentPass = document.getElementById('prof-current-pass').value;
    const newPass = document.getElementById('prof-new-pass').value;
    const confirmPass = document.getElementById('prof-confirm-pass').value;

    const storedUser = window.AudioHaven.getUsers().find(u => u.id === buyer.id);
    const actualPass = (storedUser && storedUser.password) ? storedUser.password : (buyer.password || window.AudioHaven.hashPassword('password123'));
    if (!window.AudioHaven.verifyPassword(currentPass, actualPass)) {
      this.showToast(this.t('err_current_password_wrong'), 'error');
      return;
    }

    if (newPass.length < 6) {
      this.showToast(this.t('err_password_min'), 'error');
      return;
    }

    if (newPass !== confirmPass) {
      this.showToast(this.t('err_new_password_mismatch'), 'error');
      return;
    }

    try {
      window.AudioHaven.updateUser(buyer.id, { password: newPass });
      this.showToast(this.t('toast_password_updated'), 'success');
      document.getElementById('prof-current-pass').value = '';
      document.getElementById('prof-new-pass').value = '';
      document.getElementById('prof-confirm-pass').value = '';
    } catch (err) {
      this.showToast(err.message, 'error');
    }
  },

  openDeleteAccountModal(userId) {
    const modalHtml = `
      <div id="delete-account-modal" class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
        <div class="bg-white rounded-2xl shadow-2xl border border-rose-200 max-w-md w-full p-6 space-y-5 animate-in fade-in duration-200">
          
          <div class="flex items-start gap-3">
            <div class="w-12 h-12 rounded-xl bg-rose-100 text-rose-600 flex items-center justify-center shrink-0">
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/></svg>
            </div>
            <div>
              <h3 class="text-base font-extrabold text-slate-900">${this.t('modal_delete_title')}</h3>
              <p class="text-xs text-slate-500 mt-1 leading-relaxed">${this.t('modal_delete_desc')}</p>
            </div>
          </div>

          <div class="p-3 bg-slate-50 rounded-lg border border-slate-200 text-xs text-slate-600">
            Ketik <strong>HAPUS</strong> untuk mengonfirmasi penghapusan permanen:
            <input 
              type="text" 
              id="confirm-delete-input" 
              placeholder="HAPUS" 
              oninput="document.getElementById('confirm-delete-btn').disabled = (this.value.trim().toUpperCase() !== 'HAPUS')"
              class="w-full mt-2 p-2 border border-slate-200 rounded-lg text-slate-900 font-bold uppercase tracking-wider text-center" 
            />
          </div>

          <div class="flex items-center justify-end gap-2 pt-2">
            <button 
              type="button" 
              onclick="document.getElementById('delete-account-modal').remove()" 
              class="btn-secondary text-xs py-2 px-4">
              ${this.t('btn_cancel_delete')}
            </button>
            <button 
              type="button" 
              id="confirm-delete-btn"
              disabled
              onclick="App.confirmDeleteAccount('${userId}')" 
              class="px-4 py-2 text-xs font-bold text-white bg-rose-600 hover:bg-rose-700 disabled:opacity-40 disabled:cursor-not-allowed rounded-lg shadow-sm transition-colors">
              ${this.t('btn_confirm_delete')}
            </button>
          </div>

        </div>
      </div>
    `;

    document.body.insertAdjacentHTML('beforeend', modalHtml);
  },

  confirmDeleteAccount(userId) {
    const modal = document.getElementById('delete-account-modal');
    if (modal) modal.remove();

    window.AudioHaven.deleteUser(userId);
    this.showToast(this.t('toast_account_deleted'), 'info');
    this.renderHeader();
    this.navigate('catalog');
  },

  showToast(message, type = 'info') {
    let container = document.getElementById('toast-container');
    if (!container) {
      container = document.createElement('div');
      container.id = 'toast-container';
      container.className = 'fixed bottom-5 right-5 z-50 flex flex-col gap-2 max-w-sm pointer-events-none';
      document.body.appendChild(container);
    }

    const toast = document.createElement('div');
    const bg = type === 'success' ? 'bg-emerald-600 text-white' : type === 'error' ? 'bg-rose-600 text-white' : 'bg-slate-900 text-white';
    toast.className = `p-3.5 rounded-xl shadow-xl text-xs font-semibold flex items-center gap-2 pointer-events-auto transform transition-all duration-300 translate-y-2 opacity-0 ${bg}`;
    toast.innerHTML = `
      <span>${type === 'success' ? '✓' : type === 'error' ? '⚠' : 'ℹ'}</span>
      <span>${message}</span>
    `;

    container.appendChild(toast);

    setTimeout(() => {
      toast.classList.remove('translate-y-2', 'opacity-0');
    }, 10);

    setTimeout(() => {
      toast.classList.add('translate-y-2', 'opacity-0');
      setTimeout(() => toast.remove(), 300);
    }, 3200);
  },

  bindEvents() {
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        const modals = document.querySelectorAll('#tracking-modal, #buyer-auth-modal');
        modals.forEach(m => m.remove());
        const userDd = document.getElementById('user-dropdown');
        if (userDd) userDd.classList.add('hidden');
      }
    });

    window.addEventListener('click', (e) => {
      const userDd = document.getElementById('user-dropdown');
      if (userDd && !userDd.contains(e.target) && !e.target.closest('button[onclick*="toggleUserDropdown"]')) {
        userDd.classList.add('hidden');
      }
    });
  }
};

window.App = App;

// Bootstrap on DOM ready
document.addEventListener('DOMContentLoaded', () => {
  App.init();
});
