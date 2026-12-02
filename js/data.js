// AudioHaven - Initial Data & Storage Management
// Note: Prototype persists runtime state in browser localStorage/sessionStorage.
// Passwords are stored using client-side SHA-256 digest hashing ('sha256:<hex>').
function sha256HexSync(asciiOrUtf8) {
  const utf8 = unescape(encodeURIComponent(String(asciiOrUtf8)));
  const words = [];
  for (let i = 0; i < utf8.length; i++) {
    words[i >> 2] |= utf8.charCodeAt(i) << (24 - (i % 4) * 8);
  }
  const bitLen = utf8.length * 8;
  words[bitLen >> 5] |= 0x80 << (24 - (bitLen % 32));
  words[(((bitLen + 64) >> 9) << 4) + 15] = bitLen;

  const K = [
    0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
    0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
    0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
    0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
    0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
    0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
    0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
    0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2
  ];
  let H = [0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a, 0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19];
  const rotr = (n, x) => (x >>> n) | (x << (32 - n));
  const w = new Array(64);

  for (let i = 0; i < words.length; i += 16) {
    let [a, b, c, d, e, f, g, h] = H;
    for (let t = 0; t < 64; t++) {
      if (t < 16) {
        w[t] = words[i + t] | 0;
      } else {
        const s0 = rotr(7, w[t - 15]) ^ rotr(18, w[t - 15]) ^ (w[t - 15] >>> 3);
        const s1 = rotr(17, w[t - 2]) ^ rotr(19, w[t - 2]) ^ (w[t - 2] >>> 10);
        w[t] = (w[t - 16] + s0 + w[t - 7] + s1) | 0;
      }
      const S1 = rotr(6, e) ^ rotr(11, e) ^ rotr(25, e);
      const ch = (e & f) ^ (~e & g);
      const temp1 = (h + S1 + ch + K[t] + w[t]) | 0;
      const S0 = rotr(2, a) ^ rotr(13, a) ^ rotr(22, a);
      const maj = (a & b) ^ (a & c) ^ (b & c);
      const temp2 = (S0 + maj) | 0;
      h = g; g = f; f = e; e = (d + temp1) | 0;
      d = c; c = b; b = a; a = (temp1 + temp2) | 0;
    }
    H = [
      (H[0] + a) | 0, (H[1] + b) | 0, (H[2] + c) | 0, (H[3] + d) | 0,
      (H[4] + e) | 0, (H[5] + f) | 0, (H[6] + g) | 0, (H[7] + h) | 0
    ];
  }
  return H.map(x => (x >>> 0).toString(16).padStart(8, '0')).join('');
}

function hashPasswordSync(plain) {
  if (!plain) return '';
  if (typeof plain === 'string' && plain.startsWith('sha256:')) return plain;
  return 'sha256:' + sha256HexSync(plain);
}

const STORAGE_KEYS = {
  PRODUCTS: 'audiohaven_products',
  CATEGORIES: 'audiohaven_categories',
  USERS: 'audiohaven_users',
  ORDERS: 'audiohaven_orders',
  CART: 'audiohaven_cart',
  CURRENT_USER: 'audiohaven_current_user',
  BUYER_USER: 'audiohaven_buyer_user',
  ADMIN_USER: 'audiohaven_admin_user',
  CURRENT_VIEW: 'audiohaven_current_view'
};

const INITIAL_CATEGORIES = [
  { id: 'cat-iems', name: 'IEMs', description: 'In-Ear Monitors for detail retrieval and portable fidelity' },
  { id: 'cat-headphones', name: 'Headphones', description: 'Over-ear and on-ear studio reference & audiophile cans' },
  { id: 'cat-dacs', name: 'DAC & Amps', description: 'Digital-to-analog converters and headphone amplifiers' },
  { id: 'cat-accessories', name: 'Accessories', description: 'Upgrade cables, premium eartips, adapters, and cases' }
];

