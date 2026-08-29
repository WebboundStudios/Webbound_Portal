# Memory.md — Webbound Management

> **This file is the living memory of the project.**
> Read this first before starting any development session.
> Update it after every completed task.

---

## Project Status

- **Client Dashboard:** Phase 14 — Optimization & Multi-Client Persona Architecture ✅ COMPLETE
- **Admin Dashboard:** Phase 14 — Keyboard Ergonomics, Performance Tuning & Code-Splitting ✅ COMPLETE
- **Next Phase:** Admin Phase 15 — Final End-to-End Polish & Production Launch
- **Last Updated:** 2026-08-30

---

## Admin Dashboard (React + JavaScript)

- [x] **Admin Specification Suite**
  - `admin/PRD.md` — 15 administrative modules, user personas, non-functional requirements.
  - `admin/Architecture.md` — React 19 + JavaScript (Vite SPA) system architecture, multi-tenant Firestore schema, Firebase Auth with Custom Claims (`SUPER_ADMIN`, `ADMIN`, `SUPPORT`, `CONTENT_MANAGER`, `BILLING_OPS`), service layer, and audit logging pipeline.
  - `admin/Design.md` — Deep Obsidian Dark Mode design system, typography, high-density data tables, slide-out inspector sheets, keyboard shortcuts map.
  - `admin/Phases.md` — 16-phase development roadmap (Phase 0 to 15).
  - `admin/Rules.md` — Admin security policies, zero-client-trust rules, runtime validation, and coding standards.

- [x] **Admin Phase 0 — Admin Foundation & Setup**
  - React 19 + Vite (JavaScript) scaffold inside `admin/`
  - Installed and configured `react-router-dom`, `firebase`, `@tanstack/react-query`, `lucide-react`, `framer-motion`, `recharts`, `react-hook-form`, `zod`, `@hookform/resolvers`, `clsx`, `tailwind-merge`
  - Configured `@/*` path aliases in `vite.config.js`
  - Created `.env` with Firebase credentials matching the shared project
  - Configured Deep Obsidian Dark Mode tokens in `src/index.css`
  - Created `src/lib/utils.js` (`cn` helper)
  - Initialized Firebase client in `src/services/firebase.js`
  - Defined constants: `roles.js`, `features.js`, `navigation.js`
  - Created UI primitives: `button.jsx`, `input.jsx`, `badge.jsx`, `card.jsx`
  - Configured `main.jsx` with `QueryClientProvider` and `App.jsx` with `BrowserRouter`
  - Verified clean production build (`npm run build`) with 0 errors in 902ms

- [x] **Admin Phase 1 — Authentication & RBAC Guards**
  - Auth Zod validation schemas (`src/schemas/auth.schema.js`)
  - Firebase Auth service layer (`src/services/auth.service.js`) with custom claims verification, session persistence, and error translation
  - Centralized Auth Context & custom hook (`src/context/AuthContext.jsx`, `src/hooks/useAuth.js`)
  - Role-Based Access Control Route Guard (`src/components/shared/ProtectedRoute.jsx`) with loading states and role filtering
  - Auth UI Components (`src/features/auth/components/`):
    - `AuthLayout.jsx` — Dark obsidian glass layout with ambient glows and security badge
    - `LoginForm.jsx` — Email, password with toggle, remember me, error alerts, and 4 1-click Quick Demo Admin logins
    - `ForgotPasswordForm.jsx` — Email recovery flow with instant confirmation state
  - Routes:
    - `/login` (`src/routes/auth/LoginPage.jsx`)
    - `/forgot-password` (`src/routes/auth/ForgotPasswordPage.jsx`)
    - `/unauthorized` (`src/routes/auth/UnauthorizedPage.jsx`)
  - Demo Admin accounts:
    - 👑 **Super Admin**: `admin@webbound.in` / `AdminPass123!`
    - 🛠️ **Support Lead**: `support@webbound.in` / `AdminPass123!`
    - ✍️ **Content Lead**: `content@webbound.in` / `AdminPass123!`
    - 💳 **Billing Ops**: `billing@webbound.in` / `AdminPass123!`
  - Build validation: `npm run build` passed with **0 errors**.

- [x] **Admin Phase 2 — Admin Shell, Navigation & Command Bar (⌘K)**
  - Global Command Palette Context & Hook (`src/context/CommandPaletteContext.jsx`) with `⌘K` / `Ctrl+K` shortcut listener
  - Command Palette modal (`src/components/layout/CommandPalette.jsx`) with fuzzy query search, categorized shortcuts, and keyboard navigation (`↑`/`↓`/`Enter`/`Esc`)
  - High-density Collapsible Sidebar (`src/components/layout/Sidebar.jsx`) supporting 64px icon-only and 240px expanded modes with role-based menu filtering
  - Top Navigation Header (`src/components/layout/Header.jsx`) with dynamic breadcrumbs, command bar trigger, SLA 99.98% telemetry badge, and User Profile menu with instant Demo Persona Switcher
  - Global Admin Layout shell (`src/components/layout/AdminLayout.jsx`)
  - Reusable Shared UI components:
    - `StatusBadge.jsx` — Semantic badge with dot indicator (Healthy, In Progress, Critical, Open, Paid, Suspended, etc.)
    - `MetricCard.jsx` — High-density KPI card with tabular numerals and trend deltas
    - `JsonViewer.jsx` — Monospace JSON payload inspector with copy button
  - Executive Overview Dashboard features (`src/features/dashboard/components/`):
    - `ExecutiveKpis.jsx` — 4 KPI metric cards (Total Orgs, Active Websites, Open Tickets, Global Uptime)
    - `QuickActionToolbar.jsx` — 4 operational shortcuts
    - `TicketsPriorityMiniTable.jsx` — Urgent/High priority support queue
    - `SystemHealthOverview.jsx` — DNS, SSL, CMS Quota, and Firestore latency matrix
    - `RecentActivityStream.jsx` — Live administrative audit activity ledger
  - Dashboard Overview Page (`src/routes/dashboard/DashboardOverviewPage.jsx`)
  - Router tree configured in `App.jsx` with placeholders for future phases
  - Build validation: `npm run build` passed with **0 errors in 1.06s**.

