# GlowDesk – Beauty Brand Management Dashboard

> **Manage your beauty business, beautifully.**  
> **UI/UX Development Internship — Task 4**

## 1. Project Overview

**GlowDesk** is an internal operations and brand management admin dashboard built for a contemporary beauty and cosmetics brand. Designed with an editorial warm-ivory (`#FAF7F4`), deep-burgundy (`#542C3A`), dusty-rose (`#C78391`), and soft-blush (`#F1DDE1`) visual system, it enables administrators to oversee Skincare, Makeup, Haircare, and Fragrance product lines, monitor warehouse inventory, manage order fulfillment, inspect customer profiles, analyze performance trends, and export store records.

> **Scope Note:** GlowDesk is a client-side frontend application powered by locally stored state (`localStorage`) and realistic fictional store records (`src/data/seedData.js`). It does not connect to a live backend server, external database, authentication service, or real payment gateway.

---

## 2. Task Objective

The objective of **Task 4** is to design and implement a cohesive, interactive, multi-page admin dashboard in React that demonstrates:

- Editorial brand identity, accessible typography (`Cormorant Garamond` and `Plus Jakarta Sans`), and consistent visual hierarchy.
- Complete CRUD and operational workflows across seven interconnected views without full-page reloads.
- Reconciled reporting metrics across Overview, Orders, Customers, and Analytics.
- Responsive layouts across desktop (`1440 × 900`), tablet (`768 × 1024`), and mobile (`390 × 844`) viewports with accessible data tables and native `<dialog>` modals.

---

## 3. Key Features

### Business Overview and KPI Cards
- Personalized daily greeting (`Good morning, <Name>!`) synced with Admin Profile settings, current date display, and a quick **Add Product** modal trigger.
- Four monthly KPI cards derived dynamically from the monthly ledger (`Dec` vs. `Nov 2026`): **Total Revenue (Dec)** (`₹8,45,600`), **Total Orders (Dec)** (`1,284`), **Products Sold (Dec)** (`3,642`), and **Active Customers (Dec)** (`2,856`).
- Interactive **Revenue Overview** area chart (`3M`, `6M`, `12M` filters) paired with a synchronized **Sales by Category** donut chart, **Recent Orders** table, **Top-Selling Products** list, and **Low Stock Alerts** with one-click `+25 Restock`.

### Product Catalog Management
- Filterable catalog across **Skincare**, **Makeup**, **Haircare**, and **Fragrance** lines with stock-status filtering (`In Stock`, `Low Stock`, `Out of Stock`) and SKU/name search.
- Validated **Add Product** and **Edit Product** modal forms (`ProductFormModal.jsx`) with studio product image presets, custom image URL preview, and inline field validation.
- **Delete Product** confirmation dialog (`<dialog>`) with live catalog and toast updates.

### Inventory and Stock Management
- Live inventory summary cards (**Total Stock Items**, **In Stock SKUs**, **Low Stock**, **Out of Stock**) driven by the configurable low-stock threshold in Settings.
- Inline `-` / `+` stock steppers and an **Update Stock** modal with preset quantities that immediately recalculate stock statuses, timestamps, and Overview alerts.

### Order Fulfillment Management
- Active fulfillment queue summary cards (**Fulfillment Queue**, **Processing**, **Shipped**, **Delivered**) cross-referenced with December monthly order volume.
- Search by Order ID, customer, or product, plus status pill filters and date filtering.
- Inline order status updates (`Processing`, `Shipped`, `Delivered`, `Cancelled`) and an **Order Details** modal displaying shipping address, notes, payment status, and stage controls.

### Customer Directory and Purchase History
- Tracked CRM client summary (**Tracked Profiles**, **New Customers**, **Returning & VIP**) with segment filters (`All`, `VIP`, `Returning`, `New`) and location/name/email search.
- Order counts, non-cancelled net spending, and last purchase dates derived dynamically from the orders state.
- **View Details** modal presenting client contact info, segment badge, and linked purchase history table.

### Business Analytics and Data Visualization
- Date-range switcher (**Last 3 Months**, **Last 6 Months**, **Last 12 Months**) driving period KPIs (**Period Revenue**, **Period Orders**, **Avg. Order Value**, **New Clients**) and charts:
  - **Revenue Performance vs. Target** (Area + dashed Target Line chart)
  - **Orders Over Time** (Bar chart)
  - **Customer Growth** (New vs. Returning Customers Line chart)
  - **Sales by Category** (Synchronized period Donut chart & revenue/unit cards)
  - **Best-Selling Products** (Horizontal Bar chart) & **Product Performance** table

