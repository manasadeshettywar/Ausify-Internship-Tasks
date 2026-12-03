# EVENTLY — User Flow Documentation

**Internship Deliverable — Task 3: Mobile App Prototype Design (Auspify Technologies)**

This document outlines the complete end-to-end user journey inside **Evently**, from opening the mobile-first web prototype to confirming a demo booking and managing saved passes.

---

## 1. End-to-End Flow Diagram

```mermaid
flowchart TD
    A["App Launch -> Home Screen (/)"] --> B{"How does the user browse?"}
    B -->|"Tap Area Chip"| B1["CityPickerModal -> Filter by Hyderabad Area"]
    B -->|"Type in Search Bar / Pick Category"| B2["Live Filter Featured & Upcoming Events"]
    B -->|"Tap Explore Tab / See All"| C["Explore Screen (/explore)"]
    B -->|"Tap Event Card"| D["Event Details Screen (/events/:id)"]

    C -->|"Search + Category + Area + Sort + Saved Toggle"| C1["Filtered Event Grid"]
    C1 -->|"Tap Event Card"| D

    D -->|"Tap Heart / Share"| D1["Save to Wishlist (localStorage) / Copy Link"]
    D -->|"Tap 'Book Tickets'"| E["Ticket Selection Screen (/events/:id/tickets)"]

    E -->|"Adjust Tier Quantities (+/-) & Attendee Info"| E1["Live Subtotal + 5% Demo Fee + Total"]
    E1 -->|"Tap 'Confirm Demo Booking'"| F["Save Booking Record to localStorage"]
    F --> G["Booking Confirmation Screen (/booking-confirmation/:bookingId)"]

    G -->|"Tap 'Copy Reference'"| G1["Copies EVT-26-XXXXXX + Toast"]
    G -->|"Tap 'View My Bookings' or Bottom Nav Bookings"| H["My Bookings Screen (/bookings)"]
    G -->|"Tap 'Back to Home'"| A

    H -->|"Tap Event Title / View Event Details"| D
    H -->|"Tap 'View Pass'"| G
    H -->|"Tap 'Cancel Demo'"| H1["Remove Booking from localStorage"]

    A -->|"Tap Profile Tab"| I["Profile Screen (/profile)"]
    I -->|"Edit Name / Email / City"| I1["Persist Profile in localStorage"]
    I -->|"Toggle Demo Alerts / Reset Demo Data"| I2["Update Preferences / Reset Storage"]
```

---

## 2. Screen-by-Screen User Journey

### Step 1: Landing on Home (`/`)
- **Entry State:** User lands on the **Home** screen framed with a dark navy canvas (`#070B16`) and vibrant purple highlights (`#7C3AED` / `#A855F7`).
- **Welcome Hero:** Displays a personalized greeting (`Hello, <FirstName>`) pulled from the profile stored in `localStorage`, an interactive **Hyderabad Area Picker** chip (`All Hyderabad` by default), and a live **Search Bar**.
- **Category Discovery:** Horizontal scrollable category pills (`All`, `Music`, `Tech`, `Art`, `Food`, `Sports`, `Cinema`) immediately filter the Featured and Upcoming sections.
- **Featured & Upcoming Sections:**
  - **Featured Events** render in a touch-friendly horizontal snap carousel on mobile (`390px`) and a 2-column grid on desktop.
  - **Upcoming Events** list chronological events with date badges, venue, attendee counts, and starting prices.

### Step 2: Filtering & Discovery on Explore (`/explore`)
- **Navigation:** Tapping **Explore** in the mobile bottom navigation bar (or **See all** links on Home) opens `/explore`.
- **Interactive Controls:**
  - Instant keyword search synced with URL query parameters (`?q=...`).
  - Category tabs synced with `?category=...`.
  - Area dropdown (`All Hyderabad`, `Madhapur`, `Raidurg`, `Gachibowli`, `Banjara Hills`, `Necklace Road`, `HITEC City`).
  - Sort dropdown (`Soonest Date`, `Price: Low to High`, `Most Popular`).
  - **Saved** toggle pill (`?saved=true`) to view wishlisted events.