- [x] **Admin Phase 3 — Organization & Client Directory**
  - Organization Zod validation schemas (`src/schemas/org.schema.js`)
  - Audit logging service (`src/services/audit.service.js`) capturing immutable mutation entries
  - Organization service layer (`src/services/org.service.js`) with CRUD operations, status management, client user provisioning, and seed datasets
  - Custom TanStack Query hooks (`src/hooks/useOrganizations.js`) for cached directory querying and mutation invalidation
  - Organization UI Components (`src/features/organizations/components/`):
    - `OrgFilterToolbar.jsx` — Search bar, segmented status filters (All, Active, Suspended, Archived), plan tier dropdowns, and business persona filters
    - `OrgDataTable.jsx` — High-density data table with logo avatars, plan pills, linked domain shortcuts, monthly billing rates, and quick action menus
    - `OrgInspectorSheet.jsx` — Slide-out drawer (`max-w-md`) for immediate organization inspection, SLA telemetry, contact details, and status toggles without leaving page
    - `OrgUsersList.jsx` — Client user accounts table with 1-click password reset triggers and user invite modal
    - `CreateOrgWizard.jsx` — 4-step onboarding wizard (Business Profile -> Website & Model -> Plan & Billing -> Review & Launch)
    - `EditOrgModal.jsx` — Metadata editor dialog
  - Routes:
    - `/organizations` (`src/routes/dashboard/organizations/OrganizationsListPage.jsx`)
    - `/organizations/new` (`src/routes/dashboard/organizations/CreateOrganizationPage.jsx`)
    - `/organizations/:orgId` (`src/routes/dashboard/organizations/OrganizationDetailPage.jsx`)
  - Build validation: `npm run build` passed with **0 errors in 883ms**.

- [x] **Admin Phase 4 — Website Management & Feature Registry Engine**
  - Website & credentials Zod validation schemas (`src/schemas/website.schema.js`)
  - Website service layer (`src/services/website.service.js`) with CRUD operations, dynamic feature toggles, encrypted credential vaults, and deployment telemetry
  - Custom TanStack Query hooks (`src/hooks/useWebsites.js`) with instant cache invalidation
  - Website UI Components (`src/features/websites/components/`):
    - `WebsitesFilterToolbar.jsx` — Search bar, CMS platform selector, health status filters, and business model selectors
    - `WebsitesDataTable.jsx` — Multi-column data table with live domain links, owner shortcuts, active feature count, edge latency, and health badges
    - `FeatureRegistryMatrix.jsx` — Visual interactive grid of all 15 platform feature modules with instant toggle switches, status badges, active indicators, and config triggers
    - `FeatureConfigDrawer.jsx` — Slide-out drawer for custom module parameters (Sanity Studio project IDs/datasets, lead recipient email & WhatsApp alerts, e-commerce currency/gateway, booking provider URLs)
    - `WebsiteCredentialsVault.jsx` — Zero-trust encrypted credential vault with show/hide password toggle and 1-click copy with audit logging
    - `WebsiteDeploymentSpecs.jsx` — CI/CD deployment telemetry, source repository links, staging URLs, and SSL certificate countdown
  - Routes:
    - `/websites` (`src/routes/dashboard/websites/WebsitesListPage.jsx`)
    - `/websites/:websiteId` (`src/routes/dashboard/websites/WebsiteDetailPage.jsx`)
  - Build validation: `npm run build` passed with **0 errors in 774ms**.

- [x] **Admin Phase 5 — Support Desk & Ticket Command Center**
  - Ticket response & status Zod validation schemas (`src/schemas/ticket.schema.js`)
  - Ticket service layer (`src/services/ticket.service.js`) with CRUD operations, message posting, internal staff notes, assignee delegation, status pipelines, and seed datasets
  - Custom TanStack Query hooks (`src/hooks/useTickets.js`) for ticket inbox querying, message mutation, and status transition
  - Ticket UI Components (`src/features/tickets/components/`):
    - `TicketFilterToolbar.jsx` — Search bar, status segmented pills (Open, In Progress, Pending Client, Resolved, Closed), priority filter dropdowns, category filters, and assigned staff filter
    - `TicketsDataTable.jsx` — High-density ticket table with ID badges, priority tags, status dots, organization domains, assigned staff avatars, and triage shortcuts
    - `TicketTriageWorkspace.jsx` — Split-pane triage workspace featuring:
      - Chronological conversation timeline differentiating public client responses from **🔒 Private Staff Notes** (amber lock theme)
      - Tabbed response composer allowing instant toggle between public client reply and private staff notes
      - Quick canned responses toolbar (Hotfix deployed, Investigating logs, Request screenshot)
      - Organization metadata card with live website links
      - Real-time status changer, urgency priority selector, and staff assignment switcher
      - Customer post-resolution feedback review panel (5-star ratings & client comments)
  - Routes:
    - `/tickets` (`src/routes/dashboard/tickets/TicketsListPage.jsx`)
    - `/tickets/:ticketId` (`src/routes/dashboard/tickets/TicketDetailPage.jsx`)
  - Build validation: `npm run build` passed with **0 errors in 824ms**.

