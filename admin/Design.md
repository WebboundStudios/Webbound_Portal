# Design.md

# Webbound Management - Admin Dashboard Design System

---

# Purpose

This document establishes the comprehensive visual language, ergonomic principles, and UI/UX design specifications for the **Webbound Admin Dashboard**.

The Admin Dashboard is an operational power tool engineered for speed, density, clarity, and precision. It combines the aesthetic elegance of **Linear**, the data density of **Stripe Dashboard**, the developer precision of **Vercel**, and the keyboard-first speed of **Raycast**.

---

# Design Philosophy

The Admin interface is guided by five foundational tenets:

1. **High Information Density**: Maximize visible high-value information without visual clutter. Use compact tables, condensed list views, and collapsible side panels.
2. **Keyboard-First Ergonomics**: Provide global command palette navigation (`⌘K`), quick-action shortcuts (e.g., `E` to edit, `S` to change status, `A` to assign), and instant search.
3. **Operational Clarity**: Use clear, unmistakable status color codes (Healthy, Degraded, Critical, Pending, Resolved) to facilitate immediate situational awareness.
4. **Zero-Latency Feel**: Implement optimistic UI updates, subtle micro-transitions, skeleton states, and instantaneous filter response.
5. **Purposeful Aesthetics**: A sleek, dark-mode-first aesthetic with deep grays, crisp borders, subtle glows, and deliberate accent highlights.

---

# Design Inspiration

- **Linear**: Fluid keyboard shortcuts, issue triage flows, split-pane views, status badge aesthetics.
- **Stripe Dashboard**: High-density financial data tables, robust filter bars, metadata inspectors, drawer side-sheets.
- **Vercel**: Crisp dark surfaces, monospace deployment telemetry, clean card metrics, minimalist borders.
- **Raycast**: Lightning-fast command bar, action menus, keyboard navigation badges.

---

# Theme & Color System

The Admin Dashboard is built on a **Deep Obsidian Dark Mode** color palette.

## Base Color Tokens

```css
/* Backgrounds & Surfaces */
--admin-bg: #090A0F;              /* Deep Canvas Background */
--admin-surface-1: #11131A;       /* Sidebar, Topbar, Base Cards */
--admin-surface-2: #181B24;       /* Table Headers, Nested Containers, Inputs */
--admin-surface-3: #202430;       /* Hover States, Popovers, Dropdowns */
--admin-surface-hover: #262B3A;   /* Active Selection, Row Highlight */

/* Borders & Separators */
--admin-border-subtle: #1E222D;   /* Card Borders, Subtle Dividers */
--admin-border-strong: #2D3342;   /* Active Input Borders, Modals */
--admin-border-focus: #6366F1;    /* Primary Focus Ring */

/* Typography */
--admin-text-primary: #F8FAFC;    /* High-contrast Titles, Values, Metrics */
--admin-text-secondary: #94A3B8;  /* Subtitles, Table Headers, Labels */
--admin-text-muted: #64748B;      /* Timestamps, Disabled Text, Hints */
--admin-text-inverse: #090A0F;    /* Text on Bright Accents */
```

## Operational Accent & Status Tokens

```css
/* Brand Primary (Indigo/Violet) */
--admin-primary: #6366F1;
--admin-primary-hover: #4F46E5;
--admin-primary-subtle: rgba(99, 102, 241, 0.12);

/* Success / Healthy (Emerald) */
--admin-success: #10B981;
--admin-success-subtle: rgba(16, 185, 129, 0.12);

/* Warning / In Progress / Pending (Amber) */
--admin-warning: #F59E0B;
--admin-warning-subtle: rgba(245, 158, 11, 0.12);

/* Danger / Critical / Outage (Rose) */
--admin-danger: #F43F5E;
--admin-danger-subtle: rgba(244, 63, 94, 0.12);

/* Information / Neutral (Sky) */
--admin-info: #0EA5E9;
--admin-info-subtle: rgba(14, 165, 233, 0.12);
```

---

# Typography

- **Primary Font**: `Inter` (Variable, high legibility for UI labels and body text).
- **Numbers / Metrics**: `Inter` with `font-feature-settings: 'tnum' 1` (tabular figures for aligned financials, metrics, and percentages).
- **Monospace Font**: `JetBrains Mono` or `Geist Mono` (for Slugs, URLs, Ticket IDs, JSON payloads, DNS records, API keys).

## Scale
- **Display / Metric**: `32px` / `36px` Line Height — Bold (`700`)
- **Page Title**: `20px` / `26px` — Semi-Bold (`600`)
- **Section Heading**: `15px` / `20px` — Semi-Bold (`600`)
- **Body / Table Cell**: `13px` / `18px` — Regular (`400`) / Medium (`500`)
- **Label / Microcopy / Badge**: `11px` / `14px` — Medium (`500`) / Semi-Bold (`600`)
- **Code / Monospace**: `12px` / `16px` — Regular (`400`)

---

# Layout Architecture

