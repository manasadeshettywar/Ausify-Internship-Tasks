# SharePlate — Food Donation & Redistribution Platform

> **Project Status:** Phase 2 — Functional Multi-Role Web Application (Auspify Technologies UI/UX Development Internship, Task 6).

## Product Overview

**SharePlate** is a responsive React web application connecting **food donors**, **NGOs**, **volunteer couriers**, and **administrators** to coordinate surplus edible food redistribution using shared state persisted in browser `localStorage`.

> **Prototype & Data Scope Notice:** SharePlate runs client-side in the browser using illustrative sample data and `localStorage` persistence. It does not perform real authentication, live GPS tracking, actual food pickup coordination, or backend server integration. All UX research notes and personas in `docs/` are simulated design exercises.

## Implemented Role Experiences

1. **Food Donor (`/donor`)**
   - Donation statistics overview (Total Listed, Available Now, Pickup In Progress, Delivered) for the selected donor kitchen.
   - Validated **Create / Edit Food Donation** form (`foodName`, `category`, `quantity`, `preparationTime`, `expiryTime`, `pickupAddress`, `description`).
   - **My Donations** view with status filters, detail modal inspection, and inline editing or cancellation for `Available` donations.
2. **NGO Partner (`/ngo`)**
   - NGO dashboard metrics and active NGO switcher.
   - Browse `Available` food donations with search and filters by food category and location area.
   - View full donation details in an accessible modal dialog and accept available donations.
   - Track accepted donations and delivery progress (`Accepted`, `Assigned`, `Picked Up`, `Delivered`).
3. **Volunteer Courier (`/volunteer`)**
   - Volunteer dashboard showing assigned, picked up, open-to-claim, and completed task metrics.
   - View pickup (Donor) and delivery (NGO) route cards, claim accepted tasks awaiting a courier, and advance statuses (`Assigned` → `Picked Up` → `Delivered`).
   - View completed delivery records.
4. **Administrator (`/admin`)**
   - Overview dashboard with Total, Available, Accepted Pipeline, and Completed Deliveries KPI cards.
   - Visual summaries: **Pipeline Distribution** stacked breakdown and **Surplus by Food Category** bar chart.
   - Manage donation records (search/filter, assign active volunteers, cancel eligible listings), manage NGOs (register + verify/pause), manage volunteers (onboard + toggle active/offline), and inspect the platform activity log.

## Tech Stack

- **React** (`^19.3.1`) + **React Router** (`^7.18.7`)
- **Vite** (`^8.4.0`)
- **Vanilla CSS** with layered design tokens (`src/styles/tokens.css`, `src/styles/base.css`, `src/styles/ui.css`)
- **Lucide React** icons

## Folder Structure

```text
Task-06-SharePlate/
├── docs/                  # UX research, personas, journeys, wireframes, design system, case study
├── public/                # Static public assets (favicon)
├── src/
│   ├── assets/            # Local media assets placeholder
│   ├── components/
│   │   ├── common/        # StatCard, StatusPill, FeedbackBanner, EmptyState, DonationForm, DonationDetailDialog, AdminCharts, BrandMark
│   │   └── layout/        # AppShell, Header, Footer
│   ├── context/           # SharePlateContext (localStorage store) & RolePreviewContext
│   ├── data/              # Initial sample donations, NGOs, volunteers, activity log & blueprint metadata
│   ├── hooks/             # useSharePlate, useRolePreview
│   ├── pages/             # LandingEntryPage, DonorDashboardPage, NgoDashboardPage, VolunteerDashboardPage, AdminDashboardPage
│   ├── routes/            # AppRoutes
│   ├── styles/            # tokens.css, base.css, ui.css
│   └── utils/             # Date/time formatting, status helpers & donation form validation
├── index.html
├── package.json
└── vite.config.js
```

## Development Commands

```bash
# Install dependencies
npm install

# Start local development server
npm run dev

# Build production bundle
npm run build

# Run linter
npm run lint
```

## Documentation Index

- [01 — Research](docs/01-research.md)
- [02 — Personas](docs/02-personas.md)
- [03 — User Journeys](docs/03-user-journeys.md)
- [04 — Wireframes & IA](docs/04-wireframes.md)
- [05 — Design System](docs/05-design-system.md)
- [06 — Case Study](docs/06-case-study.md)