- [x] **Admin Phase 6 — Help Center & Video Guides CMS**
  - Article & Category Zod validation schemas (`src/schemas/help.schema.js`)
  - Help Center service layer (`src/services/help.service.js`) with full CRUD operations for articles, categories, YouTube video embeddings, feature tag linkages, helpful votes counters, and seed documentation
  - Custom TanStack Query hooks (`src/hooks/useHelpCenter.js`) with query invalidation
  - Help Center UI Components (`src/features/help-center/components/`):
    - `HelpFilterToolbar.jsx` — Search bar, category filter dropdown, publication status segmented pills, and category manager modal trigger
    - `ArticlesDataTable.jsx` — High-density article table with category badges, video walkthrough indicators (with duration tags), linked feature pills, view counters, helpful votes, status tags, and action buttons
    - `ArticleEditorForm.jsx` — Full Markdown authoring suite featuring:
      - Live split Markdown editor with instant preview mode
      - Auto slug generation from title
      - YouTube / Loom video URL embedding and duration tags
      - Dynamic feature tag multi-selector linking guides directly to client portal modules (`customCms`, `ecommerce`, `booking`, `portfolio`, `blog`, `analytics`)
      - Publication status selector (`published`, `draft`, `archived`) and featured carousel toggle
    - `CategoryManagerModal.jsx` — Interactive category organizer to review existing categories and provision new documentation sections
  - Routes:
    - `/help-center` (`src/routes/dashboard/help-center/HelpCenterListPage.jsx`)
    - `/help-center/new` (`src/routes/dashboard/help-center/CreateArticlePage.jsx`)
    - `/help-center/:articleId` (`src/routes/dashboard/help-center/EditArticlePage.jsx`)
  - Build validation: `npm run build` passed with **0 errors in 772ms**.

- [x] **Admin Phase 7 — Billing, Invoices & Subscriptions Manager**
  - Invoice, Line Items, Payment Recording, and Subscription Plan Zod validation schemas (`src/schemas/billing.schema.js`)
  - Billing service layer (`src/services/billing.service.js`) with MRR / ARR revenue metric calculations, invoice generation, GST tax computation (18%), manual payment recording, plan modifier, and seed billing data
  - Custom TanStack Query hooks (`src/hooks/useBilling.js`) with optimistic cache invalidation
  - Billing UI Components (`src/features/billing/components/`):
    - `BillingKpis.jsx` — 4 KPI revenue cards (MRR, Total Collected YTD, Pending Invoices, Overdue Receivables)
    - `InvoicesFilterToolbar.jsx` — Search bar, status segmented pills (All, Paid, Pending, Overdue), organization dropdown, and invoice generator trigger
    - `InvoicesDataTable.jsx` — High-density invoices table with invoice IDs, client contact info, due dates, subtotal + GST breakdowns, status badges, and 1-click payment recording
    - `SubscriptionsTable.jsx` — Client subscription contracts directory with plan tiers, monthly retainer rates, billing cycles, and modifier triggers
    - `CreateInvoiceModal.jsx` — Dynamic tax invoice creator with line items builder, live GST calculation, discount deductions, and client auto-fill
    - `RecordPaymentModal.jsx` — Direct / offline payment recording modal (Bank NEFT/RTGS, UPI, Razorpay, Cash) with UTR reference ID tracking
    - `ModifySubscriptionModal.jsx` — Retainer plan tier modifier dialog
    - `InvoiceViewSheet.jsx` — Formal tax invoice sheet with GSTIN, line items, breakdown, and direct Print / PDF export (`window.print()`)
  - Routes:
    - `/billing` (`src/routes/dashboard/billing/BillingOverviewPage.jsx`)
  - Build validation: `npm run build` passed with **0 errors in 797ms**.

- [x] **Admin Phase 8 — Broadcast Announcements & Emergency Banners**
  - Broadcast announcement Zod validation schema (`src/schemas/broadcast.schema.js`)
  - Broadcast service layer (`src/services/broadcast.service.js`) with CRUD operations, targeting filters (by business type, plan tier, or all tenants), status transitions, live killswitch toggles, and seed notices
  - Custom TanStack Query hooks (`src/hooks/useBroadcast.js`) with cache invalidation
  - Broadcast UI Components (`src/features/broadcast/components/`):
    - `BroadcastFilterToolbar.jsx` — Search bar, status segmented pills (Active, Scheduled, Expired, Drafts), and announcement type selectors
    - `BroadcastsDataTable.jsx` — Multi-column announcement table with banner type badges, display styles, audience targeting tags, date windows, impression & dismissal counters, and 1-click kill switch toggles
    - `BroadcastPreviewCard.jsx` — Live client portal UI preview showing exact rendering of top app header banners, centered modal alerts, and notification drawer items
    - `BroadcastComposerModal.jsx` — Full announcement authoring modal featuring interactive live preview, banner types, audience target selector, schedule range, dismissible toggle, and CTA button links
  - Routes:
    - `/broadcast` (`src/routes/dashboard/broadcast/BroadcastListPage.jsx`)
  - Build validation: `npm run build` passed with **0 errors in 883ms**.

- [x] **Admin Phase 9 — Global Website Health Matrix & Uptime Monitor**
  - Incident report Zod validation schema (`src/schemas/health.schema.js`)
  - Health & Telemetry service layer (`src/services/health.service.js`) with 30-day uptime daily breakdown computations, average TTFB latency, SSL certificate tracking, CMS API request quota monitors, simulated live DNS/TLS handshake diagnostics ping, and incident reporting
  - Custom TanStack Query hooks (`src/hooks/useHealth.js`) with auto-refresh polling (30s)
  - Health UI Components (`src/features/health/components/`):
    - `HealthKpis.jsx` — 4 Telemetry KPI cards (Global Uptime SLA 99.98%, Avg Latency 24ms, Monitored Sites, SSL Expiration Radar)
    - `WebsiteTelemetryCard.jsx` — High-density website telemetry card featuring:
      - 30-day interactive uptime daily bar strip with color thresholds
      - TTFB response latency and SSL days remaining countdown
      - Headless CMS API quota percentage bar (requests & bandwidth)
      - "Run Live Diagnostics" trigger
    - `SslRadarWidget.jsx` — Dedicated SSL certificate expiration radar highlighting certificates needing renewal
    - `CmsQuotaWidget.jsx` — Multi-site Sanity/Strapi API request quota progress bars with warning thresholds
    - `DomainDiagnosticsModal.jsx` — Live DNS, TCP handshake, TLS 1.3 negotiation, and TTFB network waterfall inspector
    - `IncidentLoggerModal.jsx` — System incident logger for publishing outage reports
  - Routes:
    - `/health` (`src/routes/dashboard/health/HealthMatrixPage.jsx`)
  - Build validation: `npm run build` passed with **0 errors in 808ms**.

