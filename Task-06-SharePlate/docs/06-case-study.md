# 06 — SharePlate UI/UX & Frontend Case Study

> **Prototype & Research Disclosure:** SharePlate is a client-side React + Vite internship project built with illustrative sample data persisted in browser `localStorage` (`shareplate_platform_state_v2`). All research framing, personas, and sample records are simulated design exercises—the application does **not** use real authentication, backend APIs, live GPS tracking, or real-world food redistribution partnerships.

## 1. Project Overview & Problem Statement

- **Project:** SharePlate — Food Donation & Redistribution Platform (`Task-06-SharePlate`, Auspify Technologies UI/UX Development Internship).
- **Problem:** Edible surplus food from restaurants, bakeries, supermarkets, and events often spoils before reaching community pantries and shelters due to short pickup windows, fragmented messaging, inconsistent handling metadata, and lack of shared visibility across donors, NGOs, and volunteers.

## 2. Project Goals

1. **Minimize Donor Listing Friction:** Allow kitchens and markets to publish structured surplus listings with validation and clear pickup deadlines.
2. **Speed Up NGO Discovery & Verification:** Let receiving organizations filter available food by category and neighborhood, inspect handling details, and claim batches cleanly.
3. **Clarify Last-Mile Volunteer Execution:** Present pickup and drop-off addresses side by side with sequential status controls (`Assigned` -> `Picked Up` -> `Delivered`).
4. **Provide Operational Oversight for Administrators:** Consolidate KPIs, visual summaries, donation/partner management, and platform activity in one workspace.
5. **Maintain Responsive Accessibility:** Deliver clean desktop, tablet, and mobile layouts using pure CSS design tokens and semantic HTML.

## 3. Research & Discovery Summary

Through qualitative desk research comparing consumer surplus-food marketplaces, peer-to-peer sharing boards, ad-hoc messaging/spreadsheet coordination, and enterprise food-bank software (documented in [01-research.md](01-research.md)), three key UX opportunities emerged:

- Replace ambiguous chat threads with a shared, finite status lifecycle.
- Reserve warm alert colors (`#E76F51`) strictly for time-sensitive expiry windows, active transit, and validation states against a calm natural canvas.
- Keep role workspaces focused while synchronizing every state change across all views.

*(No live user interviews, surveys, or external partnerships were conducted.)*

## 4. Illustrative Personas & End-to-End Journeys

Four illustrative personas ([02-personas.md](02-personas.md)) anchored the workflows ([03-user-journeys.md](03-user-journeys.md)):

- **Food Donor (Kitchen / Bakery Lead):** Publishes listings, monitors handoffs, and edits or cancels `Available` batches.
- **NGO Partner (Community Pantry Coordinator):** Searches and filters `Available` food, inspects details in a modal dialog, and accepts donations.
- **Volunteer Courier (Last-Mile Driver):** Claims open `Accepted` tasks or manages `Assigned` routes, advancing status from `Picked Up` to `Delivered`.
- **Administrator (Operations Coordinator):** Tracks KPIs, reads pipeline/category charts, assigns volunteers, onboards/toggles NGOs and volunteers, and audits activity.

## 5. Information Architecture, Wireframes & Visual Design System

- **IA & Wireframes ([04-wireframes.md](04-wireframes.md)):** Five routes (`/`, `/donor`, `/ngo`, `/volunteer`, `/admin`) inside a single sticky `AppShell` with responsive mobile menu toggle, tabbed workspace views, modal detail inspection, and container-query stacked tables (`@container (width < 620px)`).
- **Design System ([05-design-system.md](05-design-system.md)):** Built around Warm Cream (`#FAF7F0`), Deep Forest Green (`#1B4332`), Sage Green (`#52796F` / `#EDF2EF`), and Soft Orange (`#E76F51`), pairing `Fraunces` display typography with `Plus Jakarta Sans` UI copy.

## 6. Implemented Screens & Interactive Capabilities

