# EVENTLY — Mobile Event Booking App Prototype

**Task 3 – Mobile App Prototype Design**  
*Auspify Technologies UI/UX Development Internship*

Evently is a polished, mobile-first event discovery and demo ticket booking prototype built with **React**, **JavaScript**, **Vite**, **React Router**, and **CSS**. Designed primarily for `390px` mobile viewports while scaling cleanly across tablets and desktops, it demonstrates a complete end-to-end event booking user journey with local persistence.

> **Demo Prototype Notice:** Evently is an interactive UI/UX prototype. All ticket reservations, digital passes, and notifications are simulated and stored locally in `localStorage`. No real payments or real ticket purchases occur.

---

## Key Features

- **Dark Navy & Vibrant Purple Design System:** Custom CSS design tokens (`src/styles/tokens.css`), layered cascade architecture, crisp typography (`Plus Jakarta Sans` + `Inter`), glassmorphic navigation bars, and curated high-resolution event photography.
- **7 Complete Interactive Screens:**
  1. **Home (`/`)**: Personalized welcome hero, interactive Hyderabad area selector modal, live search bar, category filter pills, horizontal snap carousel of featured events, and chronological upcoming events.
  2. **Explore (`/explore`)**: Full sample Hyderabad event catalog with URL-synced search, category tabs, area filter, sort options (date, price, popularity), and saved/wishlist filter.
  3. **Event Details (`/events/:id` & `/event/:id`)**: Hero banner, save/wishlist toggle, share action, date/time & venue tiles, sample host badge, experience highlights, tier preview, and **Book Tickets** CTA.
  4. **Ticket Selection (`/events/:id/tickets`)**: Multi-tier ticket selector with accessible `-` / `+` quantity steppers, editable attendee details, and real-time subtotal, 5% demo fee, and total calculation.
  5. **Booking Confirmation (`/booking-confirmation/:bookingId`)**: Confirmed demo pass summary, copyable booking reference (`EVT-26-XXXXXX`), perforated ticket layout with demo QR pass graphic, and quick navigation.
  6. **My Bookings (`/bookings`)**: Persistent list of booked demo passes from `localStorage` with **View Event Details**, **View Pass**, and booking cancellation.
  7. **Profile (`/profile`)**: Editable user profile (synced with Home greeting & checkout defaults), live booking/wishlist stats, notification preference toggle, and one-click demo data reset.
- **Responsive Mobile-First Navigation:** Fixed glassmorphic bottom navigation bar (`Home`, `Explore`, `Bookings` badge, `Profile`) on mobile screens (`< 768px`) and clean top bar navigation on tablets/desktops (`>= 768px`).

---

## Tech Stack

- **React 19** + **JavaScript (ES Modules)**
- **Vite 6** (fast dev server and production bundler)
- **React Router DOM 7** (client-side routing across all 7 screens)
- **Lucide React** (crisp vector iconography)
- **Modern Vanilla CSS** (CSS custom properties, `@layer`, `dvh`, `aspect-ratio`, CSS Grid & Flexbox)

---

## Folder Structure

```text
Task-03-Mobile-App-Prototype/
├── index.html
├── package.json
├── vite.config.js
├── README.md
├── USER-FLOW.md
├── public/
│   └── favicon.svg
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── assets/events/          # Bundled event cover photography
    ├── components/
    │   ├── common/             # BottomNav, TopNav, SearchBar, CategoryPills, Modals, Toast
    │   └── events/             # EventCard, FeaturedCard
    ├── context/
    │   └── AppContext.jsx      # Centralized state & localStorage persistence
    ├── data/
    │   └── events.js           # Sample Hyderabad demo events, categories, areas & ticket tiers
    ├── pages/                  # All 7 screen components and scoped stylesheets
    ├── styles/                 # Design tokens, reset/base styles, shared layout classes
    └── utils/                  # Currency, date, and booking reference formatters
```

---

## How to Run Locally

1. **Navigate into the project folder:**
   ```bash
   cd Task-03-Mobile-App-Prototype
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```
   Open the local URL printed in the terminal (typically `http://localhost:5173`). For the best mobile prototype preview, open browser DevTools and toggle Device Toolbar to **390 × 844** (iPhone 12/13/14 viewport).

4. **Build for production:**
   ```bash
   npm run build
   ```
   Preview the production bundle with:
   ```bash
   npm run preview
   ```