- [x] **Admin Phase 10 — Global Analytics & Leads Repository**
  - Lead qualification & analytics filter Zod validation schemas (`src/schemas/analytics.schema.js`)
  - Analytics & Leads service layer (`src/services/analytics.service.js`) with time-series traffic generator across multiple date ranges (7d, 30d, 90d), multi-tenant lead inquiry pipeline, CSV export generator, status updater, and seed inquiry datasets
  - Custom TanStack Query hooks (`src/hooks/useAnalytics.js`) with cache invalidation
  - Analytics UI Components (`src/features/analytics/components/`):
    - `AnalyticsKpis.jsx` — 4 Aggregate KPI cards (Total Unique Visitors, Total Pageviews, Captured Leads, Average Conversion Rate)
    - `TrafficComparisonChart.jsx` — Interactive Recharts ResponsiveContainer AreaChart with gradient fills, custom dark tooltip, and time range toggles (7D, 30D, 90D)
    - `WebsitesLeaderboard.jsx` — Ranked leaderboard of top-performing client websites with traffic, lead volume, and conversion rates
    - `DeviceGeoBreakdown.jsx` — Device viewport split progress bars (Mobile, Desktop, Tablet) and top geographic metro visitor hubs
    - `LeadsFilterToolbar.jsx` — Search bar, qualification status segmented pills (New, Contacted, Qualified, Closed, Spam), organization dropdown, and "Export CSV" trigger
    - `LeadsDataTable.jsx` — High-density lead inquiries table with submitter names, email/phone contacts, subject preview, organization domains, and inspector shortcuts
    - `LeadInspectorSheet.jsx` — Slide-out drawer with full customer inquiry payload, direct `mailto:` / `tel:` triggers, UTM attribution tags, IP/geo location, qualification status changer, and internal notes editor
  - Routes:
    - `/analytics` (`src/routes/dashboard/analytics/AnalyticsOverviewPage.jsx`)
  - Build validation: `npm run build` passed with **0 errors in 2.73s**.

- [x] **Admin Phase 11 — Master Asset & Document Vault**
  - Asset upload & edit Zod validation schemas (`src/schemas/asset.schema.js`)
  - Asset Vault service layer (`src/services/asset.service.js`) with category & tenant filtering (`brand_assets`, `contracts_proposals`, `media_uploads`, `typography_fonts`), storage quota computations (GB/MB consumed vs limits), asset registration, and seed vault files
  - Custom TanStack Query hooks (`src/hooks/useAssets.js`) with cache invalidation
  - Asset Vault UI Components (`src/features/assets/components/`):
    - `AssetsKpis.jsx` — 4 Storage KPI cards (Total Vault Files, Cloud Storage Consumed, Executed Contracts, Custom Web Font Packs)
    - `AssetsFilterToolbar.jsx` — Search bar, category segmented pills (All, Brand Assets, Contracts & SOWs, Media Photos, Typography & Fonts), organization selector, view switcher (Grid vs Table), and "+ Upload File" trigger
    - `AssetsGridView.jsx` — Visual thumbnail card grid with image previews, PDF badges, typography tags, file size indicators, and 1-click CDN link copy
    - `AssetsTableView.jsx` — High-density data table for administrative asset auditing and bulk operations
    - `AssetUploadModal.jsx` — Modal dropzone with file picker, organization auto-tagging, category selector, dimensions, and CDN URL input
    - `AssetPreviewModal.jsx` — High-resolution inspector modal with:
      - Full aspect image viewer with dimensions & copy CDN link
      - Verified PDF document viewer & download trigger
      - Interactive Typography Testbed with live font-size slider & custom text editing
  - Routes:
    - `/assets` (`src/routes/dashboard/assets/AssetVaultPage.jsx`)
  - Build validation: `npm run build` passed with **0 errors in 1.98s**.

- [x] **Admin Phase 12 — Roadmaps & Public Changelogs CMS**
  - Roadmap Item & Changelog Release Zod validation schemas (`src/schemas/roadmap.schema.js`)
  - Roadmap & Changelog service layer (`src/services/roadmap.service.js`) with Kanban stage transitions (`under_review`, `planned`, `in_progress`, `completed`), upvoting mechanics, Markdown release notes CRUD, and seed version logs
  - Custom TanStack Query hooks (`src/hooks/useRoadmap.js`) with cache invalidation
  - Roadmap & Changelog UI Components (`src/features/roadmaps/components/`):
    - `RoadmapKpis.jsx` — 4 Pipeline KPI cards (Live in Production, In Active Engineering, Scheduled Roadmap Items, Published Product Releases)
    - `KanbanBoard.jsx` — 4-column interactive Kanban board with stage headers, item counts, feature category pills, target quarter tags, upvote counters, public badges, quick stage shift arrows (`←`/`→`), and edit/delete actions
    - `RoadmapItemModal.jsx` — Feature creator & editor modal with title, description, stage selector, target quarter, feature tag, client scope, and public client portal visibility toggle
    - `ChangelogsList.jsx` — Chronological product version release notes timeline with version badges (`v2.4.0`), release classification tags (Major Release, Feature Update, Security Patch, Performance Boost), formatted Markdown body, and management actions
    - `ChangelogEditorModal.jsx` — Full Markdown authoring suite with live preview toggle, version tag, release date, type selector, and audience distribution tag
  - Routes:
    - `/roadmaps` (`src/routes/dashboard/roadmaps/RoadmapsOverviewPage.jsx`)
  - Build validation: `npm run build` passed with **0 errors in 1.44s**.