const INITIAL_USERS = [
  {
    id: 'usr-1',
    name: 'Buyer',
    email: 'buyer@mail.com',
    password: hashPasswordSync('password123'),
    role: 'buyer',
    phone: '+62 812-3456-7890',
    address: 'Jl. Kemang Raya No. 45, Jakarta Selatan 12730',
    status: 'active',
    joinedDate: '2026-06-15'
  },
  {
    id: 'usr-2',
    name: 'Seller',
    email: 'seller@mail.com',
    password: hashPasswordSync('password123'),
    role: 'seller',
    storeName: 'AudioHaven',
    phone: '+62 813-9876-5432',
    status: 'active',
    joinedDate: '2026-05-10'
  },
  {
    id: 'usr-3',
    name: 'Admin',
    email: 'admin@mail.com',
    password: hashPasswordSync('password123'),
    role: 'admin',
    phone: '+62 811-0000-1111',
    status: 'active',
    joinedDate: '2026-01-01'
  }
];

const INITIAL_PRODUCTS = [
  {
    id: 'prod-1',
    sellerId: 'usr-2',
    sellerName: 'AudioHaven',
    name: 'FiiO FA7 IEM',
    category: 'IEMs',
    categoryId: 'cat-iems',
    price: 2100000,
    stock: 12,
    rating: 4.9,
    reviewsCount: 38,
    image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=800&auto=format&fit=crop&q=80',
    description: '6-driver hybrid IEM with detachable cable, balanced armature + dynamic driver configuration, 3.5mm plug. Medical-grade 3D printed acoustic shell with high purity silver-plated copper MMCX cable.',
    specs: {
      driver: '4 Knowles BA + 2 Custom Balanced Armature per side',
      frequency: '20Hz - 40,000Hz (Hi-Res Certified)',
      impedance: '16 Ω @ 1kHz',
      sensitivity: '110 dB/mW',
      cable: 'Detachable MMCX Silver-Plated OFC (3.5mm stereo)',
      connector: 'Standard MMCX'
    },
    soundProfile: {
      bass: 85,
      mids: 90,
      treble: 88,
      soundstage: 86
    }
  },
  {
    id: 'prod-2',
    sellerId: 'usr-2',
    sellerName: 'AudioHaven',
    name: 'Moondrop Chu 2',
    category: 'IEMs',
    categoryId: 'cat-iems',
    price: 350000,
    stock: 30,
    rating: 4.8,
    reviewsCount: 142,
    image: 'https://images.unsplash.com/photo-1608156639585-b3a032ef9689?w=800&auto=format&fit=crop&q=80',
    description: 'Entry-level benchmark dynamic driver IEM with aluminum alloy shell and interchangeable brass acoustic nozzle. Tuned to Moondrop VDSF target response for natural vocal timbre and tight punchy bass.',
    specs: {
      driver: '10mm High-Performance Dynamic Driver (Al-Mg Alloy Diaphragm)',
      frequency: '15Hz - 38,000Hz',
      impedance: '18 Ω ± 15% @ 1kHz',
      sensitivity: '119 dB/Vrms',
      cable: '0.78mm 2-Pin Detachable (3.5mm Single Ended)',
      connector: '0.78mm 2-Pin'
    },
    soundProfile: {
      bass: 80,
      mids: 92,
      treble: 82,
      soundstage: 75
    }
  },
  {
    id: 'prod-3',
    sellerId: 'usr-2',
    sellerName: 'AudioHaven',
    name: 'KZ ZSN Pro X',
    category: 'IEMs',
    categoryId: 'cat-iems',
    price: 280000,
    stock: 0,
    rating: 4.6,
    reviewsCount: 210,
    image: 'https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=800&auto=format&fit=crop&q=80',
    description: 'Upgraded dual-driver hybrid 1BA + 1DD in-ear monitor with zinc alloy faceplate and transparent imported resin cavity. Lively V-shaped sound signature suitable for EDM, rock, and gaming.',
    specs: {
      driver: '10mm Dual Magnetic Dynamic + 30095 Balanced Armature',
      frequency: '7Hz - 40,000Hz',
      impedance: '25 Ω',
      sensitivity: '112 dB',
      cable: 'High-purity Silver-plated Cable with 0.75mm QDC 2-Pin',
      connector: 'QDC 0.75mm'
    },
    soundProfile: {
      bass: 92,
      mids: 70,
      treble: 85,
      soundstage: 70
    }
  },
  {
    id: 'prod-4',
    sellerId: 'usr-2',
    sellerName: 'AudioHaven',
    name: 'Sennheiser HD200 Pro',
    category: 'Headphones',
    categoryId: 'cat-headphones',
    price: 950000,
    stock: 8,
    rating: 4.7,
    reviewsCount: 54,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&auto=format&fit=crop&q=80',
    description: 'Closed-back monitoring studio headphones with powerful stereo sound reproduction. Designed for comfortable long home studio mixing, tracking sessions, and deep bass extension.',
    specs: {
      driver: 'Proprietary Sennheiser Dynamic Transducer',
      frequency: '20Hz - 20,000Hz',
      impedance: '32 Ω',
      sensitivity: '108 dB SPL',
      cable: '2.0m Straight Single-sided Cable (3.5mm + 6.3mm adapter)',
      connector: 'Fixed 3.5mm with 1/4" screw-on adapter'
    },
    soundProfile: {
      bass: 88,
      mids: 84,
      treble: 80,
      soundstage: 78
    }
  },
  {
    id: 'prod-5',
    sellerId: 'usr-2',
    sellerName: 'AudioHaven',
    name: 'Audio-Technica M40x',
    category: 'Headphones',
    categoryId: 'cat-headphones',
    price: 1450000,
    stock: 15,
    rating: 4.9,
    reviewsCount: 96,
    image: 'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=800&auto=format&fit=crop&q=80',
    description: 'Professional studio monitor headphones tuned flat for incredibly accurate audio monitoring across an extended frequency range. 90-degree swiveling earcups for easy, one-ear monitoring.',
    specs: {
      driver: '40mm Neodymium magnet with CCAW voice coils',
      frequency: '15Hz - 24,000Hz',
      impedance: '35 Ω',
      sensitivity: '98 dB',
      cable: 'Detachable 1.2m - 3.0m coiled and 3.0m straight cables',
      connector: '2.5mm proprietary locking to 3.5mm gold-plated'
    },
    soundProfile: {
      bass: 82,
      mids: 94,
      treble: 88,
      soundstage: 82
    }
  },
  {
    id: 'prod-6',
    sellerId: 'usr-2',
    sellerName: 'AudioHaven',
    name: 'Generic Wireless BT Headset',
    category: 'Headphones',
    categoryId: 'cat-headphones',
    price: 420000,
    stock: 25,
    rating: 4.5,
    reviewsCount: 68,
    image: 'https://images.unsplash.com/photo-1583394838336-acd977736f90?w=800&auto=format&fit=crop&q=80',
    description: 'Low-latency wireless audio headset with Bluetooth 5.3, memory foam earpads, and environmental noise-canceling microphone for conference calls, commuting, and daily listening.',
    specs: {
      driver: '40mm PET Composite Dynamic Drivers',
      frequency: '20Hz - 20,000Hz',
      impedance: '32 Ω',
      battery: 'Up to 35 hours continuous playback',
      connectivity: 'Bluetooth 5.3 + 3.5mm Aux Backup Jack',
      charging: 'USB-C Fast Charging (10 mins for 3 hours)'
    },
    soundProfile: {
      bass: 84,
      mids: 78,
      treble: 75,
      soundstage: 72
    }
  },
  {
    id: 'prod-7',
    sellerId: 'usr-2',
    sellerName: 'AudioHaven',
    name: 'Moondrop Dawn Pro Portable DAC',
    category: 'DAC & Amps',
    categoryId: 'cat-dacs',
    price: 750000,
    stock: 10,
    rating: 4.9,
    reviewsCount: 31,
    image: 'https://images.unsplash.com/photo-1545454675-3531b543be5d?w=800&auto=format&fit=crop&q=80',
    description: 'Dual CS43131 flagship DAC chips in CNC aviation aluminum alloy housing. Features independent hardware 100-step volume control, 3.5mm single-ended, and 4.4mm balanced audio outputs.',
    specs: {
      dacChip: 'Dual Cirrus Logic CS43131',
      decoding: 'PCM up to 32Bit/384kHz, DSD up to DSD256',
      outputPower: '120mW @ 32Ω (4.4mm Balanced), 60mW @ 32Ω (3.5mm SE)',
      thdPlusN: '< 0.00014% (Balanced)',
      snr: '131dB (4.4mm Balanced)',
      input: 'Detachable USB Type-C'
    },
    soundProfile: {
      bass: 90,
      mids: 92,
      treble: 94,
      soundstage: 95
    }
  },
  {
    id: 'prod-8',
    sellerId: 'usr-2',
    sellerName: 'AudioHaven',
    name: 'NiceHCK Silver-Plated Upgrade Cable',
    category: 'Accessories',
    categoryId: 'cat-accessories',
    price: 220000,
    stock: 18,
    rating: 4.7,
    reviewsCount: 44,
    image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&auto=format&fit=crop&q=80',
    description: '16-core high-purity silver-plated copper (OFC) upgrade braided cable. Enhances sound resolution, high-frequency transparency, and eliminates tangling microphonics.',
    specs: {
      material: '16 Cores Silver Plated Oxygen-Free Copper',
      pinType: '0.78mm 2-Pin (Fits Moondrop, Kiwi Ears, Truthear)',
      plug: '3.5mm Gold-Plated Straight Plug',
      length: '1.2m ± 3cm',
      outerCover: 'Soft PVC high flexibility transparent jacket'
    },
    soundProfile: {
      bass: 80,
      mids: 88,
      treble: 95,
      soundstage: 89
    }
  }
];