```
┌──────────────────────────────────────────────────────────────────────────────────┐
│ Top Navigation Bar: Breadcrumbs | Command Palette ⌘K | Alerts | Quick Add | Admin Profile │
├─────────────┬────────────────────────────────────────────────────────────────────┤
│ Sidebar     │ Page Header: Title, Global Filters, Primary Actions                │
│ (Collapsible├────────────────────────────────────────────────────────────────────┤
│ 64px/240px) │ Main Content Area:                                                 │
│             │ ┌──────────────────────┐  ┌──────────────────────────────────────┐ │
│ Navigation  │ │ KPI Metric Cards     │  │ Real-time Activity / Mini-Chart      │ │
│ Groups:     │ └──────────────────────┘  └──────────────────────────────────────┘ │
│ • Core      │ ┌────────────────────────────────────────────────────────────────┐ │
│ • Clients   │ │ Data Table: Multi-Column Filter | Sort | Search | Bulk Actions │ │
│ • Support   │ │ ────────────────────────────────────────────────────────────── │ │
│ • CMS       │ │ Row 1: Org Name | Website | Health | Plan | Status | [...]     │ │
│ • Ops       │ │ Row 2: Org Name | Website | Health | Plan | Status | [...]     │ │
│ • System    │ └────────────────────────────────────────────────────────────────┘ │
└─────────────┴────────────────────────────────────────────────────────────────────┘
```

---

# Core Administrative Components

## 1. Global Command Palette (`⌘K` / `Ctrl+K`)
- Instant keyboard search across Organizations, Websites, Tickets, Guides, Invoices, and Admin Actions.
- Fast fuzzy matching with action shortcuts (e.g., `> Create New Org`, `> Toggle Feature`, `> Triage Tickets`).

## 2. High-Density Multi-Filter Data Tables
- Sticky column headers.
- Multi-dimensional filtering (Status, Tier, Health, Assigned Agent, Date Range).
- Inline search with immediate query debouncing.
- Floating Bulk Action Toolbar (appears when 1 or more rows are selected: "Assign To", "Update Status", "Export CSV", "Delete").
- Row click opens Inspector Slide-out Sheet without losing filter state.

## 3. Slide-Out Inspector Sheets (Drawers)
- Opens from the right edge (`480px` or `640px` width).
- Allows fast inspection and editing of Organizations, Websites, and Tickets without full-page reloads.
- Includes quick-action footer: Save Changes, View Full Page, Copy ID, Archive.

## 4. Status Badges & Pill Indicators
- Semantic pill badges with micro-dot indicator:
  - `🟢 Healthy` / `🟢 Active` / `🟢 Paid`
  - `🟡 In Progress` / `🟡 Pending Client` / `🟡 Due Soon`
  - `🔴 Critical` / `🔴 Suspended` / `🔴 Overdue`
  - `⚪ Draft` / `⚪ Closed` / `⚪ Archived`

## 5. Metric Cards with Sparklines & Deltas
- Compact KPI cards showing total values (e.g., "Total Active Orgs: 142", "Open Tickets: 8", "Uptime: 99.98%").
- Sparkline trend visualizations for 30-day trajectory.
- Percentage delta badges (`+12.4% vs last month`).

## 6. Feature Registry Toggle Matrix
- Visual grid of all platform features (`Blog`, `Portfolio`, `Gallery`, `Booking`, etc.) with instant on/off switches.
- Expandable config drawer for each feature (e.g., custom slug, CMS binding, limits).

## 7. Ticket Split-Pane Triage Workspace
- Left pane (`320px`): Filterable ticket list sorted by urgency.
- Center/Right pane (Fluid): Active ticket thread, client details card, internal team notes tab, and status action bar.

---

# Spacing & Grid System

- Strict **4px / 8px Baseline Grid**:
  - `4px` (`p-1`): Inner icon gaps, micro badges.
  - `8px` (`p-2`): Compact table cell vertical padding, button spacing.
  - `12px` (`p-3`): Card padding, input padding.
  - `16px` (`p-4`): Standard section gaps, modal content padding.
  - `24px` (`p-6`): Page gutter, major grid column gaps.

---

# Border Radius Scale

- **Inputs, Badges, Micro-Buttons**: `6px` (`rounded-md`)
- **Cards, Drawers, Dialog Modals**: `8px` (`rounded-lg`)
- **Pill Badges, Avatars**: `9999px` (`rounded-full`)

---

# Micro-Interactions & Animation Rules

- **Hover Transitions**: `150ms cubic-bezier(0.16, 1, 0.3, 1)` (snappy, tactile response).
- **Slide-Out Drawers**: `200ms ease-out` entrance from right.
- **Modal Dialogs**: Scale-up from `0.98` to `1.0` with backdrop blur (`backdrop-blur-sm`).
- **Skeleton Shimmer**: Subtle linear gradient pulse for data loading states.
- Avoid slow or decorative animations that impede daily operational speed.

---

# Keyboard Navigation Map

| Shortcut | Action |
|---|---|
| `⌘ + K` / `Ctrl + K` | Open Global Command Palette |
| `/` | Focus primary table search |
| `J` / `K` or `↓` / `↑` | Navigate table rows / ticket list |
| `Enter` / `Space` | Open selected row inspector |
| `Esc` | Close modal / sheet / clear search |
| `⌘ + S` / `Ctrl + S` | Save current form / sheet |
| `⌘ + B` / `Ctrl + B` | Toggle sidebar collapse |
| `N` | Open Create New modal (Org / Ticket / Guide) |

---

# Responsive Specifications

While the Admin Dashboard is primarily used on **Desktop (1280px+)** and **Laptops (1024px+)**, it remains fully responsive:

- **Desktop (1440px+)**: Multi-column layout with expanded sidebar, KPI grids, and side-by-side inspection panes.
- **Laptop (1024px - 1439px)**: Collapsible icon-only sidebar (64px) to maximize table workspace.
- **Tablet (768px - 1023px)**: Tables adapt with horizontal scroll or card transformations; inspector sheets expand to 80% screen width.
- **Mobile (320px - 767px)**: Collapsible hamburger drawer; tables display high-priority columns with card drill-down; emergency alert and ticket status actions remain one-tap accessible.