- [x] **Admin Phase 13 — System Audit Trail & Security Center**
  - Team Invite & Security Policy Zod validation schemas (`src/schemas/settings.schema.js`)
  - Audit logging & Settings service layer (`src/services/audit.service.js`, `src/services/settings.service.js`) with multi-module mutation ledger, actor/type filters, team member RBAC directory, 2FA policy enforcement, and platform maintenance mode
  - Custom TanStack Query hooks (`src/hooks/useAudit.js`, `src/hooks/useSettings.js`) with real-time polling (15s) and optimistic updates
  - Audit & Security UI Components (`src/features/audit/components/`, `src/features/settings/components/`):
    - `AuditKpis.jsx` — 4 Security KPI cards (Audit Ledger Events, Active Admin Sessions, Sensitive State Actions, Security Compliance A+ SOC2)
    - `AuditFilterToolbar.jsx` — Search bar, target module dropdown (all 10 system modules), admin actor selector, and reset triggers
    - `AuditDataTable.jsx` — High-density immutable audit ledger with timestamps, actor role badges, color-coded action verbs, target entities, and inspect shortcuts
    - `AuditInspectorSheet.jsx` — Slide-out drawer with actor credentials, full action description, IP address, and JSON diff state payload viewer (`JsonViewer`)
    - `TeamMembersList.jsx` — Internal team directory with avatars, active status, role modifier dropdowns, and access revocation triggers
    - `InviteTeamModal.jsx` — Admin onboarding modal with corporate email, display name, and role permissions selector
    - `SecuritySettingsCard.jsx` — Security compliance policy manager with 2FA enforcement, critical outage alerts, idle session timeout slider, and emergency platform maintenance mode killswitch
  - Routes:
    - `/audit-logs` (`src/routes/dashboard/audit-logs/AuditLogsPage.jsx`)
    - `/settings` (`src/routes/dashboard/settings/PlatformSettingsPage.jsx`)
  - Build validation: `npm run build` passed with **0 errors in 1.64s**.

- [x] **Admin Phase 14 — Keyboard Ergonomics, Performance Tuning & Code-Splitting**
  - Comprehensive Keyboard Shortcuts Map modal (`src/components/layout/KeyboardShortcutsModal.jsx`) listing Global Navigation (`⌘K`, `G D`, `G O`, `G W`, `G T`, `G B`, `G A`, `G H`, `G V`, `G R`, `G L`, `G S`), Operational Actions (`N`, `/`, `Esc`, `?`), and Data Table navigation (`J`, `K`, `Enter`)
  - Global Keyboard Shortcuts hook (`src/hooks/useKeyboardShortcuts.js`) with smart input field exclusion and sequence key listener
  - Dynamic Code-Splitting with `React.lazy()` and `Suspense` across all 20+ admin routes in `src/App.jsx`, breaking the monolith bundle into sub-50kB module chunks with route loading skeletons
  - Header shortcut trigger button (`? Shortcuts`)
  - Deep Obsidian dark mode contrast checks and sub-100ms UI responsiveness
  - Build validation: `npm run build` passed with **0 errors in 2.10s** and optimized code chunks.

- [x] **Admin Theme & Design System Redesign (Dual-Mode Light/Dark & View Transitions)**
  - Fully adopted the Client Portal dual-mode design system:
    - **Light Mode** (Cal.com / Intercom): Warm soft cream canvas `#f5f1ec`, floating white cards `#ffffff` (`surface-1`), warm cream `#ebe7e1` (`surface-2`), Charcoal `#111111` typography, warm gray hairlines `#d3cec6`, Fin Orange `#ff5600` primary/accent.
    - **Dark Mode** (Linear Canvas + Golden Amber `#F5A623`): Near-pure-black `#010102` canvas, four-step surface ladder (`#0f1011` -> `#141516` -> `#18191a`), crisp `#f7f8f8` typography, Linear hairlines `#23252a` / `#34343a`, Golden Amber `#F5A623` primary/accent.
  - View Transitions API diagonal polygon clip-path reveal animation (`src/lib/themeTransition.js`).
  - Context & Hooks (`src/context/ThemeContext.jsx`, `src/hooks/useTheme.js`) with localStorage persistence and system color scheme detection.
  - Interactive Theme Toggle component (`src/components/ui/ThemeToggle.jsx`) with animated Sun/Moon rotation and Yin-Yang SVG.
  - Modernized `src/index.css` with `@theme inline` design token mapping and automatic dual-mode fallback adapters.
  - Redesigned header, sidebar, dashboard overview, metrics, badges, inputs, buttons, tables, and modal dialogs.
  - Linked `/favicon.ico` in `index.html` and configured `<title>Webbound Admin Console</title>`.
  - Integrated `/android-chrome-512x512.png` as the official logo in `Sidebar.jsx` and `AuthLayout.jsx`.
  - Build validation: `npm run build` passed with **0 errors in 1.52s**.

---

## Completed Features

- [x] **Phase 0 — Project Foundation**
  - Next.js 16.3.1 app scaffold (`d:\Webbound_Portal\client`)
  - All required npm packages installed
  - Firebase initialized (`lib/firebase/config.ts`, `auth.ts`, `firestore.ts`, `storage.ts`) with real project credentials (`webbound-portal`)
  - Complete design system (`globals.css`) — dark mode, Inter font, indigo accent, autofill overrides, strict contrast
  - Shared TypeScript types (`types/index.ts`) — all 20+ interfaces
  - Constants (`constants/`) — routes, features, roles, sidebar config
  - Providers (`providers/`) — QueryProvider, AuthProvider
  - Root layout rewritten — dark mode, Inter font, metadata
  - Route protection — `proxy.ts` (Next.js 16 naming)
  - shadcn/ui initialized with Tailwind v4
  - Admin placeholder (`admin/README.md`)
  - TypeScript: 0 errors
  - Dev server: running on localhost:3000