- **Empty State Recovery:** If no events match the combined filters, an empty state prompts the user with a one-tap **Reset All Filters** button.

### Step 3: Reviewing Event Details (`/events/:id`)
- **Entry:** Clicking any Featured or Upcoming event card navigates to `/events/:id`.
- **Visual & Informational Hierarchy:**
  - Full-width hero image with **Back**, **Share**, and **Save/Wishlist** action buttons.
  - Category badge and live going count.
  - Structured tiles for **Date & Time**, **Venue & Area (Hyderabad, Telangana)**, and **Sample Event Host**.
  - Full event description and **Experience Highlights** checklist.
- **Conversion CTA:** The booking panel displays all ticket tier prices and a primary **"Book Tickets"** button leading to ticket selection.

### Step 4: Ticket Selection & Live Pricing (`/events/:id/tickets`)
- **Context Header:** Shows a compact thumbnail, title, date, and venue so the user retains context while choosing tickets.
- **Prototype Transparency Banner:** Clearly states that this is an interactive UI/UX demo and no real payment occurs.
- **Tier Selection & Quantity Steppers:**
  - Each event offers 2–3 distinct tiers (e.g., *General Admission*, *VIP Deck Pass*, *Backstage Collective*).
  - Accessible `-` and `+` stepper buttons let users choose between `0` and `6` tickets per tier (capped by demo availability).
- **Attendee Details:** Pre-filled with the user's profile name and email (editable before confirmation).
- **Real-Time Price Calculation:**
  - Line-item breakdown per selected tier.
  - Live `Subtotal`, `Demo Platform Fee (5%)`, and `Estimated Total`.
- **Validation & Persistence:** Clicking **"Confirm Demo Booking"** validates at least 1 ticket and non-empty attendee fields, generates a unique booking reference (`EVT-26-XXXXXX`), saves the booking to `localStorage`, adds a confirmation notification, and routes to Confirmation.

### Step 5: Booking Confirmation (`/booking-confirmation/:bookingId`)
- **Success Feedback:** Displays a celebratory confirmation header explicitly labeled **Demo Reservation Confirmed**.
- **Digital Pass Card:**
  - Event cover header, unique **Booking Reference** with one-tap **Copy** button, date/time, venue, attendee name, itemized ticket list, and total.
  - Perforated ticket divider with a decorative demo QR check-in SVG code.
- **Next Actions:** Direct CTAs to **View My Bookings** (`/bookings`) or **Back to Home** (`/`).

### Step 6: Managing Reservations in My Bookings (`/bookings`)
- **Persistence Across Reloads:** Reads saved demo bookings directly from `localStorage`.
- **Card Actions:**
  - **View Event Details:** Clicking the event thumbnail, title, or **View Event Details** link returns to `/events/:id`.
  - **View Pass:** Reopens the full digital pass at `/booking-confirmation/:bookingId`.
  - **Cancel Demo:** Removes the reservation from `localStorage` and updates the badge counter in the bottom/top navigation bar.
- **Empty State:** When no bookings are saved, guides the user directly to **Explore Events**.

### Step 7: Personalizing Profile & Demo Controls (`/profile`)
- **User Summary:** Shows initials avatar, member badge, name, email, preferred city, plus live stat cards linking to **Demo Bookings** and **Saved Events**.
- **Edit Profile:** Inline form updates name, email, and preferred city across the entire app (Home greeting, Home city filter, and Ticket Selection attendee defaults).
- **Prototype Controls:** Toggle simulated event alerts or tap **Reset** to restore clean initial demo state.

---

## 3. Navigation & Responsive Behavior
- **Mobile (`< 768px`, designed for `390px`):** Sticky compact top header with brand mark & notifications button + fixed glassmorphic **Bottom Navigation Bar** (`Home`, `Explore`, `Bookings` with live badge, `Profile`) with `44px+` touch targets and safe-area inset padding.
- **Tablet & Desktop (`>= 768px`):** Top navigation bar expands to show inline links, horizontal carousels expand into multi-column grids, and detail/checkout screens switch to a two-column layout with a sticky order summary.
