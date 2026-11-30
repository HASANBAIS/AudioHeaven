# AudioHaven — Audio Equipment E-Commerce Platform

**AudioHaven** is a dedicated B2C e-commerce web platform specifically designed for buying, selling, and tracking audiophile equipment (In-Ear Monitors [IEMs], Studio Headphones, DACs/Amps, and Accessories) across Indonesia.

Developed faithfully according to the **Figma Wireframes** (`AudioHaven-Wireframes`) and the **Chapter 3/4 System Analysis & Design Specification**.

---

## 🎧 Key Features & Architecture

### 1. Buyer Experience (Matching Figures 4.1 – 4.4)
* **Catalogue & Instant Search (Fig 4.2)**: 
  * Header search bar: `"Search IEMs, headphones..."` with live instant filtering.
  * Category navigation row: `All Categories | IEMs | Headphones | DAC & Amps | Accessories`.
  * Sorting: Price (Low to High, High to Low), Rating, and Alphabetical.
  * Product cards with high-res photography, Indonesian Rupiah (`Rp`) currency formatting, stock indicator, and quick cart addition.
* **Product Detail Page (Fig 4.3)**:
  * `< Back to catalogue` smooth navigation.
  * Detailed specifications: Driver configuration, frequency response, impedance, sensitivity, and cable/connector standards.
  * Interactive **Acoustic Frequency Curve & Sound Profile** visualizer (Bass / Mids / Treble / Soundstage balance).
  * Quantity selector stepper (`- 1 +`), `Add to Cart`, and `Buy Now` actions.
* **Shopping Cart & Checkout (Fig 4.4)**:
  * Responsive cart list with item thumbnails, quantities, and line item subtotals.
  * Order Summary card with automated shipping fee calculation.
  * Shipping address form and simulated Indonesian payment methods (BCA Virtual Account, Mandiri, GoPay/QRIS, COD).
  * **Order Confirmed Notification Box** with instant order receipt number (`#AH-0001`).
* **Live Package Tracking (Requested Feature)**:
  * Accessible via `My Orders` or direct tracking links.
  * Multi-step visual tracking progress bar:
    1. **Order Placed**
    2. **Payment Verified**
    3. **Inspected & Quality Tested** (*AudioHaven Acoustic Verification Stamp*)
    4. **Handed to Courier (In Transit)**
    5. **Out for Delivery**
    6. **Delivered**
  * Real-time checkpoint timestamps, courier partner name (SiCepat / JNE Express), and tracking code (e.g. `AH-SCP-88921092`).

### 2. Seller Studio (Matching Figure 4.5)
* Dedicated Seller & Admin portal for **AudioHaven** store operations.
* **Inventory Management Table**:
  * Product thumbnail, title, category, price in IDR, stock count.
  * Stock level alerts (In Stock / Low Stock / Out of Stock).
  * `Edit` and `Delete` actions.
* **+ Add Product Modal**:
  * Create new listings with custom specifications, driver setup, price, and stock levels.

### 3. Admin Dashboard (Matching Figure 4.6)
* **Registered Users Management**:
  * Data table listing Name, Email, Role (`Buyer`, `Seller`, `Admin`), and `Remove` actions.
* **Product Categories Management**:
  * Add new audio categories or remove existing categories.
* **Logistics & Package Tracking Controller**:
  * Admin can update any order's status (`Pending` -> `Processing` -> `Shipped` -> `Out for Delivery` -> `Delivered`) to simulate real-world logistics updates in real-time.

---

## ⚡ Instant One-Click Role Switcher

For smooth demonstration and grading, a role switcher is embedded directly in the top utility bar:
* **[Buyer View]**: Experience the store as a regular customer (*Aulia R.*).
* **[Seller Studio]**: Manage products as a seller (*Hasan B.*).
* **[Admin Panel]**: Manage users, categories, and dispatch shipment updates (*Zul Admin*).
* **[Figma Wireframes]**: Open side-by-side visual comparison against the original Figma wireframe screenshots (Figures 4.1 – 4.6).

---

## 🚀 How to Run

### Method 1: Direct File Open (Zero Dependencies)
Simply double-click `index.html` in your file explorer, or open it in any web browser:
```
file:///w:/antigravity/audioheaven/index.html
```

### Method 2: Lightweight Local HTTP Server
Run the built-in PowerShell web server:
```powershell
powershell -ExecutionPolicy Bypass -File .\start-server.ps1
```
Then visit:
```
http://localhost:3000
```

---

## 📂 Project Directory Structure

```
w:\antigravity\audioheaven\
├── index.html                 # Main website template with Tailwind CSS & semantic layout
├── css\
│   └── styles.css             # Refined minimalist styling, animations, and micro-interactions
├── js\
│   ├── app.js                 # SPA view router, event handlers, and UI controllers
│   ├── data.js                # Initial store data (products, users, orders, categories) & LocalStorage sync
│   └── tracker.js             # Interactive package tracking engine & timeline renderer
├── assets\                    # Original Figma wireframe figures (Figures 4.1 – 4.6)
├── start-server.ps1           # Built-in PowerShell HTTP server on port 3000
└── README.md                  # Project documentation and user guide
```