- [x] **Phase 1 — Authentication**
  - Auth Zod schemas (`features/auth/schemas/auth.schema.ts` for login & forgot password)
  - Auth service layer (`features/auth/services/auth.service.ts`) with user-friendly error translations and session cookie synchronization for `proxy.ts`
  - Custom `useAuth` hook (`features/auth/hooks/useAuth.ts`) for reactive sign-in, reset password, logout, and state management
  - Auth UI Components:
    - `AuthCard.tsx` — Glass container with Webbound logo & high-contrast text
    - `LoginForm.tsx` — Email, password with toggle, remember me, error alerts, and solid indigo submit button
    - `ForgotPasswordForm.tsx` — Email input, success screen, resend action, and return to sign in
  - Auth Shell Layout (`app/(auth)/layout.tsx`) with ambient glows, grid pattern, header brand, and copyright footer
  - Public Routes:
    - `/login` (`app/(auth)/login/page.tsx`)
    - `/forgot-password` (`app/(auth)/forgot-password/page.tsx`)
  - Session cookie (`__session`) set on login for `proxy.ts` server-side route protection
  - Instant Demo Account testing support with 1-click quick-fill buttons:
    - 🏛️ **Studio / Portfolio Client**: `demo@webbound.in` / `Password123!` (*Aura Architecture Studio*)
    - 🛍️ **E-Commerce Store Owner**: `store@webbound.in` / `Password123!` (*Aura Living Luxury Decor Store*)

- [x] **Phase 2 — Dashboard & Adaptive Client Architecture**
  - Responsive Layout Shell:
    - `Sidebar.tsx` — Adaptive sidebar with `businessType` filtering. Portfolio clients only see portfolio features (*Leads*, *Content Editor*, *Traffic*), while E-Commerce store owners see store operations (*Products & Stock*, *Orders & Shipments*, *Sales*).
    - `TopNav.tsx` — Dynamic breadcrumbs, live site external link, NotificationCenter popover, and user profile dropdown with logout
    - `PageHeader.tsx` — Reusable title, description, active subscription badge, and action buttons
    - `DashboardShell.tsx` — Complete authenticated layout wrapper
    - `app/(dashboard)/layout.tsx` — Route group layout applying DashboardShell
  - Feature Module (`features/dashboard/`):
    - `dashboard.types.ts` — Types for metrics, overview, activity, and notifications with `website.type` (`'portfolio' | 'ecommerce'`)
    - `dashboard.service.ts` — Firestore data loading with multi-persona fallback baselines (`DEFAULT_DASHBOARD_DATA` & `STORE_DASHBOARD_DATA`)
    - `useDashboard.ts` — TanStack Query custom hook with persona-aware fallback caching
  - Dashboard Home Page Components:
    - `WebsiteStatusCard.tsx` — Live website snapshot, 99.9% uptime verification, SSL encryption active badge, daily backups assurance, and direct Content Editor / Preview actions
    - `DashboardOverviewCards.tsx` — 4 responsive metric cards with store and portfolio icons
    - `QuickActions.tsx` — Common workflow shortcuts (Request Change, Upload Media, Analytics, Help Center)
    - `RecentActivity.tsx` — Chronological timeline of updates, deployments, orders, and tickets
    - `NotificationCenter.tsx` — Unread count badge, notification list with icons, mark-as-read mutation, both-side swipe-to-dismiss gesture, and real-time counter synchronization
  - Full Dashboard Home Page (`app/(dashboard)/dashboard/page.tsx`) with hydration-safe initial state

- [x] **Phase 3 — Website Management (with Sanity Studio Integration)**
  - Feature Modules (`features/website/` & `features/sanity/`):
    - `sanity.types.ts` & `sanity.service.ts` — Sanity project config (`projectId`, `dataset`, `apiVersion`), dynamic schema definitions (`Project`, `Blog`, `Category`, `Course`, `Chapter`), specs and narrative sections
    - `SanityStudioWorkspace.tsx` — Clean 3-column white-label CMS workbench (`w-56`, `w-72`, `flex-1`) with document creator, auto-slug generator, project specs grid, rich narrative sections with order handles, and live release button
    - `website.types.ts` & `website.service.ts` — Firestore content updates, Firebase Storage file upload scoped to `organizations/{orgId}/media/`, version history, and publishing deployment records
    - `useWebsiteContent.ts` — Custom TanStack Query hook with draft saving state, publish mutation, and cache invalidation
  - Website UI Components:
    - `WebsiteHeader.tsx` — Live domain preview link, production status badge, Save Draft button, and Publish Changes action
    - `SanityStudioWorkspace.tsx` — Embedded white-label CMS with custom client schemas (Project Details/Specs, Rich Narratives, Galleries, Slugs, Categories, Image Uploaders)
    - `WebsitePreviewPanel.tsx` — Responsive device switcher (Desktop, Tablet, Mobile) with live real-time canvas rendering
    - `VersionHistory.tsx` — Revision changelog list with version tags and 1-click restore/rollback capability
  - Full Route (`app/(dashboard)/website/page.tsx`)

- [x] **Phase 4 — Analytics**
  - Feature Module (`features/analytics/`):
    - `analytics.types.ts` — Types for daily traffic data points, traffic channels, device viewports, top visited pages, and conversion goals
    - `analytics.service.ts` — Dynamic summary generator supporting 7d, 30d, 90d, and 12m time ranges with organic growth curves
    - `useAnalytics.ts` — Custom TanStack Query hook for range switching and automatic cache invalidation
  - Analytics UI Components:
    - `AnalyticsHeader.tsx` — Date range segmented selector (7d, 30d, 90d, 12m), live tracking indicator, data refresh, and CSV report export
    - `AnalyticsMetricCards.tsx` — 4 business-oriented metric cards (Unique Visitors, Total Page Views, Avg Browsing Time, Audience Engagement) with plain-language subtitles and positive/negative trend pills
    - `TrafficOverviewChart.tsx` — Recharts interactive dual-metric AreaChart with indigo and cyan SVG gradients, custom dark tooltips, and metric mode toggle (All / Views / Visitors)
    - `TrafficSourcesCard.tsx` — Acquisition channels breakdown (Google Search, Direct, Social Media, Referrals) with progress bars and growth rates
    - `DeviceBreakdownCard.tsx` — Viewport distribution (Mobile 66%, Desktop 29%, Tablet 5%) with segmented progress visual and responsive cards
    - `TopPagesTable.tsx` — Table detailing top visited routes, views, unique visitors, time on page, and bounce rate
    - `ConversionMetricsCard.tsx` — Direct client action goals (Project Inquiry Form, WhatsApp Chat, Phone Calls, Brochure Downloads) and conversion percentages
  - Full Route (`app/(dashboard)/analytics/page.tsx`)

