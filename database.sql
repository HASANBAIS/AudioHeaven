-- ==========================================================
-- AudioHaven E-Commerce Database Schema
-- Berdasarkan ERD Chapter 3 (AudioHaven_Diagrams_Chapter3.drawio)
-- Kompatibel: MySQL, MariaDB, phpMyAdmin, PostgreSQL, SQLite
-- ==========================================================

CREATE DATABASE IF NOT EXISTS audiohaven_db;
USE audiohaven_db;

-- ----------------------------------------------------------
-- 1. Tabel: User (D1 | User)
-- Menyimpan data akun Pembeli (Buyer), Penjual (Seller), dan Admin
-- ----------------------------------------------------------
DROP TABLE IF EXISTS OrderItem;
DROP TABLE IF EXISTS `Order`;
DROP TABLE IF EXISTS CartItem;
DROP TABLE IF EXISTS Cart;
DROP TABLE IF EXISTS Product;
DROP TABLE IF EXISTS Category;
DROP TABLE IF EXISTS `User`;

CREATE TABLE `User` (
    id_user INT AUTO_INCREMENT PRIMARY KEY,
    nm_user VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    role ENUM('buyer', 'seller', 'admin') NOT NULL DEFAULT 'buyer',
    phone VARCHAR(20),
    address TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ----------------------------------------------------------
-- 2. Tabel: Category (D5 | Category)
-- Menyimpan kategori produk audio (IEMs, Headphones, DAC, dll)
-- ----------------------------------------------------------
CREATE TABLE Category (
    id_category INT AUTO_INCREMENT PRIMARY KEY,
    nm_category VARCHAR(100) NOT NULL UNIQUE,
    description TEXT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ----------------------------------------------------------
-- 3. Tabel: Product (D2 | Product)
-- Menyimpan katalog produk audio yang diposting oleh Seller
-- ----------------------------------------------------------
CREATE TABLE Product (
    id_product INT AUTO_INCREMENT PRIMARY KEY,
    id_user INT NOT NULL,              -- FK ke User (role: seller)
    id_category INT NOT NULL,          -- FK ke Category
    nm_product VARCHAR(150) NOT NULL,
    price DECIMAL(12, 2) NOT NULL,
    stock INT NOT NULL DEFAULT 0,
    description TEXT,
    image_url VARCHAR(255),
    driver_specs VARCHAR(150),
    impedance VARCHAR(50),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (id_user) REFERENCES `User`(id_user) ON DELETE CASCADE,
    FOREIGN KEY (id_category) REFERENCES Category(id_category) ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ----------------------------------------------------------
-- 4. Tabel: Cart (D3 | Cart)
-- Menyimpan keranjang belanja aktif milik Buyer
-- ----------------------------------------------------------
CREATE TABLE Cart (
    id_cart INT AUTO_INCREMENT PRIMARY KEY,
    id_user INT NOT NULL UNIQUE,       -- FK ke User (role: buyer)
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (id_user) REFERENCES `User`(id_user) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ----------------------------------------------------------
-- 5. Tabel: CartItem (Detail Keranjang)
-- Menyimpan item-item produk dan jumlah qty di dalam keranjang
-- ----------------------------------------------------------
CREATE TABLE CartItem (
    id_cart_item INT AUTO_INCREMENT PRIMARY KEY,
    id_cart INT NOT NULL,              -- FK ke Cart
    id_product INT NOT NULL,           -- FK ke Product
    qty INT NOT NULL DEFAULT 1,
    FOREIGN KEY (id_cart) REFERENCES Cart(id_cart) ON DELETE CASCADE,
    FOREIGN KEY (id_product) REFERENCES Product(id_product) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ----------------------------------------------------------
-- 6. Tabel: Order (D4 | Order)
-- Menyimpan transaksi pemesanan beserta status dan pelacakan (Tracking)
-- ----------------------------------------------------------
CREATE TABLE `Order` (
    id_order VARCHAR(20) PRIMARY KEY,  -- Format: AH-0001
    id_user INT NOT NULL,              -- FK ke User (role: buyer)
    order_date DATETIME NOT NULL,
    status ENUM('Pending', 'Processing', 'Shipped', 'Out for Delivery', 'Delivered') DEFAULT 'Pending',
    subtotal DECIMAL(12, 2) NOT NULL,
    shipping_fee DECIMAL(12, 2) DEFAULT 0,
    shipping_address TEXT NOT NULL,
    payment_method VARCHAR(50) NOT NULL,
    courier_name VARCHAR(100) DEFAULT 'SiCepat AudioLogistics',
    tracking_number VARCHAR(50),
    FOREIGN KEY (id_user) REFERENCES `User`(id_user) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ----------------------------------------------------------
-- 7. Tabel: OrderItem (Detail Pesanan)
-- Menyimpan item produk yang dibeli pada saat checkout
-- ----------------------------------------------------------
CREATE TABLE OrderItem (
    id_order_item INT AUTO_INCREMENT PRIMARY KEY,
    id_order VARCHAR(20) NOT NULL,     -- FK ke Order
    id_product INT NOT NULL,           -- FK ke Product
    qty INT NOT NULL,
    price DECIMAL(12, 2) NOT NULL,     -- Harga saat transaksi terjadi
    FOREIGN KEY (id_order) REFERENCES `Order`(id_order) ON DELETE CASCADE,
    FOREIGN KEY (id_product) REFERENCES Product(id_product) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ----------------------------------------------------------
-- 8. Tabel Tambahan: TrackingLog (Log Pelacakan Paket Real-time)
-- Menyimpan checkpoint riwayat pengiriman paket
-- ----------------------------------------------------------
CREATE TABLE TrackingLog (
    id_log INT AUTO_INCREMENT PRIMARY KEY,
    id_order VARCHAR(20) NOT NULL,
    step_number INT NOT NULL,
    step_title VARCHAR(100) NOT NULL,
    checkpoint_time VARCHAR(50),
    description TEXT,
    is_completed BOOLEAN DEFAULT FALSE,
    FOREIGN KEY (id_order) REFERENCES `Order`(id_order) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;


-- ==========================================================
-- SEED DATA (DATA AWAL SESUAI PROPOSAL & WIREFRAME)
-- ==========================================================

-- Data Pengguna (Users)
INSERT INTO `User` (id_user, nm_user, email, password, role, phone, address) VALUES
(1, 'Buyer', 'buyer@mail.com', 'password123', 'buyer', '+62 812-3456-7890', 'Jl. Kemang Raya No. 45, Jakarta Selatan 12730'),
(2, 'Seller', 'seller@mail.com', 'password123', 'seller', '+62 813-9876-5432', 'Jl. Fatmawati No. 12, Jakarta Selatan'),
(3, 'Admin', 'admin@mail.com', 'password123', 'admin', '+62 811-0000-1111', 'AudioHaven HQ, Menara Sudirman Lantai 18, Jakarta');

-- Data Kategori (Category)
INSERT INTO Category (id_category, nm_category, description) VALUES
(1, 'IEMs', 'In-Ear Monitors for detail retrieval and portable audiophile fidelity'),
(2, 'Headphones', 'Over-ear and on-ear studio reference & audiophile headphones'),
(3, 'DAC & Amps', 'Digital-to-analog converters and headphone amplifiers'),
(4, 'Accessories', 'Upgrade cables, premium eartips, adapters, and carrying cases');

-- Data Produk (Product) - Sesuai Wireframe Figure 4.2 & 4.3
INSERT INTO Product (id_product, id_user, id_category, nm_product, price, stock, description, image_url, driver_specs, impedance) VALUES
(1, 2, 1, 'FiiO FA7 IEM', 2100000, 12, '6-driver hybrid IEM with detachable cable, balanced armature + dynamic driver configuration, 3.5mm plug.', 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=800', '4 Knowles BA + 2 Custom BA', '16 Ω @ 1kHz'),
(2, 2, 1, 'Moondrop Chu 2', 350000, 30, 'Entry-level dynamic driver IEM with aluminum alloy shell and interchangeable brass acoustic nozzle.', 'https://images.unsplash.com/photo-1608156639585-b3a032ef9689?w=800', '10mm Al-Mg Dynamic Driver', '18 Ω'),
(3, 2, 1, 'KZ ZSN Pro X', 280000, 0, 'Dual-driver hybrid 1BA + 1DD in-ear monitor with zinc alloy faceplate and transparent resin cavity.', 'https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=800', '1DD + 1BA 30095', '25 Ω'),
(4, 2, 2, 'Sennheiser HD200 Pro', 950000, 8, 'Closed-back monitoring studio headphones with powerful stereo sound reproduction.', 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800', 'Sennheiser Dynamic Transducer', '32 Ω'),
(5, 2, 2, 'Audio-Technica M40x', 1450000, 15, 'Professional studio monitor headphones tuned flat for incredibly accurate audio monitoring.', 'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=800', '40mm Neodymium CCAW', '35 Ω'),
(6, 2, 2, 'Generic Wireless BT Headset', 420000, 25, 'Low-latency wireless audio headset with Bluetooth 5.3 and ENC microphone.', 'https://images.unsplash.com/photo-1583394838336-acd977736f90?w=800', '40mm Composite Dynamic', '32 Ω'),
(7, 2, 3, 'Moondrop Dawn Pro Portable DAC', 750000, 10, 'Dual CS43131 flagship DAC chips in CNC aviation aluminum alloy housing with 3.5mm and 4.4mm balanced out.', 'https://images.unsplash.com/photo-1545454675-3531b543be5d?w=800', 'Dual Cirrus Logic CS43131', 'Output 120mW @ 32Ω'),
(8, 2, 4, 'NiceHCK Silver-Plated Upgrade Cable', 220000, 18, '16-core high-purity silver-plated copper (OFC) upgrade braided cable 0.78mm 2-pin.', 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800', '16 Cores Silver Plated OFC', '0.78mm 2-Pin');

-- Data Cart Buyer (Cart & CartItem)
INSERT INTO Cart (id_cart, id_user) VALUES (1, 1);

-- Data Transaksi Pesanan (Order) - Sesuai Wireframe Figure 4.4 (#AH-0001)
INSERT INTO `Order` (id_order, id_user, order_date, status, subtotal, shipping_fee, shipping_address, payment_method, courier_name, tracking_number) VALUES
('AH-0001', 1, '2026-11-12 09:30:00', 'Out for Delivery', 2800000, 0, 'Jl. Kemang Raya No. 45, Jakarta Selatan 12730', 'BCA Virtual Account', 'SiCepat AudioLogistics', 'AH-SCP-88921092'),
('AH-0002', 1, '2026-11-05 14:10:00', 'Delivered', 1450000, 0, 'Jl. Kemang Raya No. 45, Jakarta Selatan 12730', 'GoPay / QRIS', 'JNE Express', 'AH-JNE-99441203');

-- Data Detail Pesanan (OrderItem)
INSERT INTO OrderItem (id_order, id_product, qty, price) VALUES
('AH-0001', 1, 1, 2100000), -- FiiO FA7 IEM (1x)
('AH-0001', 2, 2, 350000),  -- Moondrop Chu 2 (2x)
('AH-0002', 5, 1, 1450000); -- Audio-Technica M40x (1x)

-- Data Tracking Checkpoints untuk AH-0001
INSERT INTO TrackingLog (id_order, step_number, step_title, checkpoint_time, description, is_completed) VALUES
('AH-0001', 1, 'Order Placed', '12 Nov 2026, 09:30 WIB', 'Pesanan berhasil dibuat di sistem AudioHaven.', TRUE),
('AH-0001', 2, 'Payment Verified', '12 Nov 2026, 09:34 WIB', 'Pembayaran Rp 2.800.000 terverifikasi otomatis via BCA VA.', TRUE),
('AH-0001', 3, 'Inspected & Packed', '12 Nov 2026, 15:40 WIB', 'Uji akustik & inspeksi fisik lolos di AudioHaven Hub.', TRUE),
('AH-0001', 4, 'Handed to Courier', '13 Nov 2026, 08:15 WIB', 'Paket diserahkan ke kurir SiCepat Hub Jakarta Barat.', TRUE),
('AH-0001', 5, 'Out for Delivery', '14 Nov 2026, 08:30 WIB', 'Kurir (Budi Santoso - 0812-9988-7766) sedang menuju alamat penerima.', TRUE),
('AH-0001', 6, 'Delivered', 'Estimasi hari ini s/d 17:00 WIB', 'Menunggu tanda tangan penerima.', FALSE);
