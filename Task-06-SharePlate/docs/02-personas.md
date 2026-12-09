# 02 — Illustrative User Personas

> **Simulation Notice:** All personas below are **fictional, illustrative design archetypes** created to guide UX flows and interface hierarchy. They do **not** represent real individuals, actual interviews, or real-world partner organizations.

## Persona Overview

| Persona | Role | Primary Workspace | Core Device Context |
| :--- | :--- | :--- | :--- |
| **Rohan Kulkarni** *(Illustrative)* | Food Donor — Kitchen / Bakery Lead | `/donor` | Tablet or desktop near kitchen counter |
| **Meera Nair** *(Illustrative)* | NGO Coordinator — Community Pantry Lead | `/ngo` | Desktop & mobile during intake hours |
| **Priya Deshmukh** *(Illustrative)* | Volunteer Courier — Last-Mile Driver | `/volunteer` | Mobile phone in transit |
| **Ananya Rao** *(Illustrative)* | Platform Administrator — Ops Coordinator | `/admin` | Desktop / laptop dashboard |

---

## 1. Food Donor — Kitchen Manager / Bakery Lead *(Illustrative Persona)*

- **Representative Archetype:** **Rohan Kulkarni**, Shift Manager at an urban restaurant or neighborhood bakery (e.g., illustrative donor profiles such as *Saffron Leaf Bistro* or *Hearth & Crumb Bakery*).
- **Context & Tech Comfort:** Uses a kitchen tablet or back-office browser during busy closing windows; comfortable with straightforward web forms, intolerant of multi-page onboarding friction.
- **Goals:**
  - Log surplus edible trays quickly before end-of-day cleanup.
  - Communicate storage temperature, allergens, and packaging clearly so food arrives safely.
  - Know immediately whether an NGO has accepted the listing and which courier is arriving, with the ability to edit or cancel before pickup is claimed.
- **Frustrations:**
  - Calling multiple contacts manually when closing the kitchen.
  - Uncertainty about whether surplus food will actually be collected before the safe window expires.
- **Key SharePlate Workflows (`/donor`):**
  - Reviewing donor KPIs (`Total Listed`, `Available Now`, `Pickup In Progress`, `Delivered`).
  - Creating and validating a listing (`foodName`, `category`, `quantity`, `preparationTime`, `expiryTime`, `pickupAddress`, `description`).
  - Tracking status updates in **My Donations** and editing or cancelling `Available` listings.

---

## 2. NGO Partner — Community Pantry & Shelter Coordinator *(Illustrative Persona)*

- **Representative Archetype:** **Meera Nair**, Intake Coordinator at a local shelter or community kitchen (e.g., illustrative NGO profiles such as *Hope Pantry Collective* or *Seva Community Kitchen*).
- **Context & Tech Comfort:** Checks available food across desktop at the pantry office and mobile while coordinating kitchen staff.
- **Goals:**
  - Scan available surplus food quickly by category (Prepared Meals, Fresh Produce, Bakery, Dairy, Packaged Dry Goods, Beverages) and neighborhood area.
  - Verify preparation time, expiry deadline, quantity, and handling requirements before committing staff capacity.
  - Track accepted donations from volunteer assignment through final delivery.
- **Frustrations:**
  - Discovering listings after the pickup window has nearly elapsed.
  - Unclear packaging notes or not knowing whether a volunteer courier has been dispatched.
- **Key SharePlate Workflows (`/ngo`):**
  - Filtering `Available` donations via `<search>` text input, category dropdown, and location area dropdown.
  - Inspecting full donation details inside the modal dialog (`DonationDetailDialog`).
  - Accepting eligible donations and tracking claimed batches in the **Accepted Donations** table.

---

## 3. Volunteer — Last-Mile Pickup Courier *(Illustrative Persona)*

- **Representative Archetype:** **Priya Deshmukh**, Evening & Weekend Community Courier using a personal two-wheeler or compact vehicle.
- **Context & Tech Comfort:** Operates primarily on a smartphone while loading crates and navigating city neighborhoods; needs large tap targets and zero visual clutter.
- **Goals:**
  - See both pickup address (Donor) and drop-off address (NGO) on a single task card.
  - Claim unassigned NGO requests when available in the neighborhood.
  - Confirm `Assigned` -> `Picked Up` -> `Delivered` milestones in one tap per step.
- **Frustrations:**
  - Switching across multiple chat threads to verify where to pick up and where to drop off.
  - Small buttons or dense tables that are difficult to read on mobile screens.
- **Key SharePlate Workflows (`/volunteer`):**
  - Monitoring task counts (`Assigned to You`, `Picked Up`, `Open to Claim`, `Completed`).
  - Claiming open `Accepted` tasks awaiting a courier.
  - Advancing active tasks sequentially (`Mark Picked Up` -> `Mark Delivered`) and reviewing **Completed Tasks**.

---

## 4. Administrator — Platform Operations Coordinator *(Illustrative Persona)*

- **Representative Archetype:** **Ananya Rao**, Operations & Safety Coordinator overseeing daily redistribution health.
- **Context & Tech Comfort:** Works from a desktop/laptop monitor, switching rapidly between summary metrics, tables, and partner records.
- **Goals:**
  - Monitor total, available, accepted-pipeline, and completed donation volumes at a glance.
  - Spot accepted donations lacking a volunteer and assign an active courier immediately.
  - Register or pause NGO partners, onboard or toggle volunteer availability, and audit platform activity.
- **Frustrations:**
  - Lacking a unified audit trail across donor, NGO, and volunteer actions.
  - Having to inspect raw records without visual status or category summaries.
- **Key SharePlate Workflows (`/admin`):**
  - Reviewing KPI cards, **Pipeline Distribution**, **Surplus by Food Category**, and **Recent Platform Activity**.
  - Searching/filtering donation records, assigning volunteers inline, or cancelling stale records.
  - Managing NGOs, Volunteers, and the full chronological **Activity Log**.