- [x] **Phase 5 — Leads**
  - Feature Module (`features/leads/`):
    - `leads.types.ts` — Types for LeadItem, LeadStatus, LeadSource, LeadNote, LeadsFilterState, LeadsSummaryStats
    - `leads.service.ts` — Persistent storage synchronization, Firestore leads query, status update mutation, internal notes logger, stats calculator, and CSV file exporter
    - `useLeads.ts` — Custom TanStack Query hook with reactive search, status & source filters, and optimistic status updates
  - Leads UI Components:
    - `LeadsHeader.tsx` — Status tab selector (All, New, Contacted, Qualified, Converted), keyword search bar, channel dropdown filter, and CSV exporter
    - `LeadsStatCards.tsx` — 4 summary cards: Total Inquiries, New Unread (with alert dot), In Discussion, and Conversion Rate %
    - `LeadsTable.tsx` — Interactive table with customer contact details, channel badges (WhatsApp, Form, Call, Brochure), message snippets, status dropdown selector, and 1-click WhatsApp/Email/Call actions
    - `LeadDetailDrawer.tsx` — Slide-over drawer with full customer inquiry, captured page URL, quick WhatsApp/Email/Call action buttons, status changer, and internal team remarks/notes timeline
  - Full Route (`app/(dashboard)/leads/page.tsx`)

- [x] **Phase 6 — Support Center**
  - Feature Module (`features/support/`):
    - `support.types.ts` — Types for TicketItem, TicketStatus, TicketCategory, TicketPriority, TicketMessage, CreateTicketPayload, SupportSummaryStats
    - `support.service.ts` — Persistent storage synchronization, Firestore ticket querying, ticket creation with auto-generated `#WB-XXXX` identifiers, threaded replies, and status updates
    - `useSupport.ts` — Custom TanStack Query hook managing status filter tabs, search filter, optimistic creation, and message appending
  - Support UI Components:
    - `SupportHeader.tsx` — Status filter tabs (All, Open, In Progress, Resolved, Closed) with live count badges, keyword search bar, and New Request modal launcher
    - `SupportStatCards.tsx` — 4 summary cards: Active Requests, Avg Response Time (< 45 Mins), Resolved & Deployed, and Dedicated Priority 24/7 SLA Tier
    - `TicketList.tsx` — Interactive ticket list with category badges (Bug, Change Request, Feature, Inquiry), priority pills, status changer dropdown, assigned developer tag, and message count
    - `CreateTicketModal.tsx` — Interactive submission modal with category picker cards, urgency selector, subject input, target page URL, and requirements description
    - `TicketDetailDrawer.tsx` — Slide-over drawer with ticket header, live status selector, threaded chat stream with client vs Webbound team message styling, and reply composer
  - Full Route (`app/(dashboard)/support/page.tsx`)

- [x] **Phase 7 — Payments & Billing**
  - Feature Module (`features/payments/`):
    - `payments.types.ts` — Types for SubscriptionPlan, PaymentMethodInfo, InvoiceItem, BillingSummaryStats, AddonPackage
    - `payments.service.ts` — Billing data querying, subscription plans, default corporate payment method, invoice logs, and GST PDF receipt generator
    - `usePayments.ts` — Custom TanStack Query hook managing billing data, add-ons, and simulated PDF invoice downloads
  - Payments UI Components:
    - `PaymentsHeader.tsx` — Status badge (Account in Good Standing), billing refresh, and Explore Plans & Add-ons modal trigger
    - `BillingStatCards.tsx` — 4 summary cards: Current Retainer (₹49,000 / mo), Total Invoiced YTD (₹2.72 Lakhs), Next Billing Date (Sep 01, 2026), and Account Standing
    - `CurrentPlanCard.tsx` — Active Studio Enterprise Growth Retainer, price, feature inclusion checklist, and automated renewal countdown
    - `PaymentMethodCard.tsx` — Primary Visa corporate card mockup, EXP date, GSTIN Tax ID, registered corporate billing address, and PCI-DSS compliance badge
    - `InvoiceHistoryTable.tsx` — B2B GST tax receipts table with invoice ID, period, amount, status pill, and 1-click text/PDF downloads
    - `UpgradePlanModal.tsx` — Tier comparisons (Essential Maintenance, Enterprise Growth, Scale & Commercial Hub) and growth add-on modules (3D BIM WebGL Visualizer, Automated WhatsApp CRM Bot, SEO Authority Sprint)
  - Full Route (`app/(dashboard)/payments/page.tsx`)

- [x] **Phase 8 — Help Center & Video Guides**
  - Feature Module (`features/help/`):
    - `help.types.ts` — Types for VideoGuideItem, HelpArticleItem, FaqItem, HelpCenterSummary, HelpCategory
    - `help.service.ts` — Video tutorials library, step-by-step written documentation articles, and searchable FAQ database
    - `useHelpCenter.ts` — Custom TanStack Query hook with category pill filters, keyword search, and modal state
  - Help UI Components:
    - `HelpHeader.tsx` — Hero search bar, 6 category pills (All Topics, Website & Content, Traffic & Analytics, Leads & CRM, Billing & Invoices, Support & Tickets), and direct Support ticket shortcut
    - `FeaturedVideoGuides.tsx` — 4 video walkthrough cards with duration timestamps, category pills, views count, high-res thumbnails, and play overlays
    - `GuidesArticleList.tsx` — Step-by-step documentation articles with read-time estimates and click to open reader
    - `FaqAccordion.tsx` — Interactive collapsible FAQ items for CMS publishing, image compression, Core Web Vitals, and SLAs
    - `ArticleReaderDrawer.tsx` — Slide-over drawer with numbered step-by-step instructions, screenshot placeholders, and Webbound pro-tips
    - `VideoPlayerModal.tsx` — Modal video player with play/pause simulation, timecode scrubber, and tutorial notes
  - Full Route (`app/(dashboard)/help/page.tsx`)