const INITIAL_ORDERS = [
  {
    id: 'AH-0001',
    buyerId: 'usr-1',
    buyerName: 'Buyer',
    buyerEmail: 'buyer@mail.com',
    buyerPhone: '+62 812-3456-7890',
    shippingAddress: 'Jl. Kemang Raya No. 45, RT 02/RW 04, Bangka, Mampang Prapatan, Jakarta Selatan 12730',
    orderDate: '2026-11-12 09:30',
    items: [
      {
        id: 'prod-1',
        name: 'FiiO FA7 IEM',
        category: 'IEMs',
        price: 2100000,
        qty: 1,
        image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=800&auto=format&fit=crop&q=80'
      },
      {
        id: 'prod-2',
        name: 'Moondrop Chu 2',
        category: 'IEMs',
        price: 350000,
        qty: 2,
        image: 'https://images.unsplash.com/photo-1608156639585-b3a032ef9689?w=800&auto=format&fit=crop&q=80'
      }
    ],
    subtotal: 2800000,
    shippingFee: 0,
    shippingMethod: 'SiCepat Best (Free Express)',
    paymentMethod: 'BCA Virtual Account',
    status: 'Out for Delivery', // Options: 'Pending', 'Processing', 'Shipped', 'Out for Delivery', 'Delivered'
    trackingNumber: 'AH-SCP-88921092',
    courierName: 'SiCepat AudioLogistics',
    estimatedDelivery: '14 Nov 2026, 17:00 WIB',
    trackingTimeline: [
      {
        step: 1,
        title: 'Order Placed',
        status: 'completed',
        time: '12 Nov 2026, 09:30 WIB',
        description: 'Order confirmed and registered in AudioHaven system.'
      },
      {
        step: 2,
        title: 'Payment Verified',
        status: 'completed',
        time: '12 Nov 2026, 09:34 WIB',
        description: 'Payment of Rp 2.800.000 verified automatically via BCA VA.'
      },
      {
        step: 3,
        title: 'Inspected & Packed',
        status: 'completed',
        time: '12 Nov 2026, 15:40 WIB',
        description: 'Quality check and acoustic balance inspection passed at AudioHaven Hub Jakarta.'
      },
      {
        step: 4,
        title: 'Handed to Courier',
        status: 'completed',
        time: '13 Nov 2026, 08:15 WIB',
        description: 'Package picked up by SiCepat courier. Sorting Center West Jakarta.'
      },
      {
        step: 5,
        title: 'Out for Delivery',
        status: 'current',
        time: '14 Nov 2026, 08:30 WIB',
        description: 'Courier (Budi Santoso - 0812-9988-7766) is en route to recipient address.'
      },
      {
        step: 6,
        title: 'Delivered',
        status: 'pending',
        time: 'Estimated today before 17:00 WIB',
        description: 'Package received by customer with signature proof.'
      }
    ]
  },
  {
    id: 'AH-0002',
    buyerId: 'usr-1',
    buyerName: 'Buyer',
    buyerEmail: 'buyer@mail.com',
    buyerPhone: '+62 812-3456-7890',
    shippingAddress: 'Jl. Kemang Raya No. 45, Jakarta Selatan 12730',
    orderDate: '2026-11-05 14:10',
    items: [
      {
        id: 'prod-5',
        name: 'Audio-Technica M40x',
        category: 'Headphones',
        price: 1450000,
        qty: 1,
        image: 'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=800&auto=format&fit=crop&q=80'
      }
    ],
    subtotal: 1450000,
    shippingFee: 0,
    shippingMethod: 'JNE Reguler',
    paymentMethod: 'GoPay / QRIS',
    status: 'Delivered',
    trackingNumber: 'AH-JNE-99441203',
    courierName: 'JNE Express',
    estimatedDelivery: '08 Nov 2026',
    trackingTimeline: [
      { step: 1, title: 'Order Placed', status: 'completed', time: '05 Nov 2026, 14:10 WIB', description: 'Order created.' },
      { step: 2, title: 'Payment Verified', status: 'completed', time: '05 Nov 2026, 14:12 WIB', description: 'Paid via QRIS.' },
      { step: 3, title: 'Inspected & Packed', status: 'completed', time: '06 Nov 2026, 10:00 WIB', description: 'Packed safely in bubble wrap.' },
      { step: 4, title: 'Handed to Courier', status: 'completed', time: '06 Nov 2026, 17:30 WIB', description: 'Departed from JNE Hub.' },
      { step: 5, title: 'Out for Delivery', status: 'completed', time: '08 Nov 2026, 09:00 WIB', description: 'Courier out for delivery.' },
      { step: 6, title: 'Delivered', status: 'completed', time: '08 Nov 2026, 13:20 WIB', description: 'Delivered to recipient [Buyer] successfully.' }
    ]
  }
];

