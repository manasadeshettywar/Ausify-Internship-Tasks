# 04 — Information Architecture, Low-Fidelity Wireframes & Screen Layouts

## 1. Sitemap & Route Architecture (`AppRoutes.jsx`)

| Route | Component | Navigation Access | Tabs / Sub-Views |
| :--- | :--- | :--- | :--- |
| `/` | `LandingEntryPage` | `Overview` (Header brand & nav) | Hero + Focused Role Panel, Platform Snapshot KPIs, 4 Role Workspace Cards, Lifecycle Grid |
| `/donor` | `DonorDashboardPage` | `Donor` | `Dashboard`, `Create Donation` / `Edit Donation`, `My Donations` |
| `/ngo` | `NgoDashboardPage` | `NGO` + Header `Available` pill | `Browse Available`, `Accepted Donations` |
| `/volunteer` | `VolunteerDashboardPage` | `Volunteer` | `Pickup Tasks`, `Completed Tasks` |
| `/admin` | `AdminDashboardPage` | `Admin` | `Overview`, `Donations`, `NGOs`, `Volunteers`, `Activity Log` |
| `*` | `<Navigate to="/" replace />` | Fallback redirect | Redirects unknown routes cleanly to `/` |

---

## 2. Low-Fidelity Application Shell Wireframe

### Desktop (`>= 52rem` / `832px`) vs. Mobile (`< 52rem`)

```text
DESKTOP SHELL (>= 52rem)
+-------------------------------------------------------------------------------+
| [Logo] SharePlate     ( Overview | Donor | NGO | Volunteer | Admin )  [N Avail]|
+-------------------------------------------------------------------------------+
| [Skip to main content (on focus)]                                             |
|                                                                               |
|  <main id="main-content">  (max-inline-size: 76rem, centered)                 |
|                                                                               |
+-------------------------------------------------------------------------------+
| SharePlate — Food Donation & Redistribution Platform   | Client-side notice   |
+-------------------------------------------------------------------------------+

MOBILE SHELL (< 52rem)
+-----------------------------------+
| [Logo] SharePlate         [Menu]  |
+-----------------------------------+
| (Dropdown Drawer when toggled:)   |
|  - Overview                       |
|  - Donor / NGO / Volunteer / Admin|
+-----------------------------------+
|  <main id="main-content">         |
|  Single-column stacked sections   |
+-----------------------------------+
|  Footer Title & Scope Note        |
+-----------------------------------+
```

---

## 3. Screen-Level Wireframes & Implemented Layouts

### Screen 1 — Platform Overview (`/`)

```text
+-------------------------------------------------------------------------------+
| HERO PANEL (Grid: 1.35fr | 0.95fr on >= 56rem)                                |
| [Pill: SharePlate Redistribution Network]   | [Dark Forest Summary Card]      |
| H1: Coordinating surplus edible food...     | Role Workspace   [Active Module]|
| Lead paragraph                              | Focused Role Title & Audience   |
| [Open Role Workspace ->] [Explore 4 Roles]  | Design System Swatches (4 dots) |
| Focused role: [Donor][NGO][Volunteer][Admin]|                                 |
+-------------------------------------------------------------------------------+
| PLATFORM SNAPSHOT (4-up StatCard Grid)                                        |
| [Available Surplus]  [Active Pickups]  [Completed Deliveries]  [Active Network]|
+-------------------------------------------------------------------------------+
| FOUR COORDINATED EXPERIENCES (auto-fit card grid)                             |
| [Food Donor Card]  [NGO Partner Card]  [Volunteer Courier Card]  [Admin Card] |
+-------------------------------------------------------------------------------+
| DONATION LIFECYCLE STAGES (5-step horizontal/auto-fit grid)                   |
| [01 Listed]  [02 Requested]  [03 Assigned]  [04 In Transit]  [05 Delivered]   |
+-------------------------------------------------------------------------------+
```

