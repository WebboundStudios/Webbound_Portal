# Phases.md

# Webbound Management - Admin Dashboard Development Roadmap

---

# Purpose

This document defines the step-by-step phased development roadmap for the **Webbound Admin Dashboard** built with **React (JavaScript / Vite)**.

The AI must follow a strict, disciplined process: complete **one phase at a time** and wait for explicit user approval before moving to subsequent phases.

Only build features belonging to the active phase. Never skip phases or generate premature code.

---

# Development Rules

- Complete one phase before starting another.
- Keep commits and pull requests atomic and modular.
- Verify every feature against `Rules.md` and `Design.md`.
- Maintain synchronization with the shared Firebase backend and Client Dashboard data structures.
- Update `Memory.md` after completing each phase.

---

# Phase 0 — Admin Foundation & Setup

## Goal
Establish the React + JavaScript (Vite) Admin application foundation, dependencies, and shared configuration.

### Tasks
- Initialize **React 19 (JavaScript / Vite)** project inside `/admin`
- Configure `vite.config.js` with `@/*` path aliases
- Configure Tailwind CSS with Deep Obsidian color tokens from `admin/Design.md`
- Configure shadcn/ui-inspired component primitives in JSX (Buttons, Inputs, Dialogs, Sheets, Dropdowns, Tooltips, Toasts)
- Set up **React Router DOM** route structure
- Set up Framer Motion and Lucide React icons
- Configure Firebase Client initialization (`src/services/firebase.js`) connected to shared project
- Configure TanStack Query v5 provider and query client defaults
- Set up ESLint and Prettier configs

### Deliverable
A clean, compiling React + JavaScript Admin app scaffold ready for authentication.

---

# Phase 1 — Authentication & RBAC Guards

## Goal
Implement secure admin authentication with Firebase Custom Claims and Role-Based Access Control in React.

### Tasks
- Admin Login page (`/login`) with dark-mode aesthetic and branded card
- `AuthContext.jsx` and `useAuth.js` hook for centralized auth state
- Role validation & route protection component (`<ProtectedRoute allowedRoles={...} />`)
- Unauthorized access page (`/unauthorized`) and automatic redirect for non-admin tokens
- Password reset request flow (`/forgot-password`)
- Secure admin logout action

### Deliverable
Secure, role-gated administrative entry into the React dashboard.

---

# Phase 2 — Admin Shell, Navigation & Command Bar

## Goal
Build the high-density administrative layout with collapsible sidebar, top bar, and `⌘K` Command Palette.

### Tasks
- Global Admin Layout shell (`<AdminLayout />`) with 64px / 240px collapsible sidebar
- Top navigation bar with breadcrumb trail, quick-action dropdown, notifications bell, and user menu
- Global Command Palette (`⌘K` modal via `CommandPaletteContext.jsx`) with fuzzy search for fast navigation
- Executive Overview KPI Dashboard (`/`) with metric cards (Total Orgs, Active Sites, Open Tickets, Uptime)
- Recent activity stream component

### Deliverable
Fully interactive admin command shell and navigation framework.

---

# Phase 3 — Organization & Client Directory

## Goal
Build the comprehensive organization and client management module.

### Tasks
- Organization Directory table (`/organizations`) with search, plan filters, and status badges
- Create Organization Wizard (`/organizations/new` or modal) with automatic Firestore record generation
- Organization Detail Inspector (`/organizations/:orgId` & slide-out sheet)
- Client User Management (view users per org, reset password, update details)
- Organization Status Controls (Active, Suspended, Archived)
- Audit log trigger for organization mutations

### Deliverable
Complete lifecycle management for client organizations.

---

# Phase 4 — Website Management & Feature Registry Engine

## Goal
Build the website configuration manager and dynamic Feature Registry control center.

### Tasks
- Global Website Directory (`/websites`) with CMS, health, and domain filters
- Website Detail Inspector (`/websites/:websiteId`) with URLs, repo links, and hosting specs
- Feature Registry Toggle Matrix (visual grid to toggle `Blog`, `Gallery`, `Booking`, `Forms`, `E-commerce`, etc.)
- Feature configuration drawer (custom parameters per feature)
- Real-time synchronization check with Firestore `websites/{websiteId}`
- Website Credential Vault (encrypted storage for DNS, registrar, CMS tokens)

### Deliverable
Live administrative control over client website capabilities and feature sets.

---

# Phase 5 — Support Desk & Ticket Command Center

## Goal
Build the multi-tenant ticket triage and support resolution desk.

### Tasks
- Unified Ticket Inbox (`/tickets`) with multi-filtering by Status, Priority, Category, and Org
- Ticket Split-Pane Triage Workspace (`/tickets/:ticketId`)
- Public reply thread composer with markdown and attachment support
- Private Internal Team Notes system (admin-only notes)
- Ticket assignment to team members and status transition controls (`In Progress`, `Resolved`, `Closed`)
- Client post-resolution feedback review panel

### Deliverable
End-to-end support ticket triage and customer issue resolution workflow.

---

# Phase 6 — Help Center & Video Guide CMS

## Goal
Build the administrative CMS for authoring, categorizing, and publishing Help Center guides and video tutorials.

