# 05 — Design System Specification

> **Source of Truth:** Every token, font family, spacing step, and component documented below matches the implemented stylesheets in `src/styles/tokens.css`, `src/styles/base.css`, `src/styles/ui.css`, and `src/components/`.

## 1. Visual Direction

SharePlate uses a calm, trustworthy, food-conscious editorial palette anchored by **warm cream surfaces** (`#FAF7F0`), **deep forest green** (`#1B4332`) for primary identity and actions, **sage green** (`#52796F` / `#EDF2EF`) for secondary structure, and **soft orange** (`#E76F51`) reserved for time-sensitive pickup windows, active transit states, focus rings, and validation alerts.

---

## 2. Color Tokens (`src/styles/tokens.css`)

### Tier 1 — Palette Literals

| Token | Hex Value | Role in UI |
| :--- | :--- | :--- |
| `--color-forest-950` | `#0f241b` | Modal backdrop base tint (`rgb(15 36 27 / 0.52)`) |
| `--color-forest-900` | `#143225` | High-contrast display headings, dark summary card |
| `--color-forest-800` | `#1b4332` | Primary brand fill, active tabs, primary CTA buttons |
| `--color-forest-700` | `#2d6a4f` | Primary button hover state |
| `--color-sage-600` | `#406357` | Secondary card subtitles, donor/owner attribution |
| `--color-sage-500` | `#52796f` | Metadata icons, chart accents |
| `--color-sage-300` | `#b7c9c0` | Strong input borders, subtle dark-card kickers |
| `--color-sage-200` | `#d8e2dc` | Standard card dividers and borders |
| `--color-sage-100` | `#edf2ef` | Soft sage pill backgrounds, table headers, hero gradient tint |
| `--color-cream-50` | `#fdfcf9` | Nested donation/task card background |
| `--color-cream-100` | `#faf7f0` | Primary page canvas (`--bg-canvas`) |
| `--color-cream-200` | `#f2ece0` | Muted surface bands (`--bg-surface-muted`), footer, tab tracks |
| `--color-orange-600` | `#c85337` | Accent text, error text, accent hover state |
| `--color-orange-500` | `#e76f51` | Focus ring, accent CTA button, urgency indicator |
| `--color-orange-300` | `#f4a261` | Active navigation underline, dark-card audience highlight |
| `--color-orange-100` | `#fdece6` | Soft orange pill background, error banner & danger button fill |
| `--color-ink-900` | `#18241e` | Primary body copy (`--text-primary`) |
| `--color-ink-700` | `#33433b` | Secondary body copy (`--text-secondary`) |
| `--color-ink-600` | `#4a5b52` | Muted helper text and timestamps (`--text-muted`) |
| `--color-white` | `#ffffff` | Elevated surface panels and form inputs (`--bg-surface`) |

### Tier 2 — Semantic Surface & Text Tokens

| Token | Maps To | Usage |
| :--- | :--- | :--- |
| `--bg-canvas` | `--color-cream-100` | Document and application background |
| `--bg-surface` | `--color-white` | Panels, dialogs, stat cards, inputs |
| `--bg-surface-muted` | `--color-cream-200` | Footer, tab container, code chips |
| `--bg-surface-sage` | `--color-sage-100` | Sage pills, table headers, handoff notes |
| `--bg-brand` / `--bg-brand-hover` | `--color-forest-800` / `--color-forest-700` | Primary buttons and active navigation states |
| `--bg-accent-soft` | `--color-orange-100` | Soft urgency & error callouts |
| `--border-subtle` / `--border-strong` | `--color-sage-200` / `--color-sage-300` | Panel edges and input boundaries |
| `--focus-ring` | `--color-orange-500` | Keyboard `:focus-visible` indicator |

---

## 3. Typography (`index.html`, `tokens.css`, `base.css`)

- **Display Font (`--font-display`):** `'Fraunces', Georgia, 'Times New Roman', serif` — provides warm editorial character on `<h1>`–`<h3>` titles, brand wordmark, and KPI figures.
- **Body & UI Font (`--font-sans`):** `'Plus Jakarta Sans', system-ui, -apple-system, 'Segoe UI', sans-serif` — clean geometric legibility at metadata, form label, and table sizes (`line-height: 1.6`).