| Route / Screen | Implemented Functionality (Verified in Source Code) |
| :--- | :--- |
| **Overview (`/`, `LandingEntryPage`)** | Hero mission banner, interactive role focus switcher (`RolePreviewContext`), live KPI snapshot (`Available Surplus`, `Active Pickups`, `Completed Deliveries`, `Active Network`), 4 role workspace cards, and 5-stage lifecycle overview. |
| **Donor (`/donor`, `DonorDashboardPage`)** | Donor kitchen switcher; 4 KPI cards; validated 7-field Create/Edit form (`DonationForm`) with `blur` + `submit` validation and focus routing; **My Donations** view with donor scope toggle, status filter pills, detail modal (`DonationDetailDialog`), and edit/cancel actions restricted to `Available` records. |
| **NGO (`/ngo`, `NgoDashboardPage`)** | Active NGO switcher; 4 KPI cards; `<search>` bar filtering `Available` listings by keyword, food category, and derived neighborhood area; detail modal; one-click **Accept Donation** (auto-assigning an `Active` volunteer when available or moving to `Accepted`); and **Accepted Donations** stacked tracking table. |
| **Volunteer (`/volunteer`, `VolunteerDashboardPage`)** | Active volunteer switcher; 4 KPI cards; `Assigned` & `Picked Up` route cards (`Pickup From` -> `Deliver To`) with 3-step visual tracker and **Mark Picked Up** / **Mark Delivered** controls; **Available Tasks Awaiting Courier** claim queue; and **Completed Tasks** table. |
| **Admin (`/admin`, `AdminDashboardPage`)** | 4 platform KPI cards; `AdminCharts` (**Pipeline Distribution** stacked bar + **Surplus by Food Category** bar chart); **Donations** table with search/status filter, inline volunteer assignment `<select>`, detail modal, and cancellation; **NGOs** & **Volunteers** directories with validated onboarding forms and status toggles; and chronological **Activity Log** (up to 40 events). |

## 7. Architecture & State Synchronization

- **Shared Store (`SharePlateContext.jsx`):** Centralizes `donations`, `ngos`, `volunteers`, `activityLog`, and active role selections (`activeDonorName`, `activeNgoId`, `activeVolunteerId`), syncing changes automatically to `localStorage` under key `shareplate_platform_state_v2`.
- **Cross-Role Updates:** Creating, editing, cancelling, accepting, claiming, picking up, delivering, or assigning a donation immediately updates KPI counts, lists, header `Available` badge count, charts, and the activity log across all routes.

## 8. Testing & Verification

| Check | Result | Scope & Notes |
| :--- | :--- | :--- |
| **Static Linting (`npm run lint`)** | **Passed** (`oxlint`: 0 warnings, 0 errors across 29 files, 104 rules) | Verified after final source edits |
| **Production Build (`npm run build`)** | **Passed** (`vite build` v8.4.1 built `dist/` in 2.37s) | Verified CSS (`39.59 kB`) and JS (`362.61 kB`) bundle generation |
| **Code & Doc Audit** | **Completed** | Verified all routes, components, validation logic, state transitions, and CSS tokens against `docs/` |
| **Manual Browser Functional Checks** | **Passed** (9 December 2026) | Completed end-to-end manual walkthrough in a local browser using illustrative sample data |

> **Automated Browser Verification Note:** Automated Chrome DevTools browser verification could not be executed because the local Chrome remote debugging connection (`DevToolsActivePort`) was unavailable. No automated browser E2E suite, automated screenshot capture, production deployment, or exhaustive multi-viewport responsive testing was run.

## 9. Manual Functional Verification

The following **manual functional checks** were completed in the local browser on **9 December 2026** using **illustrative sample data** and `localStorage` persistence:

1. Opened the SharePlate overview (`/`) and verified navigation to all four role workspaces (`/donor`, `/ngo`, `/volunteer`, `/admin`).
2. Created a donation named `"vegetable pulav"` as **Saffron Leaf Bistro**, quantity `20 boxes`, location `Hitech City, Hyderabad`.
3. Verified that the donation appeared in the NGO's **Available Donations** list (`/ngo`).
4. Verified NGO acceptance and the assigned volunteer, **Arjun Menon**.
5. Verified that the donation appeared in the **Volunteer** workspace (`/volunteer`).
6. Changed its status from `Assigned` to `Picked Up`.
7. Changed its status from `Picked Up` to `Delivered`.
8. Verified the completed delivery and corresponding activity log entry in the **Admin** workspace (`/admin`).

## 10. Outcomes, Current Limitations & Future Improvements

### Outcomes
- Delivered a cohesive, multi-role React + Vite prototype with consistent design tokens, accessible forms/modals/tables, and synchronized `localStorage` workflows without external UI or charting libraries.

### Current Limitations
- Client-side persistence (`localStorage`) only; no backend database, REST/GraphQL API, or multi-user real-time sync across devices.
- Role switching uses in-app profile selectors rather than real authentication or role-based access control.
- Illustrative locations use address text and neighborhood string matching (`deriveAreaFromAddress`) rather than geocoding or live GPS routing.
- Clearing browser storage resets data back to `INITIAL_DONATIONS`, `INITIAL_NGOS`, `INITIAL_VOLUNTEERS`, and `INITIAL_ACTIVITY_LOG`.

### Future Improvements
1. **Backend & Authentication:** Connect to a persistent API with verified organization accounts and role-based permissions.
2. **Real-Time Notifications & Expiry Alerts:** Add background window-expiry checks and push/email alerts for unclaimed perishable batches.
3. **Geolocation & Route Estimation:** Integrate map geocoding for distance-based NGO discovery and volunteer route estimation.
4. **Automated & Browser E2E Tests:** Add unit tests for `SharePlateContext` / `validateDonationForm` and Playwright or browser-based responsive viewport checks.
