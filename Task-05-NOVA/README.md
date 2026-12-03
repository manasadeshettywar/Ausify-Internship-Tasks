# NOVA – E-Commerce Website

A modern and responsive minimalist e-commerce web application built using React and Vite. Designed around a warm editorial aesthetic (`#FFFFFF`, `#171717`, `#F5F5F2`, `#D6A75D`) with `Inter` typography and an 8px spacing system.

## Features

- **Modern Homepage**: Hero banner, curated category cards (`Fashion`, `Footwear`, `Accessories`, `Electronics`), Trending Products, promotional feature banner, New Arrivals, newsletter preview form, and structured footer.
- **Product Browsing and Global Search**: Dedicated `/shop` catalog page with category filter pills (`All Pieces`, `Fashion`, `Footwear`, `Accessories`, `Electronics`) and global case-insensitive search across all products by name and category from both the header search panel and `/shop`.
- **Product Details Pages**: Dedicated `/product/:id` pages displaying product imagery, pricing and discount labels, descriptions, craft highlights, color/size selectors (where applicable), quantity stepper, Add to Cart action, and wishlist toggle.
- **Shopping Cart with Quantity Management**: Dedicated `/cart` page connected to shared `localStorage`-persisted cart state with increment/decrement quantity controls, item removal, live header bag badge count, order subtotal/shipping/total summary, and empty-bag state.
- **Wishlist Functionality**: Shared wishlist state across product cards, product detail pages, and the `/wishlist` page with saved-item badge count, Add to Cart action, Remove from Wishlist action, and empty-wishlist state.
- **Newsletter Subscription UI**: Frontend-validated email form on the homepage providing error feedback for invalid inputs and demo confirmation feedback for valid email addresses (no backend submission).
- **Responsive Design**: Adaptive layouts across mobile (`390px`), tablet (`768px`), and desktop (`1440px`) viewports, including a mobile navigation drawer.

## Technologies Used

- **React.js** (`react`, `react-dom`)
- **React Router** (`react-router-dom`)
- **JavaScript** (ES Modules / JSX)
- **HTML5**
- **CSS3** (layered CSS custom properties, Flexbox, CSS Grid)
- **Vite**
- **Lucide React** (`lucide-react`)
- **Oxlint** (`oxlint`)

## Installation and Setup

### Prerequisites

- [Node.js](https://nodejs.org/) (v18+ recommended) and `npm`

### Run Locally

1. **Clone the repository**
   ```bash
   git clone https://github.com/manasadeshettywar/NOVA-Ecommerce-UI-UX.git
   cd NOVA-Ecommerce-UI-UX
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```
   Open the local URL displayed in your terminal (typically `http://localhost:5173/`).

### Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Starts the Vite development server with HMR |
| `npm run lint` | Runs `oxlint` across project files |
| `npm run build` | Creates an optimized production build in `dist/` |
| `npm run preview` | Previews the production build locally |

## Project Structure

```text
NOVA-Ecommerce-UIUX/
├── index.html                      # HTML5 entry point & Google Fonts (Inter)
├── package.json                    # Dependencies and npm scripts
├── vite.config.js                  # Vite configuration
├── public/                         # Static public icons
└── src/
    ├── main.jsx                    # Application mount & BrowserRouter setup
    ├── App.jsx                     # Root component wrapped in StoreProvider
    ├── index.css                   # CSS layer order & stylesheet imports
    ├── assets/images/              # Curated editorial & product imagery
    ├── components/
    │   ├── layout/
    │   │   ├── MainLayout.jsx      # Page shell with Header, Outlet, Footer, and toast
    │   │   ├── Header.jsx          # Navigation bar, search drawer, wishlist & bag badges
    │   │   └── Footer.jsx          # Multi-column footer & navigation links
    │   └── ui/
    │       ├── CategoryCard.jsx    # Category showcase card
    │       └── ProductCard.jsx     # Reusable product card with wishlist & Add to Cart
    ├── context/
    │   ├── StoreContext.jsx        # Shared cart, wishlist, search, and status state
    │   └── storeContextValue.js    # React context instance
    ├── data/
    │   └── catalog.js              # Categories, Trending Products, and New Arrivals data
    ├── hooks/
    │   └── useStore.js             # Hook for consuming StoreContext
    ├── pages/
    │   ├── HomePage.jsx            # Minimalist NOVA homepage sections & newsletter UI
    │   ├── ShopPage.jsx            # Product listing with category filters & global search
    │   ├── ProductDetailPage.jsx   # Dynamic product view (/product/:id)
    │   ├── CartPage.jsx            # Shopping bag with quantity & subtotal management
    │   ├── WishlistPage.jsx        # Saved wishlist page (/wishlist)
    │   ├── AccountPage.jsx         # Account preview placeholder (/account)
    │   └── NotFoundPage.jsx        # 404 fallback route
    ├── routes/
    │   └── AppRoutes.jsx           # Client-side route definitions
    ├── styles/
    │   ├── tokens.css              # Brand color palette, typography, & 8px spacing tokens
    │   ├── reset.css               # Element-scoped modern CSS reset
    │   └── global.css              # Base typography, buttons, & layout utilities
    └── utils/
        ├── formatCurrency.js       # USD currency formatter
        └── searchProducts.js       # Case-insensitive & token-normalized product search
```

## Author

**Manasa Deshettiwar**

GitHub: [https://github.com/manasadeshettywar](https://github.com/manasadeshettywar)