### Tasks
- Guide Management List (`/help-center`) with filter by Feature Tag and Category
- Rich Markdown Guide Editor with step-by-step blocks, screenshots, and YouTube embed preview
- Category Manager (`/help-center/categories`) with icon picker and reordering
- Feature Tag binding (link guides to specific feature keys so only relevant clients see them)
- Published / Draft state toggle and guide deletion

### Deliverable
Full CMS capability to manage knowledge base articles and video tutorials.

---

# Phase 7 — Billing, Invoices & Subscription Operations

## Goal
Manage client subscriptions, invoices, and offline payment reconciliation.

### Tasks
- Subscription Overview (`/billing`) with plan distributions, MRR metrics, and renewal countdowns
- Invoice Management Table (`/billing/invoices`) with status filters (`Paid`, `Unpaid`, `Overdue`)
- Create Invoice modal (auto-calculate amounts, add line items, upload PDF)
- Mark invoice status, record payment receipts, and add payment reconciliation notes
- Renewal alert dispatcher for accounts approaching expiry

### Deliverable
Complete administrative billing and invoice management console.

---

# Phase 8 — Broadcast Announcements & Emergency Banners

## Goal
Build the agency notification dispatcher and emergency outage banner manager.

### Tasks
- Broadcast Notification Composer (`/broadcast`) to dispatch in-app messages to single or all orgs
- Emergency Banner Manager (create global or org-specific sticky outage banners)
- Banner severity styling (`Info`, `Warning`, `Critical Outage`)
- Schedule banner start and expiry timestamps
- Notification history table and delivery status audit

### Deliverable
Agency-wide broadcasting and instant emergency alert capabilities.

---

# Phase 9 — Global Website Health & System Monitoring

## Goal
Monitor client website uptime, latency, SSL certificates, and CMS usage quotas.

### Tasks
- Global Health Matrix (`/health`) displaying status grid of all client websites
- Website Health Inspector (Uptime %, response time graphs, SSL validity countdown)
- CMS storage and bandwidth threshold tracking
- Incident Log recorder (log outage timestamp, root cause, and resolution notes)

### Deliverable
Real-time operational health visibility across all deployed client sites.

---

# Phase 10 — Global Analytics & Lead Overview

## Goal
Aggregate agency-wide performance metrics and provide cross-client lead inspection.

### Tasks
- Aggregate Metrics Dashboard (`/analytics`) showing total page views, visitors, and conversion funnels
- Per-website analytics deep-dive with Recharts visualizations
- Lead Repository Inspector (search and view form submissions, call clicks, and WhatsApp leads across sites)
- Export analytics and lead summaries to CSV

### Deliverable
Comprehensive analytical intelligence across all managed websites.

---

# Phase 11 — Master Asset & Document Vault

## Goal
Manage client contracts, proposals, brand assets, and downloadable files.

### Tasks
- Master Document Vault (`/assets`) organized by organization
- Upload and tag signed contracts, SOWs, and brand guidelines
- Visibility toggle: Client Visible vs Admin Internal
- Asset Manager (logos, fonts, high-res vectors) with Firebase Storage upload and secure URL generation

### Deliverable
Centralized digital asset and document vault for all client accounts.

---

# Phase 12 — Roadmap, Maintenance & Changelog Operations

## Goal
Plan client feature roadmaps, log maintenance activities, and publish public website changelogs.

### Tasks
- Roadmap Kanban Board (`/roadmaps`) with drag-and-drop status stages (`Requested`, `Approved`, `In Dev`, `Done`)
- Convert client feature requests into active roadmap items
- Changelog Publisher (create release notes with category badges per website)
- Maintenance History Logger (log completed security patches, optimizations, and updates)

### Deliverable
Integrated release management, maintenance logging, and client roadmap planning.

---

# Phase 13 — System Audit Trail & Security Center

## Goal
Provide complete operational transparency with an immutable administrative audit log.

### Tasks
- Audit Log Explorer (`/audit-logs`) with search by Admin Actor, Action Type, Target Resource, and Date Range
- JSON Diff Inspector modal (visual before/after comparison for all data mutations)
- Admin Team Management (`/settings`) to invite admins, manage roles, and review session activity
- Platform Configuration Editor (maintenance mode, default feature sets)

### Deliverable
Full enterprise-grade auditability and team access control.

---

# Phase 14 — Keyboard Ergonomics & Performance Tuning

## Goal
Polish keyboard shortcuts, optimize database queries, and achieve sub-100ms UI responsiveness.

### Tasks
- Comprehensive keyboard shortcut map (`⌘K`, `J`/`K` navigation, `Esc`, `⌘S`, `N`)
- Implement TanStack Query caching and prefetching for instant page transitions
- Add Firestore compound indices for all multi-filter table queries
- Virtualize large data tables to prevent DOM bloat
- Audit accessibility, focus rings, and screen contrast

### Deliverable
Ultra-fast, keyboard-driven power tool for high-efficiency daily operations.

---

# Phase 15 — Final Review & Production Readiness

## Goal
Execute end-to-end security audits, data validation, and deployment preparations.

### Tasks
- End-to-end testing across all 14 administrative modules
- Firestore Security Rules audit for admin privilege enforcement
- Cross-browser and responsive testing (Desktop, Laptop, Tablet, Mobile)
- Code cleanup, dead code elimination, and code formatting check
- Production environment variable configuration and Vite production build test (`npm run build`)

### Deliverable
Production-ready Webbound Admin Dashboard deployed to Vercel/Firebase Hosting.
