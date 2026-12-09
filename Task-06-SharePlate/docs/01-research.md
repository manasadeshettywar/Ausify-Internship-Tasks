# 01 — UX Research & Problem Framing

> **Methodology & Simulation Disclosure:** This document presents **desk research, domain pattern analysis, and simulated UX hypotheses** prepared for the SharePlate UI/UX Development Internship project. **No live user interviews, surveys, field observations, or real-world organizational partnerships were conducted.** All pain points and opportunities below are analytical framing exercises rather than empirical study findings.

## 1. Problem Statement

Restaurants, bakeries, supermarkets, and catered event venues regularly end service periods with edible surplus food. At the same time, community pantries and shelters face daily meal planning gaps, while willing volunteers lack structured pickup assignments.

When redistribution relies on ad-hoc phone calls, group chats, or spreadsheets, three breakdowns commonly occur:

1. **Short-window spoilage:** Perishable prepared meals lose viability while donors wait for confirmation.
2. **Incomplete handoff context:** Receiving organizations lack consistent details on preparation time, packaging, storage temperature, and portion counts.
3. **Unreliable last-mile visibility:** Donors, NGOs, and volunteers cannot see a shared status from listing through pickup and drop-off.

**Design Goal:** Build a clear, role-aware web coordination interface that keeps surplus food listing fast for donors, surfaces freshness and location details clearly for NGOs, simplifies route execution for volunteers, and gives administrators end-to-end operational oversight.

## 2. Target Users

| User Role | Representative Organizations / Context | Primary Need on SharePlate |
| :--- | :--- | :--- |
| **Food Donor** | Restaurants, bakeries, neighborhood supermarkets, event caterers | Publish surplus listings quickly with clear handling notes and track pickup status |
| **NGO Partner** | Community pantries, shelters, youth hostels, food rescue kitchens | Discover available food by category and neighborhood, verify safety windows, and claim batches |
| **Volunteer Courier** | Community drivers, two-wheeler or cargo-van volunteers | View clear donor-to-NGO pickup routes, claim awaiting tasks, and update delivery milestones |
| **Administrator** | Platform safety and operations coordinators | Monitor pipeline metrics, manage NGO/volunteer directories, resolve unassigned pickups, and audit activity |

## 3. Existing Solutions & Competitor Observations (Desk Research)

The observations below are based on **qualitative desk research** of public product categories (not user testing or proprietary benchmarks):

| Solution Category | Examples / Pattern Type | Observed Strengths | Observed Gaps for SharePlate Context |
| :--- | :--- | :--- | :--- |
| **Consumer Surplus Apps** | Discounted surprise-bag marketplaces (e.g., Too Good To Go style) | Simple pickup time windows; fast merchant posting | Designed for paid consumer pickup rather than NGO bulk intake and volunteer transport |
| **Peer-to-Peer Sharing Platforms** | Neighborhood food-sharing boards (e.g., OLIO style) | Low barrier to post items; neighborhood visibility | Unstructured messaging threads; lacks multi-role NGO verification and delivery tracking |
| **Ad-Hoc Messaging & Spreadsheets** | WhatsApp broadcast groups + shared Google Sheets | Zero onboarding cost; familiar to small volunteer teams | Listings get buried in chat history; hard to tell whether food is still `Available` or already claimed |
| **Enterprise Food-Bank Portals** | Institutional logistics software | Strong inventory auditing and compliance tracking | Heavy multi-step forms unsuitable for small bakeries or mobile couriers on evening shifts |

## 4. Product Opportunity

Desk research highlights a clear opportunity between consumer surplus apps and heavy institutional tools:

- **Shared, Single-Source Lifecycle:** Replacing chat ambiguity with explicit, synchronized statuses (`Available` -> `Accepted` / `Assigned` -> `Picked Up` -> `Delivered`, plus `Cancelled`).
- **Focused Role Workspaces:** Giving each role (`/donor`, `/ngo`, `/volunteer`, `/admin`) dedicated workflows without hiding cross-role updates.
- **Urgency-First Visual Hierarchy:** Using a calm natural palette (deep forest green, sage green, warm cream) paired with soft orange strictly for time-sensitive pickup windows and active transit states.
- **Fast Mobile-Ready Handoffs:** Ensuring volunteers and NGOs can scan pickup addresses, drop-off addresses, and remaining time windows cleanly on narrow mobile screens.

## 5. Core Research Questions (Desk Framing)

1. **Listing Friction (Food Donors):** What minimum structured fields let a donor publish safely without slowing down closing-time staff? *(Implemented as 7 validated fields: food name, category, quantity, preparation time, expiry time, pickup address, and handling description.)*
2. **Trust & Freshness Verification (NGOs):** What metadata helps NGO coordinators decide quickly whether a donation matches their storage capacity and beneficiaries' dietary needs?
3. **Handoff Clarity (Volunteers):** What pickup and delivery cues reduce confusion at kitchen back-doors and shelter drop-off points?
4. **Operational Visibility (Administrators):** Which status exceptions (e.g., accepted donations still awaiting a volunteer, or stale listings) require immediate attention?

## 6. Simulated Pain Points & UX Mitigations

| Role | Hypothesized Pain Point (Simulated) | UX Mitigation Implemented in SharePlate |
| :--- | :--- | :--- |
| **Food Donor** | Posting surplus food takes too long during closing rush; unclear if an NGO claimed it | Structured 7-field donation form (`DonationForm`) with inline validation, instant status tracking, and edit/cancel controls while `Available` |
| **NGO Partner** | Unclear portion sizes or expired pickup windows cause wasted trips | Explicit preparation timestamp, live remaining-window badge (`formatTimeRemaining`), category/location filters, and modal detail view |
| **Volunteer** | Ambiguous pickup/drop-off addresses or multi-step status confusion | Two-stop route card (`Pickup From` -> `Deliver To`), open-task claim queue, and sequential status buttons (`Assigned` -> `Picked Up` -> `Delivered`) |
| **Administrator** | No single view of bottlenecks between NGO acceptance and courier pickup | KPI overview, pipeline & category charts (`AdminCharts`), inline volunteer assignment dropdown, NGO/volunteer directories, and chronological activity feed |

## 7. Pattern Benchmarking Applied to UI

- **Time-boxed urgency indicators:** Soft orange (`#E76F51`) accents reserved for expiring pickup windows, active assignments, and validation errors so forest/sage green remains calm and trustworthy.
- **Accessible touch targets:** Minimum `44px` (`2.75rem`) controls and buttons for volunteers and kitchen staff operating on mobile devices.
- **Role-scoped navigation:** Single primary navigation bar switching cleanly between Overview, Donor, NGO, Volunteer, and Admin workspaces.