### Admin Profile and Store Settings
- Five editable configuration sections: **Admin Profile** (live-updates topbar & welcome greeting), **Store Information** (currency, tax rate, warehouse city, configurable low-stock threshold), **Brand Information**, **Notification Preferences** toggles, and **Password & Security Settings** (2FA toggle, idle timeout, validated password update form).

### CSV Store Data Export
- Dedicated **Export Store Data** card and modal (`src/utils/exportCsv.js`) on the Settings page enabling one-click UTF-8 CSV downloads for:
  - **Products & Inventory** (`glowdesk-products-YYYY-MM-DD.csv`)
  - **Customer Orders** (`glowdesk-orders-YYYY-MM-DD.csv`)
  - **Customers Directory** (`glowdesk-customers-YYYY-MM-DD.csv`)
  - **Export All CSVs** batch download

---

## 4. Technologies Used

- **React** (`^19.3.1`) & **React DOM** (`^19.3.1`)
- **JavaScript (ES Modules)**
- **Vite** (`^8.4.0`) with `@vitejs/plugin-react`
- **CSS** (modular design tokens in `src/styles/tokens.css`, layout shell in `src/styles/layout.css`, and components/tables in `src/styles/components.css`)
- **React Router DOM** (`^7.18.7`, using `HashRouter` for client-side navigation across all 7 routes)
- **Recharts** (`^3.11.3`) for responsive area, line, bar, and donut charts
- **Lucide React** (`^1.87.0`) for UI iconography
- **localStorage** for client-side state persistence
- **Oxlint** (`^1.94.0`) for static linting

---

## 5. Dashboard Pages

| Route | Page Component | Purpose |
| :--- | :--- | :--- |
| `#/` | `src/pages/OverviewPage.jsx` | Monthly KPIs, revenue & category charts, recent orders, top sellers, low-stock alerts |
| `#/products` | `src/pages/ProductsPage.jsx` | Full product catalog with search, category/status filters, add/edit/delete modals |
| `#/inventory` | `src/pages/InventoryPage.jsx` | Warehouse SKU stock tracking, low/out-of-stock warnings, inline & modal stock updates |
| `#/orders` | `src/pages/OrdersPage.jsx` | Order fulfillment queue, date/status filters, order stage updates, detail modal |
| `#/customers` | `src/pages/CustomersPage.jsx` | CRM customer directory, segment filters, derived spend, purchase history modal |
| `#/analytics` | `src/pages/AnalyticsPage.jsx` | Multi-range revenue, order, customer growth, category, and SKU performance charts |
| `#/settings` | `src/pages/SettingsPage.jsx` | Admin profile, store & brand settings, notification toggles, security, and CSV export |

---

## 6. Responsive Design

- **Desktop (`1440 × 900`)**: Fixed burgundy sidebar (`260px`), sticky glassmorphic topbar with global quick search, notification popover, and profile menu, 4-column KPI grid, and multi-column chart/table layouts.
- **Tablet (`768 × 1024`)**: Compact icon-rail sidebar (`84px`), 2-column KPI and summary grids, stacked chart cards, and horizontally scrollable tables inside `.gd-table-wrap`.
- **Mobile (`390 × 844`)**: Off-canvas slide-over navigation drawer triggered from the topbar menu button with `Escape` and backdrop dismissal, single-column KPI and form grids, and touch-scrollable tables with preserved column widths and zero page-level horizontal overflow.

---

## 7. Data Management and Persistence

- Application state is initialized from `src/data/seedData.js` and managed centrally in `src/context/GlowDeskContext.jsx` (consumed via `src/context/useGlowDesk.js`).
- Product additions, edits, deletions, inventory stock adjustments, order status updates, notification read states, and workspace settings persist automatically to browser `localStorage` under the key `glowdesk_dashboard_state_v1`.
- Computed selectors derive stock statuses (`In Stock`, `Low Stock`, `Out of Stock`) from `settings.store.lowStockThreshold` and calculate each customer's `totalOrders`, non-cancelled `totalSpending`, and `lastPurchase` directly from `orders`.
- All product photography and the admin portrait are stored locally in `public/images/` with an inline SVG fallback (`FALLBACK_PRODUCT_IMAGE` in `src/utils/formatters.js`).

---

## 8. Installation and Setup

Prerequisites: **Node.js** (v18+ recommended) and **npm**.

```bash
cd Task-04-GlowDesk
npm install
```

---

## 9. Running the Project

Start the Vite development server with hot module replacement:

```bash
npm run dev
```

Open the local URL printed in the terminal (for example, `http://localhost:5173/`).

---

## 10. Build and Lint Verification

Run the Oxlint linter:

```bash
npm run lint
```

Create a production build in `dist/`:

```bash
npm run build
```