| Token | Value | Usage |
| :--- | :--- | :--- |
| `--text-h1` | `clamp(2rem, 1.45rem + 2.4vw, 3.125rem)` | Landing hero `<h1>` |
| `--text-h2` | `clamp(1.375rem, 1.1rem + 1.2vw, 1.875rem)` | Section headings & workspace headers |
| `--text-xl` | `1.35rem` | Panel & role card titles |
| `--text-lg` | `1.125rem` | Hero lead, donation & task card titles |
| `--text-base` | `1rem` | Body copy & form control minimum (`max(1rem, 1em)`) |
| `--text-sm` | `0.875rem` | Buttons, nav links, descriptions, table cells |
| `--text-xs` | `0.75rem` | Eyebrows, status pills, hints, timestamps |

---

## 4. Spacing, Radii, Elevation & Layout Tokens

- **Spacing Scale (`4px` base):** `--space-1` (`0.25rem`), `--space-2` (`0.5rem`), `--space-3` (`0.75rem`), `--space-4` (`1rem`), `--space-5` (`1.5rem`), `--space-6` (`2rem`), `--space-7` (`3rem`), `--space-8` (`4rem`).
- **Border Radii:** `--radius-sm` (`0.5rem`), `--radius-md` (`0.875rem`), `--radius-lg` (`1.25rem`), `--radius-pill` (`9999px`).
- **Elevation:** Subtle forest-tinted shadows (`--shadow-xs`, `--shadow-sm`, `--shadow-md`) paired with crisp `1px` sage borders rather than heavy drop shadows.
- **Shell Geometry:** `--container-max: 76rem`, `--header-height: 4.5rem`, `--transition-fast: 160ms cubic-bezier(0.22, 1, 0.36, 1)`.

---

## 5. Component Library Inventory (`src/components/`)

| Component | Purpose | Key Props / Variants |
| :--- | :--- | :--- |
| `AppShell` | Semantic grid shell (`100dvh`) with skip link, sticky `Header`, `<main>`, `Footer` | Wraps `AppRoutes` |
| `Header` | Responsive `<nav>` (inline pills on desktop, toggle menu + `Escape` close on mobile) + live `Available` count pill | Reads `donations` via `useSharePlate()` |
| `BrandMark` | Custom SharePlate SVG plate/leaf emblem (`public/favicon.svg` match) | `size` (default `38`) |
| `StatusPill` | Semantic status and category badge | `tone`: `forest`, `sage`, `orange`, `neutral` |
| `StatCard` | Role KPI metric tile with icon, value, and hint | `label`, `value`, `hint`, `icon`, `tone` |
| `FeedbackBanner` | Accessible status/error announcement (`role="status"` / `role="alert"`) | `feedback` (`{ type, message }`), `onDismiss` |
| `EmptyState` | Centered dashed card for empty lists or zero-match filters | `icon`, `title`, `description`, `actionLabel`, `onAction` |
| `DonationForm` | Validated 7-field Create/Edit form (`blur` + `submit` checks, focus on first invalid field) | `initialDonation`, `donorName`, `onSubmit`, `onCancel` |
| `DonationDetailDialog` | Native `<dialog>` modal via `.showModal()` displaying full donation & handoff metadata | `donation`, `onClose`, `primaryActionLabel`, `onPrimaryAction` |
| `AdminCharts` | Pure CSS/HTML data visualizations (`Pipeline Distribution` stacked bar & `Surplus by Food Category` bars) | `donations` |

---

## 6. Responsive & Accessibility Decisions

1. **Logical CSS Properties & Dynamic Viewport:** Layout rules use `inline-size`, `block-size`, `margin-inline`, `padding-block`, and `min-block-size: 100dvh` to avoid mobile browser chrome overflow.
2. **Non-Color State Indicators:** Active navigation links combine background contrast with an underline indicator; `FeedbackBanner` pairs icons with text; `StatusPill` pairs clear text labels with color tones.
3. **Keyboard & Focus Management:** Includes `.skip-link`, `2px solid var(--focus-ring)` `:focus-visible` outlines, `tabIndex={0}` scrollable `.table-region` landmarks, native `<dialog>` focus trapping, and `@media (prefers-reduced-motion: reduce)` animation suppression.
4. **Touch-Friendly Controls & iOS Input Safety:** Buttons and controls enforce `min-block-size: 2.75rem` (`44px`), and form inputs specify `font-size: max(1rem, 1em)` to avoid unwanted mobile browser zoom.
