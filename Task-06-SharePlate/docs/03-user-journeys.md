# 03 — User Journeys & Donation Lifecycle

> **Prototype & Persistence Notice:** These user journeys document the **implemented client-side workflows** in SharePlate. State is shared across all four role views via `SharePlateContext` and persisted locally in browser `localStorage` (`shareplate_platform_state_v2`). No backend server, real authentication, or live GPS tracking is used.

## 1. End-to-End Donation Status Lifecycle

```text
[Available] ---> [Assigned] (auto-matched if an Active volunteer is available)
     |                |
     |                +---> [Picked Up] ---> [Delivered]
     |
     +---> [Accepted] (if no Active volunteer was matched on NGO claim)
     |          |
     |          +---> [Assigned] (claimed by Volunteer or assigned by Admin)
     |
     +---> [Cancelled] (cancelled by Donor while Available, or by Admin before Delivered)
```

### Status Transition Rules (As Implemented in `SharePlateContext.jsx`)

| Transition | Triggering Role | Guardrail / Behavior |
| :--- | :--- | :--- |
| `New` -> `Available` | Food Donor | Validated 7-field form; area derived from pickup address via `deriveAreaFromAddress()` |
| `Available` -> `Available` (Edit) | Food Donor | Allowed only while status is `Available`; updates fields and logs activity |
| `Available` -> `Cancelled` | Food Donor | Allowed only while status is `Available`; removes listing from NGO discovery |
| `Available` -> `Assigned` or `Accepted` | NGO Partner | Requires a `Verified` NGO; auto-assigns an `Active` volunteer matching `locationArea` (or first `Active` volunteer), otherwise sets `Accepted` |
| `Accepted` -> `Assigned` | Volunteer / Admin | Volunteer clicks **Accept Pickup Task** (must be `Active`) or Admin assigns from dropdown |
| `Assigned` -> `Picked Up` | Volunteer | Volunteer clicks **Mark Picked Up** on active task card |
| `Picked Up` -> `Delivered` | Volunteer | Volunteer clicks **Mark Delivered**; increments volunteer `completedCount` and updates all dashboards |
| `Active / Available` -> `Cancelled` | Administrator | Allowed for any record not already `Delivered` or `Cancelled` |

---

## 2. Role-by-Role End-to-End Journeys

### Journey 1 — Food Donor (`/donor`)

| Stage | User Action | System / UI Response | Edge & Error Handling |
| :--- | :--- | :--- | :--- |
| **1. Enter Workspace** | Navigates to `/donor` and selects active donor kitchen from `Active Donor` selector | Displays 4 donor KPI cards (`Total Listed`, `Available Now`, `Pickup In Progress`, `Delivered`) and recent listings | Empty state (`EmptyState`) shown if selected donor has 0 listings, with **Create Food Donation** CTA |
| **2. Create Listing** | Opens **Create Donation** tab and fills food name, category, quantity, prep time, expiry time, pickup address, and description | Validates on `blur` and `submit` (`validateDonationForm`); focuses first invalid field if errors exist | Shows field-level errors (e.g., expiry time earlier than prep time, incomplete address) |
| **3. Publish & Confirm** | Submits valid form | Creates record with `Available` status, persists to `localStorage`, logs Donor activity, switches to **My Donations**, shows `FeedbackBanner` | New listing immediately appears in `/ngo` Browse Available and `/admin` metrics |
| **4. Track / Edit / Cancel** | Filters **My Donations** by donor scope or status pill; clicks **Details**, **Edit**, or **Cancel** | **Edit** opens pre-filled form (`key={editingDonation.id}`); **Cancel** sets status to `Cancelled` | Edit/Cancel controls are omitted once an NGO claims the donation |

### Journey 2 — NGO Partner (`/ngo`)

| Stage | User Action | System / UI Response | Edge & Error Handling |
| :--- | :--- | :--- | :--- |
| **1. Select Organization** | Navigates to `/ngo` and selects active NGO in `Active NGO` switcher | Updates KPI strip (`Available Listings`, `Accepted by NGO`, `In Transit / Assigned`, `Received`) | Paused NGOs cannot accept listings; displays clear error `FeedbackBanner` if attempted |
| **2. Discover & Filter** | Enters search text, selects Category, or selects Location Area inside `<search>` bar | Filters `Available` listings in real time showing remaining window badge (`formatTimeRemaining`) | Displays `EmptyState` with **Clear Filters** button when no listings match |
| **3. Inspect Details** | Clicks **View Details** on any card | Opens native `<dialog>` modal (`DonationDetailDialog`) with full description, prep/expiry timestamps, and pickup address | Esc or close button dismisses dialog cleanly |
| **4. Accept & Track** | Clicks **Accept Donation** (on card or inside modal) | Transitions status to `Assigned` (or `Accepted`), increments NGO `totalAccepted`, logs activity, updates **Accepted Donations** tab | Switches to **Accepted Donations** to monitor assigned volunteer and live status (`Accepted`, `Assigned`, `Picked Up`, `Delivered`) |

### Journey 3 — Volunteer Courier (`/volunteer`)

| Stage | User Action | System / UI Response | Edge & Error Handling |
| :--- | :--- | :--- | :--- |
| **1. Review Queue** | Navigates to `/volunteer` and selects active volunteer profile | Displays 4 KPIs (`Assigned to You`, `Picked Up`, `Open to Claim`, `Completed`) and task cards | Toggle between active volunteer's tasks and `All Active Tasks` |
| **2. Claim Open Task** | Clicks **Accept Pickup Task** on an `Accepted` item needing a courier | Moves task into `Assigned` under selected volunteer and records activity | Offline volunteers are blocked with an error `FeedbackBanner` prompting switch to an Active courier |
| **3. Execute Pickup & Delivery** | Inspects `Pickup From` (Donor) and `Deliver To` (NGO) route box; clicks **Mark Picked Up**, then **Mark Delivered** | Advances 3-step visual progress tracker (`Assigned` -> `Picked Up` -> `Delivered`), increments volunteer `completedCount` | Invalid transitions are prevented; NGO, Donor, and Admin dashboards update immediately |
| **4. Audit History** | Opens **Completed Tasks** tab | Displays responsive table of delivered food batches with timestamps | Shows `EmptyState` if volunteer has no completed tasks yet |

### Journey 4 — Administrator (`/admin`)

| Stage | User Action | System / UI Response | Edge & Error Handling |
| :--- | :--- | :--- | :--- |
| **1. Monitor Overview** | Opens `/admin` (`Overview` tab) | Shows KPI totals, **Pipeline Distribution** stacked bar, **Surplus by Food Category** bar chart, and recent activity feed | Percentages and bar widths recalculate dynamically when donations change |
| **2. Manage Donations** | Switches to `Donations` tab, searches/filters records, assigns a volunteer via inline `<select>`, or cancels an eligible record | Updates donation status/volunteer assignment, persists to `localStorage`, and appends Admin event to activity log | Cancel action disabled/omitted for already `Delivered` or `Cancelled` records |
| **3. Manage NGOs & Volunteers** | Opens `NGOs` or `Volunteers` tabs; submits onboarding form or clicks **Pause/Verify** or **Set Offline/Active** | Validates required form fields, adds new partner/courier, and toggles availability immediately | Shows inline form error message when required fields are incomplete |
| **4. Audit Activity** | Opens `Activity Log` tab | Displays chronological feed (up to 40 latest events) tagged by actor role (`Donor`, `NGO`, `Volunteer`, `Admin`) | Empty state shown if log has no entries |