### Screen 2 — Food Donor Workspace (`/donor`)

```text
+-------------------------------------------------------------------------------+
| WORKSPACE HEADER                                                              |
| Title: Publish & Track Surplus Food     [Active Donor: v] [+ Create Donation] |
| Tabs: [Dashboard]  [Create Donation]  [My Donations (count)]                  |
+-------------------------------------------------------------------------------+
| FeedbackBanner (dismissible success/error status)                             |
+-------------------------------------------------------------------------------+
| TAB: Dashboard                                                                |
|  [Total Listed]   [Available Now]   [Pickup In Progress]   [Delivered]        |
|  Recent Listings Grid (up to 4 cards):                                        |
|   +-------------------------------+  +-------------------------------+        |
|   | [Category]         [Status]   |  | [Category]         [Status]   |        |
|   | Food Name                     |  | Food Name                     |        |
|   | Quantity / Expiry / Address   |  | Quantity / Expiry / Address   |        |
|   | [Details] [Edit*] [Cancel*]   |  | [Details]                     |        |
|   +-------------------------------+  +-------------------------------+        |
|   (*Edit & Cancel shown only when status === 'Available')                     |
+-------------------------------------------------------------------------------+
| TAB: Create / Edit Donation (`DonationForm`)                                  |
|  [Food Name (full width)]                                                     |
|  [Category (select)]        [Quantity (text)]                                 |
|  [Preparation Time]         [Pickup Expiry Time]                              |
|  [Pickup Address (full width)]                                                |
|  [Food Description & Handling Notes (textarea, full width)]                   |
|  [Discard Changes (when editing)]                 [Publish / Save Updates]    |
+-------------------------------------------------------------------------------+
| TAB: My Donations                                                             |
|  Scope Toggle: [Active Donor | All Donors]                                    |
|  Status Filters: [All][Available][Accepted][Assigned][Picked Up][Delivered]...|
|  Filtered Donation Cards Grid (or EmptyState with Reset Filter CTA)           |
+-------------------------------------------------------------------------------+
```

### Screen 3 — NGO Partner Workspace (`/ngo`)

```text
+-------------------------------------------------------------------------------+
| WORKSPACE HEADER                                                              |
| Title: Discover & Accept Surplus Donations          [Active NGO: v]           |
| Tabs: [Browse Available (count)]  [Accepted Donations (count)]                |
+-------------------------------------------------------------------------------+
| [Available Listings]  [Accepted by NGO]  [In Transit / Assigned]  [Received]  |
+-------------------------------------------------------------------------------+
| TAB: Browse Available                                                         |
|  <search> Filter Bar (1.5fr | 1fr | 1fr on >= 48rem):                         |
|   [Search Food or Donor...]  [Category: All v]  [Location Area: All v]        |
|  Available Cards Grid:                                                        |
|   [Category] [Time Remaining] / Title / Donor / Desc / Qty / Address / Prep   |
|   Actions: [View Details -> opens <dialog>]  [Accept Donation]                |
+-------------------------------------------------------------------------------+
| TAB: Accepted Donations                                                       |
|  Scope Toggle: [Active NGO | All NGOs]                                        |
|  Responsive Table (stacks into labeled cards below 620px container width):    |
|   Food Donation | Donor | NGO | Volunteer | Status | [Details]                |
+-------------------------------------------------------------------------------+
```

### Screen 4 — Volunteer Courier Workspace (`/volunteer`)