class AudioHavenStore {
  constructor() {
    this.init();
  }

  init() {
    if (!localStorage.getItem(STORAGE_KEYS.PRODUCTS)) {
      this.setProducts(INITIAL_PRODUCTS);
    } else {
      // Auto-migrate legacy seller names to 'AudioHaven'
      const currentProducts = this.getProducts();
      let prodUpdated = false;
      const normalizedProducts = currentProducts.map(p => {
        if (!p.sellerName || p.sellerName === 'Hasan Audio Lab' || p.sellerName === 'Seller Store' || p.sellerName === 'Admin' || p.sellerName === 'Seller') {
          prodUpdated = true;
          return { ...p, sellerName: 'AudioHaven' };
        }
        return p;
      });
      if (prodUpdated) {
        this.setProducts(normalizedProducts);
      }
    }
    if (!localStorage.getItem(STORAGE_KEYS.CATEGORIES)) {
      this.setCategories(INITIAL_CATEGORIES);
    }
    if (!localStorage.getItem(STORAGE_KEYS.USERS)) {
      this.setUsers(INITIAL_USERS);
    } else {
      // Auto-migrate legacy names (Aulia, Hasan, Zul) to clean Buyer, Seller, Admin
      const currentUsers = this.getUsers();
      let shouldUpdate = false;
      const normalizedUsers = currentUsers.map(u => {
        let updated = { ...u };
        if (u.email === 'aulia@mail.com' || (u.role === 'buyer' && u.name.includes('Aulia'))) {
          shouldUpdate = true;
          updated = { ...updated, name: 'Buyer', email: 'buyer@mail.com' };
        }
        if (u.email === 'hasan@mail.com' || (u.role === 'seller' && (u.name.includes('Hasan') || u.storeName !== 'AudioHaven'))) {
          shouldUpdate = true;
          updated = { ...updated, name: 'Seller', email: 'seller@mail.com', storeName: 'AudioHaven' };
        }
        if (u.email === 'zul@mail.com' || (u.role === 'admin' && (u.name.includes('Zul') || u.name === 'Zul (Admin)'))) {
          shouldUpdate = true;
          updated = { ...updated, name: 'Admin', email: 'admin@mail.com' };
        }
        if (!updated.password || !String(updated.password).startsWith('sha256:')) {
          shouldUpdate = true;
          updated.password = hashPasswordSync(updated.password || 'password123');
        }
        return updated;
      });

      if (shouldUpdate) {
        this.setUsers(normalizedUsers);
        const buyer = this.getBuyerUser();
        if (buyer) {
          const syncedBuyer = normalizedUsers.find(u => u.id === buyer.id || u.role === 'buyer');
          if (syncedBuyer) this.setBuyerUser(syncedBuyer);
        }
        const admin = this.getAdminUser();
        if (admin) {
          const syncedAdmin = normalizedUsers.find(u => u.id === admin.id || (admin.email === 'zul@mail.com' && u.role === 'admin'));
          if (syncedAdmin) {
            this.setAdminUser(syncedAdmin, localStorage.getItem('audiohaven_admin_remember') === 'true');
          }
        }
      }
    }

    if (!localStorage.getItem(STORAGE_KEYS.ORDERS)) {
      this.setOrders(INITIAL_ORDERS);
    } else {
      // Auto-migrate legacy buyer names in cached orders
      const currentOrders = this.getOrders();
      let ordUpdated = false;
      const normalizedOrders = currentOrders.map(o => {
        if (o.buyerName && o.buyerName.includes('Aulia')) {
          ordUpdated = true;
          return { ...o, buyerName: 'Buyer', buyerEmail: 'buyer@mail.com' };
        }
        return o;
      });
      if (ordUpdated) {
        this.setOrders(normalizedOrders);
      }
    }
    if (!localStorage.getItem(STORAGE_KEYS.CURRENT_USER)) {
      this.setCurrentUser(INITIAL_USERS[0]);
    }
    if (!localStorage.getItem(STORAGE_KEYS.BUYER_USER)) {
      this.setBuyerUser(INITIAL_USERS[0]); // Buyer
    }
    // Security: Do NOT auto-login Admin on startup. Requires explicit login.
    if (!localStorage.getItem(STORAGE_KEYS.CART)) {
      this.setCart([]);
    }
  }

