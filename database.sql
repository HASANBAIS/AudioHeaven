-- ==========================================================
-- AudioHaven B2C E-Commerce Database Schema
-- Reference: Chapter 3 ERD (Figure 3.9)
-- Target RDBMS: MySQL / MariaDB (phpMyAdmin)
-- Note: Standalone relational schema design; the frontend
--       prototype persists runtime data in browser localStorage.
-- ==========================================================

CREATE DATABASE IF NOT EXISTS audiohaven_db;
USE audiohaven_db;

-- Drop tables in reverse dependency order
DROP TABLE IF EXISTS TrackingLog;
DROP TABLE IF EXISTS OrderItem;
DROP TABLE IF EXISTS `Order`;
DROP TABLE IF EXISTS CartItem;
DROP TABLE IF EXISTS Cart;
DROP TABLE IF EXISTS Product;
DROP TABLE IF EXISTS Category;
DROP TABLE IF EXISTS `User`;

-- ----------------------------------------------------------
-- 1. Table: User (D1 | User)
-- Stores Buyer (customer), Seller (store staff), and Admin accounts.
-- Passwords use SHA-256 hex digest format for prototype parity
-- (server deployment should upgrade to salted bcrypt or Argon2).
-- ----------------------------------------------------------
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
-- 2. Table: Category (D5 | Category)
-- Stores audio equipment categories (IEMs, Headphones, DAC & Amps, Accessories)
-- ----------------------------------------------------------
CREATE TABLE Category (
    id_category INT AUTO_INCREMENT PRIMARY KEY,
    nm_category VARCHAR(100) NOT NULL UNIQUE,
    description TEXT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ----------------------------------------------------------
-- 3. Table: Product (D2 | Product)
-- Stores the AudioHaven B2C product catalogue managed by Seller/Admin
-- ----------------------------------------------------------
CREATE TABLE Product (
    id_product INT AUTO_INCREMENT PRIMARY KEY,
    id_user INT NOT NULL,              -- FK to User (store seller/admin)
    id_category INT NOT NULL,          -- FK to Category
    nm_product VARCHAR(150) NOT NULL,
    price DECIMAL(12, 2) NOT NULL,
    stock INT NOT NULL DEFAULT 0,
    description TEXT,
    image_url LONGTEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (id_user) REFERENCES `User`(id_user) ON DELETE CASCADE,
    FOREIGN KEY (id_category) REFERENCES Category(id_category) ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ----------------------------------------------------------
-- 4. Table: Cart (D3 | Cart)
-- Stores active shopping cart assigned to each Buyer
-- ----------------------------------------------------------
CREATE TABLE Cart (
    id_cart INT AUTO_INCREMENT PRIMARY KEY,
    id_user INT NOT NULL UNIQUE,       -- FK to User (role: buyer)
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (id_user) REFERENCES `User`(id_user) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ----------------------------------------------------------
-- 5. Table: CartItem (Cart Line Items)
-- Stores products and quantities inside a Buyer's shopping cart
-- ----------------------------------------------------------
CREATE TABLE CartItem (
    id_cart_item INT AUTO_INCREMENT PRIMARY KEY,
    id_cart INT NOT NULL,              -- FK to Cart
    id_product INT NOT NULL,           -- FK to Product
    qty INT NOT NULL DEFAULT 1,
    FOREIGN KEY (id_cart) REFERENCES Cart(id_cart) ON DELETE CASCADE,
    FOREIGN KEY (id_product) REFERENCES Product(id_product) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ----------------------------------------------------------
-- 6. Table: Order (D4 | Order)
-- Stores customer purchase orders, payment summary, and shipment tracking info
-- ----------------------------------------------------------
CREATE TABLE `Order` (
    id_order VARCHAR(20) PRIMARY KEY,  -- Format: AH-0001
    id_user INT NOT NULL,              -- FK to User (role: buyer)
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
-- 7. Table: OrderItem (Order Line Items)
-- Stores purchased product items and unit price at checkout time
-- ----------------------------------------------------------
CREATE TABLE OrderItem (
    id_order_item INT AUTO_INCREMENT PRIMARY KEY,
    id_order VARCHAR(20) NOT NULL,     -- FK to Order
    id_product INT NOT NULL,           -- FK to Product
    qty INT NOT NULL,
    price DECIMAL(12, 2) NOT NULL,     -- Unit price captured at order confirmation
    FOREIGN KEY (id_order) REFERENCES `Order`(id_order) ON DELETE CASCADE,
    FOREIGN KEY (id_product) REFERENCES Product(id_product) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ----------------------------------------------------------
-- 8. Table: TrackingLog (D6 | TrackingLog)
-- Stores chronological shipment checkpoints linked to each Order
-- ----------------------------------------------------------
CREATE TABLE TrackingLog (
    id_log INT AUTO_INCREMENT PRIMARY KEY,
    id_order VARCHAR(20) NOT NULL,     -- FK to Order
    step_number INT NOT NULL,
    step_title VARCHAR(100) NOT NULL,
    checkpoint_time VARCHAR(50),
    description TEXT,
    is_completed BOOLEAN DEFAULT FALSE,
    FOREIGN KEY (id_order) REFERENCES `Order`(id_order) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;


-- ==========================================================
-- SEED DATA (SAMPLE RECORDS ALIGNED WITH PROTOTYPE)
-- ==========================================================

-- Sample User Accounts (Default password 'password123' stored as SHA-256 digest)
INSERT INTO `User` (id_user, nm_user, email, password, role, phone, address) VALUES
(1, 'Buyer', 'buyer@mail.com', 'sha256:ef92b778bafe771e89245b89ecbc08a44a4e166c06659911881f383d4473e94f', 'buyer', '+62 812-3456-7890', 'Jl. Kemang Raya No. 45, Jakarta Selatan 12730'),
(2, 'Seller', 'seller@mail.com', 'sha256:ef92b778bafe771e89245b89ecbc08a44a4e166c06659911881f383d4473e94f', 'seller', '+62 813-9876-5432', 'Jl. Fatmawati No. 12, Jakarta Selatan'),
(3, 'Admin', 'admin@mail.com', 'sha256:ef92b778bafe771e89245b89ecbc08a44a4e166c06659911881f383d4473e94f', 'admin', '+62 811-0000-1111', 'AudioHaven HQ, Menara Sudirman Floor 18, Jakarta');

-- Sample Product Categories
INSERT INTO Category (id_category, nm_category, description) VALUES
(1, 'IEMs', 'In-Ear Monitors for detail retrieval and portable audiophile fidelity'),
(2, 'Headphones', 'Over-ear and on-ear studio reference and audiophile headphones'),
(3, 'DAC & Amps', 'Digital-to-analog converters and headphone amplifiers'),
(4, 'Accessories', 'Upgrade cables, premium eartips, adapters, and carrying cases');

-- Sample AudioHaven B2C Product Catalogue
INSERT INTO Product (id_product, id_user, id_category, nm_product, price, stock, description, image_url) VALUES
(1, 2, 1, 'FiiO FA7 IEM', 2100000, 12, '6-driver hybrid IEM with detachable cable, balanced armature configuration, and 3.5mm plug.', 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=800'),
(2, 2, 1, 'Moondrop Chu 2', 350000, 30, 'Entry-level dynamic driver IEM with aluminum alloy shell and interchangeable brass acoustic nozzle.', 'https://images.unsplash.com/photo-1608156639585-b3a032ef9689?w=800'),
(3, 2, 1, 'KZ ZSN Pro X', 280000, 0, 'Dual-driver hybrid 1BA + 1DD in-ear monitor with zinc alloy faceplate and transparent resin cavity.', 'https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=800'),
(4, 2, 2, 'Sennheiser HD200 Pro', 950000, 8, 'Closed-back monitoring studio headphones with stereo sound isolation.', 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800'),
(5, 2, 2, 'Audio-Technica M40x', 1450000, 15, 'Professional studio monitor headphones tuned flat for accurate audio monitoring.', 'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=800'),
(6, 2, 2, 'Generic Wireless BT Headset', 420000, 25, 'Low-latency wireless audio headset with Bluetooth 5.3 and ENC microphone.', 'https://images.unsplash.com/photo-1583394838336-acd977736f90?w=800'),
(7, 2, 3, 'Moondrop Dawn Pro Portable DAC', 750000, 10, 'Dual CS43131 DAC chips in CNC aluminum housing with 3.5mm and 4.4mm balanced output.', 'https://images.unsplash.com/photo-1545454675-3531b543be5d?w=800'),
(8, 2, 4, 'NiceHCK Silver-Plated Upgrade Cable', 220000, 18, '16-core silver-plated oxygen-free copper (OFC) upgrade braided cable with 0.78mm 2-pin connectors.', 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800');

-- Sample Shopping Cart for Buyer
INSERT INTO Cart (id_cart, id_user) VALUES (1, 1);

-- Sample Customer Orders
INSERT INTO `Order` (id_order, id_user, order_date, status, subtotal, shipping_fee, shipping_address, payment_method, courier_name, tracking_number) VALUES
('AH-0001', 1, '2026-11-12 09:30:00', 'Out for Delivery', 2800000, 0, 'Jl. Kemang Raya No. 45, Jakarta Selatan 12730', 'BCA Virtual Account', 'SiCepat AudioLogistics', 'AH-SCP-88921092'),
('AH-0002', 1, '2026-11-05 14:10:00', 'Delivered', 1450000, 0, 'Jl. Kemang Raya No. 45, Jakarta Selatan 12730', 'GoPay / QRIS', 'JNE Express', 'AH-JNE-99441203');

-- Sample Order Line Items
INSERT INTO OrderItem (id_order, id_product, qty, price) VALUES
('AH-0001', 1, 1, 2100000),
('AH-0001', 2, 2, 350000),
('AH-0002', 5, 1, 1450000);

-- Sample Shipment Checkpoints for Order AH-0001
INSERT INTO TrackingLog (id_order, step_number, step_title, checkpoint_time, description, is_completed) VALUES
('AH-0001', 1, 'Order Placed', '12 Nov 2026, 09:30 WIB', 'Order confirmed and recorded in AudioHaven system.', TRUE),
('AH-0001', 2, 'Payment Verified', '12 Nov 2026, 09:34 WIB', 'Payment of Rp 2,800,000 verified via BCA Virtual Account.', TRUE),
('AH-0001', 3, 'Inspected & Packed', '12 Nov 2026, 15:40 WIB', 'Quality check and inspection passed at AudioHaven Hub Jakarta.', TRUE),
('AH-0001', 4, 'Handed to Courier', '13 Nov 2026, 08:15 WIB', 'Package handed over to SiCepat courier at West Jakarta Sorting Hub.', TRUE),
('AH-0001', 5, 'Out for Delivery', '14 Nov 2026, 08:30 WIB', 'Courier is en route to recipient shipping address.', TRUE),
('AH-0001', 6, 'Delivered', 'Estimated before 17:00 WIB', 'Awaiting recipient signature confirmation.', FALSE);