- [x] **Phase 9 — Notifications**
  - Feature Module (`features/notifications/`):
    - `notifications.types.ts` — Types for NotificationItem, NotificationCategory, NotificationFilter, NotificationPreferencesState
    - `notifications.service.ts` — Real-time alert queries with persistent storage sync, mark single read mutation, mark all read mutation, and dismiss/delete actions
    - `useNotifications.ts` — Custom TanStack Query hook with category filters, unread count calculation, and optimistic updates
  - Notifications UI Components:
    - `NotificationsHeader.tsx` — Status badge (Unread Alerts), category filter tabs with dynamic count badges, and Mark All Read trigger
    - `NotificationList.tsx` — Interactive notification cards with category icon, glowing unread indicators, message previews, 1-click action links, and both-side swipe dismissal
    - `NotificationPreferences.tsx` — Delivery channels card with toggles for Email Leads, WhatsApp Instant Lead Routing, Support Engineer Replies, and Monthly GST Invoices
  - Full Route (`app/(dashboard)/notifications/page.tsx`)

- [x] **Phase 10 — Documents & Brand Assets (Cleaned for Clients)**
  - Feature Module (`features/documents/`):
    - `documents.types.ts` — Types for DocumentItem, DocumentCategory (all, brand, logo, contract), FileFormat (pdf, svg, png, zip), BrandColorSwatch, BrandSpecSheet
    - `documents.service.ts` — Client asset repository: Vector Logos (SVG/PNG), Brand Identity Guidelines (PDF), Typography & Font Bundle (ZIP), Legal Retainer Contracts (PDF), and Brand Kit Bundle (ZIP)
    - `useDocuments.ts` — Custom TanStack Query hook managing category filters, search, 1-click Hex copying, and simulated file downloads
  - Documents UI Components:
    - `DocumentsHeader.tsx` — Clean category tabs (All Assets, Brand Guidelines, Logos & Graphics, Contracts & Legal), search bar, and Download Brand Kit ZIP button
    - `BrandPaletteCard.tsx` — Interactive living design system with 5 color swatches (Obsidian `#09090B`, Surface `#18181B`, Indigo `#6366F1`, Emerald `#22C55E`, White `#FAFAFA`), 1-click Hex copying, and typography hierarchy specs
    - `AssetGrid.tsx` — Interactive document cards with file format badges (PDF, SVG, PNG, ZIP), file sizes, versions, and 1-click download triggers
    - `UploadDocumentModal.tsx` — Vault upload modal with category picker, title, notes, and drag-and-drop dropzone simulation
  - Full Route (`app/(dashboard)/documents/page.tsx`)

- [x] **Phase 11 — Client Experience & Onboarding**
  - Feature Module (`features/experience/`):
    - `experience.types.ts` — Types for OnboardingStepItem, ClientFeedbackPayload, EmergencyContactInfo
    - `experience.service.ts` — Client onboarding steps progress, 24/7 priority emergency contacts, and Firestore feedback submission handler
    - `useClientExperience.ts` — Custom TanStack Query hook managing onboarding progress, dismiss state, and feedback submission mutations
  - Client Experience UI Components:
    - `ClientOnboardingChecklist.tsx` — Progress bar, 5 interactive checklist steps with deep links (`/documents`, `/website`, `/notifications`, `/analytics`, `/support`), and dismiss/collapse toggles
    - `EmergencySupportBanner.tsx` — 24/7 Priority Emergency Hotline (`+91 98765 43210`) and WhatsApp Outage Escalation trigger integrated directly into Support workspace
    - `PortalFeedbackModal.tsx` — 1-5 star interactive CSAT rating, category picker, feedback comment area, and instant submission toast
  - Integrated across `app/(dashboard)/dashboard/page.tsx` and `app/(dashboard)/support/page.tsx`

- [x] **Phase 12 — Optimization, Local Persistence & E-Commerce Expansion**
  - **Client-Side Persistence Layer (`lib/storage/client-storage.ts`)**:
    - Synchronizes leads, notifications, CMS drafts, support tickets, products, and orders in browser storage so changes persist across page refreshes.
  - **Products & Stock Management (`/products`)**:
    - Product catalog with high-res thumbnails, SKU, category filters, stock statuses, price/compare-at MRP badges, 1-click quantity stepper, and accessible creation/editing modal.
  - **Orders & Fulfillment Management (`/orders`)**:
    - Orders list with customer delivery addresses, line items, payment gateway tags, fulfillment statuses, CSV export, and slide-over order drawer with tracking number input.
  - **Reusable UI Foundation Components**:
    - `components/ui/Skeleton.tsx` (`CardSkeleton`, `TableSkeleton`, `MetricSkeleton`, `ListSkeleton`, `PageSkeleton`)
    - `components/ui/EmptyState.tsx`
    - `components/ui/ErrorBoundary.tsx`
  - **Next.js 16 App Router Resilience**:
    - `app/not-found.tsx`, `app/error.tsx`, `app/global-error.tsx`, `app/loading.tsx`, `app/(dashboard)/error.tsx`, `app/(dashboard)/loading.tsx`, `app/(dashboard)/not-found.tsx`, `app/(auth)/error.tsx`.

---

## Features In Progress

None — Multi-persona adaptive client navigation completed. Ready for Phase 15.

---

## Pending Features (by Phase)

- [ ] Phase 15 — Final Review (Security rules audit, dead code cleanup, final verification, deployment)

---

## Testing Status

- TypeScript: ✅ 0 errors (`npx tsc --noEmit`)
- Next.js Production Build: ✅ Passed (19/19 static pages & route groups compiled cleanly with Turbopack)
- Dev server: ✅ Ready