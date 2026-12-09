# Auspify Technologies – UI/UX Development Internship

This repository contains the frontend UI/UX development projects completed during the **Auspify Technologies UI/UX Development Internship**. Each project is organized in its own standalone React + Vite workspace, demonstrating progressive interface design—from low-fidelity wireframing to responsive web applications—alongside interactive client-side state management and component-driven frontend architecture.

> **Scope Note:** All projects in this repository are frontend UI/UX applications, wireframes, and interactive prototypes using static demonstration data with in-memory state or browser `localStorage` persistence where applicable. None of the projects connect to a live backend API, external database, authentication service, or real payment gateway.

---

## Table of Contents

- [Internship Overview](#internship-overview)
- [Completed Tasks](#completed-tasks)
  - [Task 01 – QueueWise: Mobile App Wireframe Design](#task-01--queuewise-mobile-app-wireframe-design)
  - [Task 02 – NEXORA: SaaS Landing Page](#task-02--nexora-saas-landing-page)
  - [Task 03 – EVENTLY: Mobile Event App Prototype](#task-03--evently-mobile-event-app-prototype)
  - [Task 04 – GlowDesk: Beauty Brand Management Dashboard](#task-04--glowdesk-beauty-brand-management-dashboard)
  - [Task 05 – NOVA: E-Commerce UI/UX](#task-05--nova-e-commerce-uiux)
  - [Task 06 – SharePlate: Food Donation & Redistribution Platform](#task-06--shareplate-food-donation--redistribution-platform)
- [Technologies Used](#technologies-used)
- [Repository Folder Structure](#repository-folder-structure)
- [How to Run Each Project Locally](#how-to-run-each-project-locally)
- [Learning Outcomes](#learning-outcomes)
- [Author](#author)

---

## Internship Overview

The **UI/UX Development Internship at Auspify Technologies** focuses on translating product concepts into structured, responsive, and accessible web interfaces. Across six tasks, this repository covers:

| Task | Project | Focus Area | Folder | Documentation |
| :--- | :--- | :--- | :--- | :--- |
| **Task 01** | **QueueWise** | Low-Fidelity Mobile App Wireframe (`390 × 844 px`) | [`Task-01-QueueWise`](./Task-01-QueueWise/) | [Project README](./Task-01-QueueWise/README.md) |
| **Task 02** | **NEXORA** | SaaS Product Landing Page | [`Task-02-NEXORA-Landing-Page`](./Task-02-NEXORA-Landing-Page/) | [Project README](./Task-02-NEXORA-Landing-Page/README.md) |
| **Task 03** | **EVENTLY** | Mobile-First Event Discovery & Booking Prototype | [`Task-03-Mobile-App-Prototype`](./Task-03-Mobile-App-Prototype/) | [Project README](./Task-03-Mobile-App-Prototype/README.md) · [User Flow](./Task-03-Mobile-App-Prototype/USER-FLOW.md) |
| **Task 04** | **GlowDesk** | Beauty Brand Management Admin Dashboard | [`Task-04-GlowDesk`](./Task-04-GlowDesk/) | [Project README](./Task-04-GlowDesk/README.md) |
| **Task 05** | **NOVA** | Minimalist E-Commerce Storefront UI/UX | [`Task-05-NOVA`](./Task-05-NOVA/) | [Project README](./Task-05-NOVA/README.md) |
| **Task 06** | **SharePlate** | Multi-Role Food Donation & Redistribution Platform | [`Task-06-SharePlate`](./Task-06-SharePlate/) | [Project README](./Task-06-SharePlate/README.md) · [Case Study](./Task-06-SharePlate/docs/06-case-study.md) |

---

## Completed Tasks

### Task 01 – QueueWise: Mobile App Wireframe Design

**Folder:** [`Task-01-QueueWise/`](./Task-01-QueueWise/) | **Docs:** [`README.md`](./Task-01-QueueWise/README.md)

**QueueWise** is a low-fidelity, strict-grayscale interactive mobile wireframe for a hospital outpatient appointment booking and queue management application, built around a `390 × 844 px` mobile frame (`PhoneShell`). On tablet and desktop viewports, it pairs the mobile canvas with a `ReviewerPanel` so reviewers can step through the patient flow or jump directly to any of the six screens.

**Six Wireframe Screens:**
- **Welcome / Login (`WelcomeScreen.jsx`):** `[LOGO]` placeholder block (`SCREEN 01`), phone number input with client-side digit validation, a one-tap `Fill sample` shortcut, `Continue` action, and expandable login assistance notice.
- **Home (`HomeScreen.jsx`):** Patient greeting (`Hello, Aarav Sharma`) with `[USER]` avatar placeholder and `Sign Out`, live doctor/hospital search bar, highlighted **Upcoming Appointment** preview card (`Track Queue` / `All`), department filter chips (`All`, `Cardiology`, `General`, `Orthopedics`, `Pediatrics`, `Dermatology`), and **Featured Doctors** wireframe cards.
- **Doctor Details (`DoctorDetailsScreen.jsx`):** `← Back` navigation, full-width `[DOCTOR PHOTO]` placeholder block, doctor credentials and experience summary, hospital and OPD room details, availability table, and `Book Appointment` CTA.
- **Appointment Booking (`AppointmentBookingScreen.jsx`):** Selected doctor summary (`[DOC]` placeholder), date selector (`Today, Tue, Dec 08` through `Fri, Dec 11`), time slot grid with a disabled full slot (`10:00 AM Full`), patient details form (`Self` / `Family Member`), and `Confirm Appointment` action.
- **Queue Tracking (`QueueTrackingScreen.jsx`):** Appointment metadata card, side-by-side `YOUR QUEUE NO.` and `NOW SERVING` token cards, waiting time placeholder (`~XX mins (Estimated)`), accessible linear progress bar (`role="progressbar"`), 4-stage status strip (`Booked`, `In Queue`, `Next Up`, `Serving`), and manual `Simulate Next Serving (+1)` control.
- **My Appointments (`MyAppointmentsScreen.jsx`):** `+ Book New` shortcut, upcoming sample appointment list with status badges (`In Queue`, `Confirmed`, `Next Up`, `Now Serving`), `View Queue` and `Doctor Info` actions, and persistent 3-tab `BottomNav` (`Home`, `Queue`, `Appointments`).

**Implementation Details:**
- **In-Memory State & Grayscale System:** Managed through `WireframeContext` (`src/context/WireframeContext.jsx`) with illustrative sample data in `src/data/wireframeData.js` (no `localStorage` persistence; resets on page reload or via **Reset Flow**), SVG diagonal cross-line placeholders (`WireframePlaceholder.jsx`), `44px` minimum touch targets, `:focus-visible` outlines, and layered grayscale CSS (`tokens.css`, `base.css`, `layout.css`, `wireframe.css`).

---

### Task 02 – NEXORA: SaaS Landing Page

**Folder:** [`Task-02-NEXORA-Landing-Page/`](./Task-02-NEXORA-Landing-Page/) | **Docs:** [`README.md`](./Task-02-NEXORA-Landing-Page/README.md)

**NEXORA** is a responsive landing page for a fictional AI-powered productivity workspace platform, styled with a dark theme and purple gradient accents.

**Key Highlights:**
- **Hero Section & Dashboard Preview:** Includes a navigation bar, headline, call-to-action buttons, and a static workspace dashboard preview featuring summary KPI cards, a weekly productivity bar chart, and an AI insight callout card.
- **Core Features Section:** Four-card grid showcasing AI-powered insights, project management, performance analytics, and team collaboration.
- **Workflow Section ("How It Works"):** Three-step onboarding flow covering workspace creation, project management, and insights-driven growth.
- **Customer Testimonial:** Featured review block highlighting team productivity improvements with demonstration content.
- **Pricing Plans & Final CTA:** Two-tier pricing comparison (**Starter – Free** and **Professional – $19/user/month**) paired with a closing call-to-action section and footer.
- **Responsive Design:** Adapts across desktop, tablet, and mobile viewports.

---

### Task 03 – EVENTLY: Mobile Event App Prototype

**Folder:** [`Task-03-Mobile-App-Prototype/`](./Task-03-Mobile-App-Prototype/) | **Docs:** [`README.md`](./Task-03-Mobile-App-Prototype/README.md) · [`USER-FLOW.md`](./Task-03-Mobile-App-Prototype/USER-FLOW.md)

**EVENTLY** is a mobile-first, interactive event discovery and booking prototype designed primarily around `390px` mobile viewports while scaling to tablet and desktop layouts.

**Key Highlights:**
- **Event Browsing & Search:** Home screen (`/`) and Explore catalog (`/explore`) with live search, URL-synced filtering, sorting (date, price, popularity), and illustrative Hyderabad-based event listings and area selection.
- **Category Filters & Favourites:** Interactive category pills and wishlist/saved event toggling persisted across sessions.
- **Event Details (`/events/:id`):** Hero event banner, date/time and venue details, sample host badge, highlights, ticket tier preview, share action, and wishlist toggle.
- **Ticket Selection (`/events/:id/tickets`):** Multi-tier ticket quantity steppers (`-` / `+`), editable attendee details, and real-time subtotal, 5% service fee, and total calculation.
- **Booking Confirmation & My Bookings (`/booking-confirmation/:bookingId`, `/bookings`):** Generates a prototype booking reference (`EVT-26-XXXXXX`) and perforated pass view, with booked passes listed in **My Bookings** including cancellation support.
- **Profile (`/profile`):** Editable user profile synced with the Home greeting and ticket checkout defaults, booking/wishlist counts, event alert toggle, and an option to reset saved preferences and bookings.
- **Local Persistence:** Booking information, saved events, and profile preferences are stored locally in browser `localStorage`, and no real payment gateway or external booking service is connected.

---

### Task 04 – GlowDesk: Beauty Brand Management Dashboard

**Folder:** [`Task-04-GlowDesk/`](./Task-04-GlowDesk/) | **Docs:** [`README.md`](./Task-04-GlowDesk/README.md)

**GlowDesk** is a multi-page internal operations and brand management admin dashboard built for a fictional beauty and cosmetics brand using an editorial warm-ivory, deep-burgundy, and dusty-rose design system.

**Key Highlights:**
- **Overview (`#/`):** Monthly KPI cards (Total Revenue, Total Orders, Products Sold, Active Customers), interactive Revenue Overview area chart (`3M` / `6M` / `12M`), Sales by Category donut chart, recent orders, top-selling products, and low-stock alerts with one-click restock.
- **Product Catalog Management (`#/products`):** Searchable and filterable catalog across Skincare, Makeup, Haircare, and Fragrance lines with validated Add/Edit product modals and `<dialog>` delete confirmation.
- **Inventory & Stock Updates (`#/inventory`):** Live stock status summary cards driven by a configurable low-stock threshold, inline `-` / `+` stock steppers, and an Update Stock modal.
- **Order Management (`#/orders`):** Fulfillment queue metrics, search and status/date filters, inline order status updates (`Processing`, `Shipped`, `Delivered`, `Cancelled`), and an Order Details modal.
- **Customer Profiles (`#/customers`):** CRM directory with segment filtering (`All`, `VIP`, `Returning`, `New`), dynamically derived order counts and spend totals, and a customer purchase history modal.
- **Analytics Charts (`#/analytics`):** Date-range filtered Recharts visualizations for Revenue vs. Target, Orders Over Time, Customer Growth, Sales by Category, and Best-Selling Products.
- **Settings & CSV Export (`#/settings`):** Editable Admin Profile, Store Information, Brand Information, Notification Preferences, Security settings, and one-click UTF-8 CSV exports for products, orders, and customers (`src/utils/exportCsv.js`).
- **Local Persistence & Responsiveness:** State is initialized from `src/data/seedData.js` and persisted in browser `localStorage` (no live backend), with adaptive layouts for desktop (`1440px`), tablet (`768px`), and mobile (`390px` slide-over drawer).

---

### Task 05 – NOVA: E-Commerce UI/UX

**Folder:** [`Task-05-NOVA/`](./Task-05-NOVA/) | **Docs:** [`README.md`](./Task-05-NOVA/README.md)

**NOVA** is a minimalist, responsive e-commerce storefront web application built with React, React Router, and layered CSS design tokens (`#FFFFFF`, `#171717`, `#F5F5F2`, `#D6A75D`) using `Inter` typography and an 8px spacing system.

**Key Highlights:**
- **Homepage (`/`):** Hero banner, curated category showcase cards (`Fashion`, `Footwear`, `Accessories`, `Electronics`), Trending Products, promotional editorial banner, New Arrivals, frontend-validated newsletter preview form (no backend submission), and multi-column footer.
- **Product Browsing & Global Search (`/shop`):** Category filter pills (`All Pieces`, `Fashion`, `Footwear`, `Accessories`, `Electronics`) and case-insensitive product search accessible from both the header search drawer and the shop page.
- **Product Detail View (`/product/:id`):** Product imagery, pricing and discount labels, descriptions, craft highlights, color/size selectors (where applicable), quantity stepper, Add to Cart action, and wishlist toggle.
- **Shopping Cart (`/cart`):** Shared `localStorage`-persisted cart (`nova_cart_v1`) with quantity increment/decrement controls, item removal, live header bag badge count, order subtotal/shipping/total summary, and empty-bag state.
- **Wishlist (`/wishlist`):** Shared `localStorage`-persisted saved items (`nova_wishlist_v1`) with header badge count, Add to Cart, Remove from Wishlist, and empty-wishlist state.
- **Account Preview & Responsive Layout (`/account`):** Placeholder account preview page (explicitly unauthenticated) with quick links to Wishlist, Shopping Bag, and Shop, plus a 404 fallback route and mobile navigation drawer across `390px`, `768px`, and `1440px` viewports.

---

### Task 06 – SharePlate: Food Donation & Redistribution Platform

**Folder:** [`Task-06-SharePlate/`](./Task-06-SharePlate/) | **Docs:** [`README.md`](./Task-06-SharePlate/README.md)

**SharePlate** is a responsive, multi-role web application connecting food donors, NGOs, volunteer couriers, and administrators to coordinate surplus edible food redistribution. Built with **React**, **Vite**, **React Router (`BrowserRouter`)**, **Lucide React** icons, and layered CSS design tokens (`Fraunces` display typography, forest green, sage, warm cream, and terracotta accents), all four workspaces share synchronized state persisted locally in browser `localStorage` (`shareplate_platform_state_v2`).

**Key Highlights:**
- **Landing & Role Hub (`/`):** Hero overview with a focused role switcher (`RolePreviewContext`), live platform snapshot KPI cards, all four role workspace cards, and a step-by-step donation lifecycle breakdown.
- **Food Donor Workspace (`/donor`):** Donor statistics overview (`Total Listed`, `Available Now`, `Pickup In Progress`, `Delivered`), a validated **Create / Edit Food Donation** form (`foodName`, `category`, `quantity`, `preparationTime`, `expiryTime`, `pickupAddress`, `description`), and **My Donations** with status filtering, detail dialog inspection, and inline editing or cancellation for `Available` listings.
- **NGO Partner Workspace (`/ngo`):** Active NGO switcher, summary metrics, searchable/filterable browsing of `Available` donations by food category and location area, accessible modal details (`DonationDetailDialog`), one-click donation acceptance, and delivery status tracking (`Accepted` → `Assigned` → `Picked Up` → `Delivered`).
- **Volunteer Courier Workspace (`/volunteer`):** Courier task metrics, pickup (Donor) and delivery (NGO) route cards, ability to claim accepted donations awaiting a courier, status progression (`Assigned` → `Picked Up` → `Delivered`), and completed delivery history.
- **Administrator Workspace (`/admin`):** Platform-wide KPI cards, custom CSS **Pipeline Distribution** and **Surplus by Food Category** visual summaries (`AdminCharts.jsx`), donation search/filtering with volunteer assignment and eligible cancellation, NGO registration and verify/pause controls, volunteer onboarding and active/offline toggling, and an activity log.
- **Client-Side Persistence:** Initialized from `src/data/initialPlatformData.js` and persisted via `SharePlateContext` in browser `localStorage` (`shareplate_platform_state_v2`), with no live backend, authentication, or real GPS tracking.

**UX & Case Study Documentation (`Task-06-SharePlate/docs/`):**
- [`01-research.md`](./Task-06-SharePlate/docs/01-research.md) — UX Research & Problem Framing
- [`02-personas.md`](./Task-06-SharePlate/docs/02-personas.md) — Illustrative User Personas
- [`03-user-journeys.md`](./Task-06-SharePlate/docs/03-user-journeys.md) — User Journeys & Donation Lifecycle
- [`04-wireframes.md`](./Task-06-SharePlate/docs/04-wireframes.md) — Information Architecture, Low-Fidelity Wireframes & Screen Layouts
- [`05-design-system.md`](./Task-06-SharePlate/docs/05-design-system.md) — Design System Specification
- [`06-case-study.md`](./Task-06-SharePlate/docs/06-case-study.md) — SharePlate UI/UX & Frontend Case Study

---

## Technologies Used

Verified from each project's `package.json` and `README.md`:

| Technology | Task 01 (QueueWise) | Task 02 (NEXORA) | Task 03 (EVENTLY) | Task 04 (GlowDesk) | Task 05 (NOVA) | Task 06 (SharePlate) |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **React & React DOM** | `^19.3.1` | `^19.3.1` | `^19.1.0` | `^19.3.1` | `^19.3.1` | `^19.3.1` |
| **Vite** | `^8.4.0` | `^8.4.0` | `^6.3.5` | `^8.4.0` | `^8.4.0` | `^8.4.0` |
| **@vitejs/plugin-react** | `^6.3.0` | `^6.3.0` | `^4.4.1` | `^6.3.0` | `^6.3.0` | `^6.3.0` |
| **React Router DOM** | — | — | `^7.6.0` (`BrowserRouter`) | `^7.18.7` (`HashRouter`) | `^7.18.7` (`BrowserRouter`) | `^7.18.7` (`BrowserRouter`) |
| **Lucide React** | — | — | `^0.511.0` | `^1.87.0` | `^1.87.0` | `^1.87.0` |
| **Recharts** | — | — | — | `^3.11.3` | — | — |
| **Oxlint** | `^1.94.0` | `^1.94.0` | — | `^1.94.0` | `^1.94.0` | `^1.94.0` |
| **HTML5 / CSS3 / JS (ESM)** | Yes | Yes | Yes | Yes | Yes | Yes |
| **Browser `localStorage`** | — | — | Yes | Yes | Yes | Yes |

---

## Repository Folder Structure

```text
Auspify-Internship/
├── README.md
├── Task-01-QueueWise/
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   ├── README.md
│   └── src/
│       ├── App.jsx
│       ├── main.jsx
│       ├── components/
│       │   ├── layout/         # BottomNav, PhoneShell, ReviewerPanel
│       │   └── wireframe/      # WireframePlaceholder
│       ├── context/            # WireframeContext.jsx (in-memory screen & booking state)
│       ├── data/               # wireframeData.js (sample doctors & appointments)
│       ├── screens/            # Welcome, Home, DoctorDetails, AppointmentBooking, QueueTracking, MyAppointments
│       └── styles/             # tokens.css, base.css, layout.css, wireframe.css
├── Task-02-NEXORA-Landing-Page/
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   ├── README.md
│   ├── public/
│   └── src/
│       ├── App.jsx
│       ├── App.css
│       ├── index.css
│       ├── main.jsx
│       └── assets/
├── Task-03-Mobile-App-Prototype/
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   ├── README.md
│   ├── USER-FLOW.md
│   ├── public/
│   └── src/
│       ├── App.jsx
│       ├── main.jsx
│       ├── assets/events/
│       ├── components/         # common/ and events/ UI components
│       ├── context/            # AppContext.jsx (state + localStorage)
│       ├── data/               # events.js (sample Hyderabad events)
│       ├── pages/              # 7 interactive prototype screens
│       ├── styles/             # tokens.css, base.css, layout.css
│       └── utils/              # formatters.js
├── Task-04-GlowDesk/
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   ├── README.md
│   ├── public/
│   └── src/
│       ├── App.jsx
│       ├── App.css
│       ├── index.css
│       ├── main.jsx
│       ├── assets/
│       ├── components/         # Layout, Sidebar, Topbar, Modals, Toast, StatusBadge
│       ├── context/            # GlowDeskContext.jsx + useGlowDesk.js
│       ├── data/               # seedData.js
│       ├── pages/              # Overview, Products, Inventory, Orders, Customers, Analytics, Settings
│       ├── styles/             # tokens.css, layout.css, components.css
│       └── utils/              # exportCsv.js, formatters.js
├── Task-05-NOVA/
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   ├── README.md
│   ├── public/
│   └── src/
│       ├── App.css
│       ├── App.jsx
│       ├── index.css
│       ├── main.jsx
│       ├── assets/images/
│       ├── components/         # layout/ and ui/ components
│       ├── context/            # StoreContext.jsx + storeContextValue.js
│       ├── data/               # catalog.js
│       ├── hooks/              # useStore.js
│       ├── pages/              # Home, Shop, ProductDetail, Cart, Wishlist, Account, NotFound
│       ├── routes/             # AppRoutes.jsx
│       ├── styles/             # tokens.css, reset.css, global.css
│       └── utils/              # formatCurrency.js, searchProducts.js
└── Task-06-SharePlate/
    ├── index.html
    ├── package.json
    ├── vite.config.js
    ├── README.md
    ├── docs/                   # 01-research.md through 06-case-study.md
    ├── public/
    └── src/
        ├── App.jsx
        ├── main.jsx
        ├── assets/
        ├── components/
        │   ├── common/         # AdminCharts, BrandMark, DonationDetailDialog, DonationForm, EmptyState, FeedbackBanner, StatCard, StatusPill
        │   └── layout/         # AppShell, Header, Footer
        ├── context/            # SharePlateContext (localStorage) & RolePreviewContext
        ├── data/               # initialPlatformData.js, platformBlueprint.js
        ├── hooks/              # useSharePlate.js, useRolePreview.js
        ├── pages/              # LandingEntryPage, DonorDashboardPage, NgoDashboardPage, VolunteerDashboardPage, AdminDashboardPage
        ├── routes/             # AppRoutes.jsx
        ├── styles/             # tokens.css, base.css, ui.css
        └── utils/              # dateTime.js
```

---

## How to Run Each Project Locally

### Prerequisites

- **Node.js** (v18+ recommended)
- **npm** (included with Node.js)

### Setup & Run Commands

Each task is an independent Vite + React project. Clone the repository once, then navigate into any task folder to install dependencies and start its development server:

```bash
git clone https://github.com/manasadeshettywar/Ausify-Internship-Tasks.git
cd Ausify-Internship-Tasks
```

#### 1. Task 01 – QueueWise Mobile App Wireframe

```bash
cd Task-01-QueueWise
npm install
npm run dev
```

Open the local Vite URL (typically `http://localhost:5173`) to review the `390 × 844 px` mobile wireframe alongside the desktop/tablet `ReviewerPanel`, or switch browser DevTools to a `390 × 844` mobile viewport for edge-to-edge inspection.

Available scripts: `npm run dev`, `npm run lint`, `npm run build`, `npm run preview`.

#### 2. Task 02 – NEXORA Landing Page

```bash
cd Task-02-NEXORA-Landing-Page
npm install
npm run dev
```

Available scripts: `npm run dev`, `npm run lint`, `npm run build`, `npm run preview`.

#### 3. Task 03 – EVENTLY Mobile Event App Prototype

```bash
cd Task-03-Mobile-App-Prototype
npm install
npm run dev
```

Open the local Vite URL (typically `http://localhost:5173`) and optionally switch browser DevTools to a `390 × 844` mobile viewport for the intended mobile prototype view.

Available scripts: `npm run dev`, `npm run build`, `npm run preview`.

#### 4. Task 04 – GlowDesk Beauty Brand Management Dashboard

```bash
cd Task-04-GlowDesk
npm install
npm run dev
```

Available scripts: `npm run dev`, `npm run lint`, `npm run build`, `npm run preview`.

#### 5. Task 05 – NOVA E-Commerce UI/UX

```bash
cd Task-05-NOVA
npm install
npm run dev
```

Available scripts: `npm run dev`, `npm run lint`, `npm run build`, `npm run preview`.

#### 6. Task 06 – SharePlate Food Donation & Redistribution Platform

```bash
cd Task-06-SharePlate
npm install
npm run dev
```

Available scripts: `npm run dev`, `npm run lint`, `npm run build`, `npm run preview`.

---

## Learning Outcomes

- **Low-Fidelity Wireframing & Information Architecture:** Structured clear, distraction-free mobile screen layouts (`390 × 844 px`), grayscale placeholder systems, and end-to-end user flows in QueueWise before moving to high-fidelity visual design.
- **UX Research-to-Implementation Workflow:** Documented desk research, illustrative personas, user journeys, wireframes, design system specs, and a full case study (`Task-06-SharePlate/docs/`) directly aligned with a multi-role frontend build.
- **Design Systems & Visual Consistency:** Built reusable CSS design token architectures (`tokens.css`, layered stylesheets, custom typography pairings, and consistent spacing scales) tailored to distinct brand identities—from grayscale wireframes and dark SaaS to mobile events, editorial beauty, minimalist e-commerce, and civic food redistribution.
- **Mobile-First & Multi-Breakpoint Responsiveness:** Designed and implemented adaptive layouts across mobile (`390px`), tablet (`768px`), and desktop (`1440px`) viewports using CSS Grid, Flexbox, mobile bottom navigation bars, slide-over drawers, and horizontally scrollable data tables.
- **Multi-Screen Routing & User Flows:** Structured multi-view React applications using `react-router-dom` (`BrowserRouter` and `HashRouter`) with dynamic route parameters, URL-synced search/filtering, and clear end-to-end user journeys.
- **Client-Side State & Local Persistence:** Managed shared application state with React Context (`WireframeContext`, `AppContext`, `GlowDeskContext`, `StoreContext`, `SharePlateContext`, `RolePreviewContext`), derived metrics, form validation, and `localStorage` synchronization for bookings, carts, wishlists, dashboard records, and multi-role donation lifecycles.
- **Data Visualization & Utility Features:** Integrated interactive charts (`recharts` in GlowDesk and custom CSS summaries in SharePlate), accessible modal dialogs, toast/feedback banners, and client-side CSV file generation (`exportCsv.js`).

---

## Author

**Manasa Deshettywar**

- GitHub: [https://github.com/manasadeshettywar](https://github.com/manasadeshettywar)
- Repository: [Ausify-Internship-Tasks](https://github.com/manasadeshettywar/Ausify-Internship-Tasks)