```text
+-------------------------------------------------------------------------------+
| WORKSPACE HEADER                                                              |
| Title: Pickup & Delivery Coordination               [Active Volunteer: v]     |
| Tabs: [Pickup Tasks (count)]  [Completed Tasks (count)]                       |
+-------------------------------------------------------------------------------+
| [Assigned to You]  [Picked Up]  [Open to Claim]  [Completed]                  |
+-------------------------------------------------------------------------------+
| TAB: Pickup Tasks                                                             |
|  1. Assigned & In-Progress Tasks (Scope: [Active Volunteer | All Active])     |
|     +-----------------------------------------------------------------------+ |
|     | [Category] [Status]   Food Name · Quantity · Courier                  | |
|     | Route Box: [Pickup From: Donor + Addr] --> [Deliver To: NGO + Addr]   | |
|     | Window ends [DateTime] ([Remaining])                                  | |
|     | Progress Tracker: (o Assigned) --- (o Picked Up) --- (o Delivered)    | |
|     | Actions: [Details]   [Mark Picked Up / Mark Delivered]                | |
|     +-----------------------------------------------------------------------+ |
|  2. Available Tasks Awaiting Courier (`Accepted` without volunteer)           |
|     Cards with Pickup/Delivery Route Box + [Details] + [Accept Pickup Task]   |
+-------------------------------------------------------------------------------+
| TAB: Completed Tasks                                                          |
|  Responsive Stacked Table: Food Batch | Donor | NGO | Volunteer | Updated     |
+-------------------------------------------------------------------------------+
```

### Screen 5 — Administrator Workspace (`/admin`)

```text
+-------------------------------------------------------------------------------+
| WORKSPACE HEADER                                                              |
| Title: Platform Operations & Oversight                                        |
| Tabs: [Overview] [Donations (n)] [NGOs (n)] [Volunteers (n)] [Activity Log]   |
+-------------------------------------------------------------------------------+
| [Total Donations]  [Available]  [Accepted Pipeline]  [Completed Deliveries]   |
+-------------------------------------------------------------------------------+
| TAB: Overview                                                                 |
|  [Pipeline Distribution Stacked Bar]  |  [Surplus by Food Category Bar Chart] |
|  [Recent Platform Activity Feed (6 latest items)]                             |
+-------------------------------------------------------------------------------+
| TAB: Donations                                                                |
|  Search + Status Filter -> Responsive Table with inline Volunteer <select>,   |
|  [View] modal trigger, and [Cancel] button for non-completed records          |
+-------------------------------------------------------------------------------+
| TAB: NGOs / Volunteers (Split 1.45fr | 0.85fr on >= 60rem)                    |
|  Left: Directory Table with [Pause/Verify] or [Set Offline/Active]            |
|  Right: Onboarding Form (`Register NGO Partner` / `Onboard Volunteer`)        |
+-------------------------------------------------------------------------------+
| TAB: Activity Log                                                             |
|  Full chronological event stream (up to 40 events) tagged by actor role       |
+-------------------------------------------------------------------------------+
```

---

## 4. Responsive Layout & Breakpoint Summary

- **Container & Table Adaptation:** `.table-region` establishes `container-type: inline-size` and switches `.data-table--stack` into stacked key-value cards via `@container (width < 620px)` using `td[data-label]::before`.
- **Viewport Breakpoints Across Stylesheets:**
  - `34rem` (`VolunteerDashboardPage.css`): Route box switches from stacked stops to horizontal `Pickup -> Deliver` row.
  - `36rem` (`DonationDetailDialog.css`): Modal metadata grid switches to 2 columns.
  - `44rem` (`DonationForm.css`, `AdminDashboardPage.css`): Forms and filter rows switch to 2 columns.
  - `48rem` (`NgoDashboardPage.css`): NGO search bar expands to 3 columns (`1.5fr 1fr 1fr`).
  - `52rem` (`Header.css`, `Footer.css`, `AppShell.css`, `ui.css`): Mobile drawer collapses into inline pill navbar; header live pill appears; workspace headers align horizontally.
  - `54rem` (`AdminCharts.css`): Charts and legends arrange in 2 columns.
  - `56rem` (`LandingEntryPage.css`): Hero splits into `1.35fr 0.95fr`.
  - `60rem` (`AdminDashboardPage.css`): NGO/Volunteer directory and onboarding form split `1.45fr 0.85fr`.
