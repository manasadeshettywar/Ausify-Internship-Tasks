# QueueWise – Hospital Appointment & Queue Management Mobile App Wireframe

**Task 01 – Mobile App Wireframe Design** | **Target Mobile Frame:** `390 × 844 px` | **Style:** Low-Fidelity Grayscale

> **Demonstration Scope Notice:** All doctor profiles, hospital names, OPD rooms, availability schedules, appointment records, queue numbers, and waiting time estimates in this project are **illustrative sample data** created solely for UI/UX wireframing. This wireframe does **not** connect to real hospital systems, live/real-time queue feeds, SMS OTP authentication services, backend APIs, or online payment gateways.

---

## 1. Project Overview

**QueueWise** is a low-fidelity, interactive mobile wireframe built with React and Vite for a hospital outpatient appointment booking and queue management application. Designed around a **390 × 844 px** mobile viewport, it demonstrates screen structure, information hierarchy, component placement, and end-to-end navigation across six core patient-facing screens.

On tablet and desktop viewports, the `390 × 844 px` mobile frame is presented alongside a flat grayscale **Wireframe Review Panel** so reviewers can either step through the interactive user flow inside the mobile frame or jump directly to any of the six screens.

---

## 2. Problem Statement

Outpatient hospital visits frequently involve fragmented scheduling, unclear doctor availability, and crowded waiting areas where patients have little visibility into how many people are ahead of them or when their turn will arrive. Without clear structural navigation between doctor discovery, slot booking, and queue status checks, patients often wait unnecessarily at clinic counters.

---

## 3. Project Objectives

- Establish a clear, low-fidelity mobile structural blueprint for outpatient appointment booking and queue visibility before visual branding or high-fidelity styling.
- Validate the end-to-end patient journey across six connected screens within a `390 × 844 px` mobile frame.
- Separate layout structure and content hierarchy from decorative styling by using strict grayscale blocks, borders, and placeholder media frames.
- Provide an interactive browser-based wireframe that can be tested natively on mobile screens and reviewed comfortably on tablet and desktop screens.

---

## 4. Target Users