  resetToDefaults() {
    localStorage.clear();
    this.init();
  }

  // Products
  getProducts() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEYS.PRODUCTS)) || [];
    } catch (e) {
      return INITIAL_PRODUCTS;
    }
  }

  setProducts(products) {
    localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(products));
  }

  getProductById(id) {
    return this.getProducts().find(p => p.id === id);
  }

  addProduct(productData) {
    const products = this.getProducts();
    const newProduct = {
      id: 'prod-' + Date.now(),
      sellerName: 'AudioHaven',
      rating: 5.0,
      reviewsCount: 1,
      image: productData.image || 'https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=800&auto=format&fit=crop&q=80',
      specs: productData.specs || {
        driver: 'Standard Dynamic Driver',
        frequency: '20Hz - 20,000Hz',
        impedance: '32 Ω',
        sensitivity: '100 dB/mW',
        cable: 'Standard 3.5mm Stereo',
        connector: '3.5mm Jack'
      },
      soundProfile: { bass: 80, mids: 80, treble: 80, soundstage: 80 },
      ...productData
    };
    products.unshift(newProduct);
    this.setProducts(products);
    return newProduct;
  }

  updateProduct(id, updatedFields) {
    const products = this.getProducts();
    const idx = products.findIndex(p => p.id === id);
    if (idx !== -1) {
      products[idx] = { ...products[idx], ...updatedFields };
      this.setProducts(products);
      return products[idx];
    }
    return null;
  }

  deleteProduct(id) {
    const products = this.getProducts().filter(p => p.id !== id);
    this.setProducts(products);
    return true;
  }

  // Categories
  getCategories() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEYS.CATEGORIES)) || [];
    } catch (e) {
      return INITIAL_CATEGORIES;
    }
  }

  setCategories(categories) {
    localStorage.setItem(STORAGE_KEYS.CATEGORIES, JSON.stringify(categories));
  }

  addCategory(name, description = '') {
    const categories = this.getCategories();
    const id = 'cat-' + name.toLowerCase().replace(/[^a-z0-9]/g, '-');
    if (categories.some(c => c.name.toLowerCase() === name.toLowerCase())) {
      throw new Error('Category already exists');
    }
    const newCat = { id, name, description };
    categories.push(newCat);
    this.setCategories(categories);
    return newCat;
  }

  deleteCategory(id) {
    const categories = this.getCategories().filter(c => c.id !== id);
    this.setCategories(categories);
    return true;
  }

  // Users
  getUsers() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEYS.USERS)) || [];
    } catch (e) {
      return INITIAL_USERS;
    }
  }

  setUsers(users) {
    localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));
  }

  hashPassword(plain) {
    return hashPasswordSync(plain);
  }

  verifyPassword(plainInput, storedPassword) {
    if (!storedPassword) return false;
    if (String(storedPassword).startsWith('sha256:')) {
      return hashPasswordSync(plainInput) === storedPassword;
    }
    return plainInput === storedPassword;
  }

  addUser(userData) {
    const users = this.getUsers();
    if (users.some(u => u.email.toLowerCase() === userData.email.toLowerCase())) {
      throw new Error('Email already registered');
    }
    const newUser = {
      id: 'usr-' + Date.now(),
      status: 'active',
      joinedDate: new Date().toISOString().split('T')[0],
      ...userData,
      password: hashPasswordSync(userData.password || 'password123')
    };
    users.push(newUser);
    this.setUsers(users);
    return newUser;
  }

  updateUser(id, updates) {
    const users = this.getUsers();
    const idx = users.findIndex(u => u.id === id);
    if (idx === -1) throw new Error('User not found');
    const safeUpdates = { ...updates };
    if (safeUpdates.password) {
      safeUpdates.password = hashPasswordSync(safeUpdates.password);
    }
    users[idx] = { ...users[idx], ...safeUpdates };
    this.setUsers(users);

    // Sync active sessions if current user is updated
    const currentBuyer = this.getBuyerUser();
    if (currentBuyer && currentBuyer.id === id) {
      this.setBuyerUser(users[idx]);
    }
    const currentAdmin = this.getAdminUser();
    if (currentAdmin && currentAdmin.id === id) {
      this.setAdminUser(users[idx], localStorage.getItem('audiohaven_admin_remember') === 'true');
    }
    return users[idx];
  }

  deleteUser(id) {
    const users = this.getUsers().filter(u => u.id !== id);
    this.setUsers(users);

    // If currently logged-in buyer or admin is deleted, clear session
    const currentBuyer = this.getBuyerUser();
    if (currentBuyer && currentBuyer.id === id) {
      this.logoutBuyer();
    }
    const currentAdmin = this.getAdminUser();
    if (currentAdmin && currentAdmin.id === id) {
      this.logoutAdmin();
    }
    return true;
  }

  getCurrentUser() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEYS.CURRENT_USER));
    } catch (e) {
      return null;
    }
  }

  setCurrentUser(user) {
    if (!user) {
      localStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
    } else {
      localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(user));
    }
  }

  // Dedicated Buyer Session
  getBuyerUser() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEYS.BUYER_USER));
    } catch (e) {
      return null;
    }
  }

  setBuyerUser(user) {
    if (!user) {
      localStorage.removeItem(STORAGE_KEYS.BUYER_USER);
    } else {
      localStorage.setItem(STORAGE_KEYS.BUYER_USER, JSON.stringify(user));
    }
  }

  logoutBuyer() {
    localStorage.removeItem(STORAGE_KEYS.BUYER_USER);
  }

  // Dedicated Admin Session (Requires explicit login for security)
  getAdminUser() {
    try {
      const remember = localStorage.getItem('audiohaven_admin_remember') === 'true';
      const hasSession = sessionStorage.getItem('audiohaven_admin_session') === 'true';
      if (!remember && !hasSession) {
        return null; // Require login gate on fresh visit
      }
      return JSON.parse(localStorage.getItem(STORAGE_KEYS.ADMIN_USER));
    } catch (e) {
      return null;
    }
  }

  setAdminUser(user, remember = false) {
    if (!user) {
      this.logoutAdmin();
    } else {
      localStorage.setItem(STORAGE_KEYS.ADMIN_USER, JSON.stringify(user));
      sessionStorage.setItem('audiohaven_admin_session', 'true');
      if (remember) {
        localStorage.setItem('audiohaven_admin_remember', 'true');
      } else {
        localStorage.removeItem('audiohaven_admin_remember');
      }
    }
  }

  logoutAdmin() {
    localStorage.removeItem(STORAGE_KEYS.ADMIN_USER);
    localStorage.removeItem('audiohaven_admin_remember');
    sessionStorage.removeItem('audiohaven_admin_session');
  }

  // Cart
  getCart() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEYS.CART)) || [];
    } catch (e) {
      return [];
    }
  }

  setCart(cart) {
    localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify(cart));
  }

  addToCart(product, quantity = 1) {
    const cart = this.getCart();
    const existing = cart.find(item => item.id === product.id);
    if (existing) {
      existing.qty += quantity;
    } else {
      cart.push({
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        category: product.category,
        stock: product.stock,
        qty: quantity
      });
    }
    this.setCart(cart);
    return cart;
  }

  updateCartQty(productId, qty) {
    let cart = this.getCart();
    if (qty <= 0) {
      cart = cart.filter(item => item.id !== productId);
    } else {
      const item = cart.find(i => i.id === productId);
      if (item) {
        item.qty = qty;
      }
    }
    this.setCart(cart);
    return cart;
  }

  clearCart() {
    this.setCart([]);
  }

  // Orders & Package Tracking
  getOrders() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEYS.ORDERS)) || [];
    } catch (e) {
      return INITIAL_ORDERS;
    }
  }

  setOrders(orders) {
    localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(orders));
  }

  getOrderById(id) {
    return this.getOrders().find(o => o.id === id);
  }

  createOrder(orderData) {
    const orders = this.getOrders();
    const orderNumber = 'AH-' + String(orders.length + 1).padStart(4, '0');
    const trackingNumber = 'AH-SCP-' + Math.floor(10000000 + Math.random() * 90000000);
    const now = new Date();
    const formattedDate = now.toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' }) + 
                          ' ' + now.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }) + ' WIB';

    const newOrder = {
      id: orderNumber,
      orderDate: formattedDate,
      status: 'Processing',
      trackingNumber,
      courierName: 'SiCepat AudioLogistics (Standard)',
      estimatedDelivery: '3-4 business days',
      ...orderData,
      trackingTimeline: [
        {
          step: 1,
          title: 'Order Placed',
          status: 'completed',
          time: formattedDate,
          description: 'Order confirmed and registered in AudioHaven system.'
        },
        {
          step: 2,
          title: 'Payment Verified',
          status: 'completed',
          time: formattedDate,
          description: `Payment of Rp ${(orderData.subtotal || 0).toLocaleString('id-ID')} verified via ${orderData.paymentMethod || 'Bank Transfer'}.`
        },
        {
          step: 3,
          title: 'Inspected & Packed',
          status: 'current',
          time: 'In Progress',
          description: 'Audio gear is undergoing acoustic testing and packaging.'
        },
        {
          step: 4,
          title: 'Handed to Courier',
          status: 'pending',
          time: 'Awaiting dispatch',
          description: 'Courier pickup scheduled.'
        },
        {
          step: 5,
          title: 'Out for Delivery',
          status: 'pending',
          time: 'Pending transit',
          description: 'Local courier will dispatch to shipping address.'
        },
        {
          step: 6,
          title: 'Delivered',
          status: 'pending',
          time: 'Pending arrival',
          description: 'Customer signature required.'
        }
      ]
    };

    orders.unshift(newOrder);
    this.setOrders(orders);

    // Reduce stock of ordered products
    if (orderData.items && orderData.items.length) {
      const products = this.getProducts();
      orderData.items.forEach(item => {
        const prod = products.find(p => p.id === item.id);
        if (prod) {
          prod.stock = Math.max(0, prod.stock - item.qty);
        }
      });
      this.setProducts(products);
    }

    // Clear cart
    this.clearCart();
    return newOrder;
  }

  updateOrderStatus(orderId, newStatus, trackingNote = '') {
    const orders = this.getOrders();
    const order = orders.find(o => o.id === orderId);
    if (!order) return null;

    order.status = newStatus;
    const now = new Date();
    const formattedNow = now.toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' }) + 
                         ' ' + now.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }) + ' WIB';

    const statusIndexMap = {
      'Pending': 0,
      'Processing': 2,
      'Shipped': 3,
      'Out for Delivery': 4,
      'Delivered': 5
    };

    const targetStep = statusIndexMap[newStatus] !== undefined ? statusIndexMap[newStatus] : 2;

    order.trackingTimeline.forEach((t, i) => {
      if (i < targetStep) {
        t.status = 'completed';
      } else if (i === targetStep) {
        t.status = 'current';
        t.time = formattedNow;
        if (trackingNote) {
          t.description = trackingNote;
        }
      } else {
        t.status = 'pending';
      }
    });

    if (newStatus === 'Delivered') {
      order.trackingTimeline[5].status = 'completed';
      order.trackingTimeline[5].time = formattedNow;
      if (trackingNote) order.trackingTimeline[5].description = trackingNote;
    }

    this.setOrders(orders);
    return order;
  }
}

// Global store instance
window.AudioHaven = new AudioHavenStore();