- **Outpatients:** Individuals booking routine or specialist consultations who want to check doctor availability, reserve a time slot, and monitor their queue token status.
- **Family Caregivers:** Users scheduling and tracking hospital visits on behalf of family members (reflected in the booking screen's `Self` / `Family Member` selection).
- **UI/UX Reviewers & Stakeholders:** Evaluators inspecting screen flow, tap targets, form structure, and mobile layout proportions prior to high-fidelity visual design.

---

## 5. Key Features

- **Placeholder Mobile Sign-In:** Phone number input with client-side digit validation, a one-tap sample number fill helper, and expandable login assistance text.
- **Doctor & Hospital Discovery:** Live text search across sample doctors, specializations, and hospitals, paired with department category filter chips (`All`, `Cardiology`, `General`, `Orthopedics`, `Pediatrics`, `Dermatology`).
- **Doctor Availability Preview:** Dedicated detail view displaying a doctor photo placeholder, specialization, hospital/OPD room location, consultation days/hours, and typical wait placeholder.
- **Interactive Appointment Booking:** Date selection (`Today, Tue, Dec 08` through `Fri, Dec 11`), time slot grid with an unavailable/full slot state, and patient detail inputs that create a new sample appointment in local component state.
- **Queue Token & Progress Simulation:** Displays assigned queue number, current serving number, patients ahead, placeholder wait estimate, a 4-stage status strip (`Booked`, `In Queue`, `Next Up`, `Serving`), a progress bar, and a manual `Simulate Next Serving (+1)` button to test queue progression in the wireframe.
- **Appointments Management & Persistent Bottom Navigation:** Central list of upcoming sample appointments with status badges and direct `View Queue` and `Doctor Info` navigation, plus a 3-tab bottom navigation bar (`Home`, `Queue`, `Appointments`).

---

## 6. Six Wireframe Screens

### 1. Welcome / Login (`src/screens/WelcomeScreen.jsx`)
- QueueWise `[LOGO]` placeholder block and screen tag (`SCREEN 01`).
- Welcome heading and brief app purpose description.
- Patient sign-in form with phone number input, format hint, validation feedback, and `Fill sample` shortcut.
- `Continue` primary button navigating to the Home screen.
- Expandable login assistance notice with placeholder hospital desk hours.

### 2. Home (`src/screens/HomeScreen.jsx`)
- Patient greeting (`Hello, Aarav Sharma`) with `[USER]` avatar placeholder and `Sign Out` button.
- Search bar (`Search Doctors or Hospitals`) with clear control.
- Highlighted **Upcoming Appointment** preview card showing the active queue token and `Track Queue` / `All` actions.
- Horizontal department category filter chips and a list of **Featured Doctors** wireframe cards.
- Persistent bottom navigation (`Home`, `Queue`, `Appointments`).

### 3. Doctor Details (`src/screens/DoctorDetailsScreen.jsx`)
- Top app bar with `← Back` navigation to Home.
- Full-width `[DOCTOR PHOTO]` wireframe placeholder block.
- Doctor name, specialization, qualification, and sample experience summary.
- Hospital name, location, and OPD room details.
- Structured availability table (days, hours, next available slot, typical wait placeholder) and `Book Appointment` CTA button.

### 4. Appointment Booking (`src/screens/AppointmentBookingScreen.jsx`)
- Top app bar with `← Back` navigation to Doctor Details.
- Selected doctor summary card (`[DOC]` placeholder, specialization, OPD room, hospital).
- Date selector (`Today, Tue, Dec 08`, `Wed, Dec 09`, `Thu, Dec 10`, `Fri, Dec 11`).
- Time slot selector grid including a disabled full slot (`10:00 AM Full`).
- Patient details form (patient name, contact phone, and `Self` / `Family Member` selection).
- Selection summary bar and `Confirm Appointment` submit button.

### 5. Queue Tracking (`src/screens/QueueTrackingScreen.jsx`)
- Top app bar with `← List` navigation to My Appointments and optional booking confirmation notice.
- Appointment information card (booking ID, doctor, specialization, hospital, date/time, OPD room).
- Side-by-side `YOUR QUEUE NO.` and `NOW SERVING` token cards showing patients ahead.
- Estimated waiting time placeholder block (`~XX mins (Estimated)`).
- Linear progress bar (`role="progressbar"`), 4-stage indicator (`Booked`, `In Queue`, `Next Up`, `Serving`), and `Simulate Next Serving (+1)` wireframe control.

### 6. My Appointments (`src/screens/MyAppointmentsScreen.jsx`)
- Top app bar with `+ Book New` shortcut back to Home.
- List of upcoming sample appointments displaying date/time, status badge (`In Queue`, `Confirmed`, `Next Up`, `Now Serving`), doctor and hospital metadata, OPD room, and queue token summary.
- `View Queue` button (opens Queue Tracking for the selected appointment) and `Doctor Info` button (opens Doctor Details).

---

## 7. Primary User Flow

```text
[01 Welcome / Login]
        │
        │  Enter phone / Fill sample → Continue
        ▼
[02 Home] ──────────────────────────────────────────────┐
   │  │                                                 │
   │  │  Tap Featured Doctor                            │  Bottom Nav /
   │  ▼                                                 │  Track Queue
   │ [03 Doctor Details]                                │
   │     │                                              │
   │     │  Book Appointment                            │
   │     ▼                                              ▼
   │ [04 Appointment Booking] ── Confirm ──► [05 Queue Tracking]
   │                                                    ▲
   │  Bottom Nav: Appointments                          │  View Queue
   └───────────────────────────────────────► [06 My Appointments]
```

---

## 8. Wireframe Design Approach

- **Target Frame (`390 × 844 px`):** Matches standard modern mobile viewport dimensions (`--phone-width: 390px`, `--phone-height: 844px`). On mobile viewports (`<= 520px`), the frame fills the screen natively without desktop chrome. On tablet (`521px – 959px`) and desktop (`>= 960px`) viewports, the framed mobile canvas is presented alongside the `ReviewerPanel` (`src/components/layout/ReviewerPanel.jsx`) for structured review.
- **Strict Grayscale Palette:** All UI surfaces, text, borders, and active states use neutral grayscale CSS custom properties defined in `src/styles/tokens.css` (`#ffffff` to `#000000`).
- **Low-Fidelity Visual Language:**
  - Rectangular cards (`border-radius: 2px`) with `1px`–`1.5px` solid borders and dashed annotation boxes.
  - Zero gradients, zero drop shadows, zero decorative illustrations, and zero brand color accents.
  - Explicit placeholder media blocks (`WireframePlaceholder.jsx`) rendered with SVG diagonal cross-lines and bracketed tags (`[LOGO]`, `[USER]`, `[DOC]`, `[DOCTOR PHOTO]`).
  - Consistent `4px`/`8px` spacing scale (`--space-1` through `--space-8`) and clear typographic hierarchy (`Inter` / system sans paired with monospace tags for metadata and tokens).

---

## 9. Usability and Accessibility Considerations

- **Touch Target Sizing:** Interactive buttons, chips, bottom navigation items, and inputs use a minimum height of `44px` (`--touch-target: 44px`), with `16px` input font sizing to avoid mobile browser zoom on focus.
- **Semantic HTML & Form Associations:** Forms use `<form>`, `<search>`, `<fieldset>`, `<legend>`, explicit `<label htmlFor="...">` bindings, `autocomplete="tel"` / `autocomplete="name"`, and `inputMode="tel"`.
- **Keyboard & Focus Visibility:** High-contrast `:focus-visible` outlines (`2px solid #000000` with `2px` offset) are preserved across all interactive controls.
- **Assistive Technology Support:** Validation errors announce via `role="status"` and `aria-live="polite"`, toggle/selection controls expose `aria-pressed` or `aria-expanded`, active navigation tabs mark `aria-current="page"`, and the queue progress bar exposes `role="progressbar"` with `aria-valuemin`, `aria-valuemax`, and `aria-valuenow`.
- **Non-Color State Communication:** Active chips, disabled/full slots (dashed borders and strikethrough text), and status badges rely on contrast inversion, border weight, and explicit text labels rather than color cues.

---

## 10. Technology Stack

| Technology | Version / Role |
| :--- | :--- |
| **React** | `^19.3.1` — Component UI and screen state management (`WireframeContext`) |
| **React DOM** | `^19.3.1` — Browser DOM rendering |
| **Vite** | `^8.4.0` — Development server and production bundler |
| **@vitejs/plugin-react** | `^6.3.0` — React Fast Refresh and JSX transform |
| **JavaScript (ES Modules)** | Application logic, state context, and illustrative wireframe data |
| **CSS3** | Layered stylesheets (`tokens.css`, `base.css`, `layout.css`, `wireframe.css`) |
| **Oxlint** | `^1.94.0` — Static linting (`npm run lint`) |

---

## 11. Installation and Setup Instructions

### Prerequisites

- **Node.js** (v18 or newer recommended)
- **npm** (included with Node.js)

### Setup

1. Navigate into the project directory:
   ```bash
   cd Task-01-QueueWise
   ```
2. Install project dependencies:
   ```bash
   npm install
   ```

---

## 12. How to Run the Project

Start the Vite development server:

```bash
npm run dev
```

Open the local URL printed in the terminal (typically `http://localhost:5173`) in your browser:
- **Desktop / Tablet:** Review the `390 × 844 px` mobile wireframe alongside the side/stacked `ReviewerPanel`, or click **Reset Flow** to return to Screen 01.
- **Mobile Simulation:** Open browser DevTools and select a `390 × 844` mobile device viewport to inspect the wireframe edge-to-edge without desktop review chrome.

### Available Scripts

- `npm run dev` — Start the local Vite development server
- `npm run build` — Build the production bundle to `dist/`
- `npm run preview` — Preview the production build locally
- `npm run lint` — Run Oxlint static checks

---

## 13. Project Limitations

- **Illustrative Placeholder Data Only:** Doctors, hospitals, OPD rooms, appointment slots, and patient records in `src/data/wireframeData.js` are static demonstration values.
- **No Real-Time Queue Backend:** Queue numbers and waiting times do not update from a live hospital server; queue movement is demonstrated manually via the `Simulate Next Serving (+1)` wireframe button.
- **No Real OTP or Identity Verification:** The Welcome/Login screen accepts any 10+ digit phone input (or the sample fill shortcut) without sending SMS OTP codes or authenticating against a backend.
- **No Hospital System Integration or Payments:** Booking an appointment updates client-side React state in memory only (resetting on page reload) and does not integrate with hospital EHR/HMS systems or payment gateways.
- **Low-Fidelity Scope:** Visual styling is intentionally restricted to grayscale wireframe boxes, lines, and placeholders rather than production visual design.
