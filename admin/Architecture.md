# Architecture.md

# Webbound Management - Admin Dashboard System Architecture

---

# Overview

## Project Name

**Webbound Management — Admin Dashboard**

The Admin Dashboard is the central administrative engine of the Webbound Management platform. It provides Webbound agency staff with direct, authenticated, role-gated access to manage all multi-tenant organizations, client websites, feature registries, support queues, invoices, help documentation, broadcast alerts, and system health metrics.

It connects to the **same Firebase project** and Firestore database as the Client Dashboard while enforcing strict administrative privilege boundaries.

---

# High-Level Architecture

```
                          Webbound Platform
                                 │
                 ┌───────────────┴───────────────┐
                 │                               │
         Client Dashboard                Admin Dashboard
       (Customer Facing UI)          (Agency Operations UI)
       [Next.js + TypeScript]          [React + JavaScript]
                 │                               │
                 │ [Tenant Bound]                │ [Role-Gated Multi-Tenant]
                 └───────────────┬───────────────┘
                                 │
                    Shared Firebase Infrastructure
                                 │
      ┌────────────┬─────────────┴─────────────┬────────────┐
      │            │                           │            │
  Firebase    Firestore DB                  Firebase   Cloud Functions
    Auth     (Multi-Tenant)                 Storage     (Admin SDK)
```

---

# Tech Stack

Framework & Build Tool:
- **React 19** (Single Page Application via **Vite**)

Language:
- **JavaScript (ESNext / JSX)**

Routing:
- **React Router DOM (v7 / v6)**

Styling:
- **Tailwind CSS**

Component System:
- **shadcn/ui-inspired primitives** (Radix UI + Tailwind CSS in JSX)

Animations:
- **Framer Motion**

Forms & Validation:
- **React Hook Form**
- **Zod** (Data validation & runtime schema enforcement)

Server State & Data Fetching:
- **TanStack Query (React Query v5)**

Icons:
- **Lucide React**

Data Visualization & Charts:
- **Recharts**

Backend & Storage:
- **Firebase Authentication** (Custom Claims for Admin Roles)
- **Cloud Firestore** (Multi-tenant schema)
- **Firebase Storage** (Asset & Document buckets)
- **Firebase Cloud Functions** (Privileged administrative operations)

---

# Role-Based Access Control (RBAC)

Administrative users authenticate via Firebase Authentication. Authorization is determined by **Custom Claims** injected into the Firebase Auth token.

```
┌─────────────────┐     Token with Claims      ┌──────────────────────────────┐
│ Admin User Auth ├───────────────────────────►│  Admin RBAC Auth Guards / Context │
└─────────────────┘                            └──────────────┬───────────────┘
                                                              │
         ┌──────────────────┬──────────────────┬──────────────┴─────┬──────────────────┐
         ▼                  ▼                  ▼                    ▼                  ▼
    SUPER_ADMIN           ADMIN             SUPPORT          CONTENT_MANAGER      BILLING_OPS
  (Full Control)     (Ops & Onboard)   (Tickets & Health)    (Guides & CMS)    (Invoices & Pay)
```

## Role Permissions Matrix

| Permission Key | SUPER_ADMIN | ADMIN | SUPPORT | CONTENT_MANAGER | BILLING_OPS |
|---|:---:|:---:|:---:|:---:|:---:|
| `orgs:manage` | ✅ | ✅ | 👁️ (View) | 👁️ (View) | 👁️ (View) |
| `websites:manage` | ✅ | ✅ | 👁️ (View) | 👁️ (View) | ❌ |
| `features:toggle` | ✅ | ✅ | ❌ | ❌ | ❌ |
| `tickets:resolve` | ✅ | ✅ | ✅ | ❌ | ❌ |
| `guides:publish` | ✅ | ✅ | 👁️ (View) | ✅ | ❌ |
| `billing:manage` | ✅ | 👁️ (View) | ❌ | ❌ | ✅ |
| `broadcast:send` | ✅ | ✅ | ❌ | ❌ | ❌ |
| `health:manage` | ✅ | ✅ | ✅ | ❌ | ❌ |
| `audit:view` | ✅ | 👁️ (View) | ❌ | ❌ | ❌ |
| `roles:assign` | ✅ | ❌ | ❌ | ❌ | ❌ |

---

# Firestore Collections Schema

The Admin Dashboard interacts with both client-facing collections and admin-specific operational collections.

```
Firestore Root
│
├── users/                     # All platform users (clients & admins)
│   └── {userId}               # role, email, displayName, orgId, status
│
├── organizations/             # Client businesses
│   └── {orgId}                # name, slug, logoUrl, contact, plan, status
│
├── websites/                  # Deployed client websites
│   └── {websiteId}            # orgId, domain, urls, cmsType, enabledFeatures[]
│
├── tickets/                   # Support requests & bug reports
│   └── {ticketId}             # orgId, websiteId, title, status, priority, messages[]
│
├── guides/                    # Help center knowledge base articles
│   └── {guideId}              # title, slug, content, featureTag, videoUrl, published
│
├── categories/                # Guide categories
│   └── {categoryId}           # name, slug, icon, order
│
├── invoices/                  # Invoices and billing records
│   └── {invoiceId}            # orgId, invoiceNumber, amount, status, dueDate, pdfUrl
│
├── payments/                  # Payment logs & offline transactions
│   └── {paymentId}            # orgId, invoiceId, amount, method, reference, date
│
├── notifications/             # System and client notifications
│   └── {notificationId}       # orgId (or 'ALL'), type, title, message, read, link
│
├── announcements/             # Global emergency & maintenance banners
│   └── {announcementId}       # title, message, severity, active, startsAt, expiresAt
│
├── websiteHealth/             # Uptime, SSL, domain & CMS metrics
│   └── {websiteId}            # uptimePercent, responseTimeMs, sslExpiry, cmsStorage
│
├── roadmaps/                  # Feature roadmap milestones
│   └── {roadmapId}            # websiteId, title, status, quarter, description
│
├── changelogs/                # Website release notes
│   └── {changelogId}          # websiteId, version, title, changes[], date
│
├── maintenanceHistory/        # Completed maintenance records
│   └── {maintenanceId}        # websiteId, title, description, completedAt
│
├── activityLogs/              # Immutable audit trail
│   └── {logId}                # adminUid, action, targetType, targetId, diff, timestamp
│
└── adminSettings/             # Global system configurations
    └── platformConfig         # maintenanceMode, defaultFeatures, supportSlaHours
```

---

# Feature Registry Architecture

The Feature Registry is the dynamic backbone connecting the Admin and Client platforms.

```
                    ┌───────────────────────────────┐
                    │    Admin Feature Registry     │
                    │   (Toggle: Blog, Forms, etc.) │
                    └───────────────┬───────────────┘
                                    │
                       Updates Firestore document
                       websites/{websiteId}.features
                                    │
                    ┌───────────────┴───────────────┐
                    ▼                               ▼
       Client Navigation Adapter         Client Help Center Filter
   (Hides / Shows sidebar links)       (Displays matching guides only)
```

## Supported Feature Modules
```javascript
export const FEATURE_KEYS = [
  'blog',
  'portfolio',
  'gallery',
  'faq',
  'team',
  'careers',
  'caseStudies',
  'booking',
  'testimonials',
  'ecommerce',
  'contactForms',
  'customCms',
  'analytics',
  'clientDocuments',
  'websiteAssets',
];
```

---

# Admin Application Folder Structure (React + JavaScript)

```
admin/
├── index.html                          # Vite HTML entry
├── vite.config.js                      # Vite config with alias support (@/*)
├── package.json                        # Dependencies (React, React Router DOM, etc.)
├── tailwind.config.js                  # Tailwind config with admin design tokens
├── postcss.config.js
│
└── src/
    ├── main.jsx                        # React root mount with Providers
    ├── App.jsx                         # React Router route tree definition
    ├── index.css                       # Global styles & Tailwind directives
    │
    ├── routes/                         # Route Page Components
    │   ├── auth/
    │   │   ├── LoginPage.jsx
    │   │   ├── ForgotPasswordPage.jsx
    │   │   └── UnauthorizedPage.jsx
    │   │
    │   ├── dashboard/
    │   │   ├── DashboardOverviewPage.jsx   # KPI Overview Dashboard
    │   │   │
    │   │   ├── organizations/
    │   │   │   ├── OrganizationsListPage.jsx
    │   │   │   ├── OrganizationDetailPage.jsx
    │   │   │   └── CreateOrganizationPage.jsx
    │   │   │
    │   │   ├── websites/
    │   │   │   ├── WebsitesListPage.jsx
    │   │   │   └── WebsiteDetailPage.jsx
    │   │   │
    │   │   ├── tickets/
    │   │   │   ├── TicketsListPage.jsx
    │   │   │   └── TicketDetailPage.jsx
    │   │   │
    │   │   ├── helpCenter/
    │   │   │   ├── GuidesListPage.jsx
    │   │   │   ├── GuideEditorPage.jsx
    │   │   │   └── CategoriesManagerPage.jsx
    │   │   │
    │   │   ├── billing/
    │   │   │   ├── BillingOverviewPage.jsx
    │   │   │   ├── InvoicesListPage.jsx
    │   │   │   └── SubscriptionsPage.jsx
    │   │   │
    │   │   ├── broadcast/
    │   │   │   └── BroadcastPage.jsx
    │   │   │
    │   │   ├── health/
    │   │   │   └── HealthMatrixPage.jsx
    │   │   │
    │   │   ├── analytics/
    │   │   │   └── AnalyticsOverviewPage.jsx
    │   │   │
    │   │   ├── assets/
    │   │   │   └── AssetVaultPage.jsx
    │   │   │
    │   │   ├── roadmaps/
    │   │   │   └── RoadmapsAndChangelogsPage.jsx
    │   │   │
    │   │   ├── auditLogs/
    │   │   │   └── AuditLogsPage.jsx
    │   │   │
    │   │   └── settings/
    │   │       └── SettingsPage.jsx
    │
    ├── components/
    │   ├── ui/                         # shadcn/ui primitives in JSX
    │   │   ├── button.jsx
    │   │   ├── input.jsx
    │   │   ├── dialog.jsx
    │   │   ├── sheet.jsx
    │   │   ├── dropdown-menu.jsx
    │   │   ├── badge.jsx
    │   │   ├── table.jsx
    │   │   └── tooltip.jsx
    │   │
    │   ├── layout/                     # Admin Layout Shell
    │   │   ├── AdminLayout.jsx
    │   │   ├── Sidebar.jsx
    │   │   ├── Header.jsx
    │   │   ├── CommandPalette.jsx
    │   │   └── UserNav.jsx
    │   │
    │   ├── shared/                     # Shared UI components
    │   │   ├── DataTable.jsx
    │   │   ├── StatusBadge.jsx
    │   │   ├── MetricCard.jsx
    │   │   ├── JsonViewer.jsx
    │   │   └── ProtectedRoute.jsx      # RBAC Route Guard
    │   │
    │   └── modals/                     # Common Admin Modals
    │       ├── ConfirmModal.jsx
    │       ├── InviteUserModal.jsx
    │       └── FeatureToggleModal.jsx
    │
    ├── features/                       # Domain-driven UI & modules
    │   ├── organizations/
    │   ├── websites/
    │   ├── tickets/
    │   ├── helpCenter/
    │   ├── billing/
    │   ├── broadcast/
    │   ├── health/
    │   └── audit/
    │
    ├── hooks/                          # Custom React Hooks & TanStack Query hooks
    │   ├── useAuth.js
    │   ├── usePermissions.js
    │   ├── useOrganizations.js
    │   ├── useWebsites.js
    │   └── useTickets.js
    │
    ├── services/                       # Firebase Service Layer (Plain JS)
    │   ├── firebase.js                 # Firebase Client initialization
    │   ├── auth.service.js
    │   ├── org.service.js
    │   ├── website.service.js
    │   ├── ticket.service.js
    │   ├── guide.service.js
    │   ├── billing.service.js
    │   ├── health.service.js
    │   └── audit.service.js
    │
    ├── schemas/                        # Zod Validation Schemas (in JS)
    │   ├── org.schema.js
    │   ├── website.schema.js
    │   ├── ticket.schema.js
    │   └── guide.schema.js
    │
    ├── context/                        # React Contexts
    │   ├── AuthContext.jsx
    │   └── CommandPaletteContext.jsx
    │
    └── constants/                      # Constants & Config
        ├── navigation.js
        ├── roles.js
        └── features.js
```

---

# Service Layer Architecture

All Firestore operations are encapsulated within specialized JavaScript domain services. Components never communicate directly with Firebase.

```
React Components / Custom Hooks (TanStack Query)
                   │
                   ▼
       Admin Service Layer (JavaScript)
  ┌────────────────┼────────────────┐
  ▼                ▼                ▼
orgService   websiteService   ticketService ...
  │                │                │
  └────────────────┬────────────────┘
                   │
         [Audit Logging Interceptor]
                   │
                   ▼
      Firestore / Firebase Storage
```

Every service mutation automatically invokes `auditService.logAction()` to guarantee an unbroken audit trail for administrative changes.

---

# Security Architecture

1. **Deny By Default**: Firestore Security Rules strictly block all write access unless authenticated token contains `token.role in ['SUPER_ADMIN', 'ADMIN', 'SUPPORT', 'CONTENT_MANAGER', 'BILLING_OPS']`.
2. **Client-Side Auth Guards**: `<ProtectedRoute allowedRoles={['SUPER_ADMIN', 'ADMIN']} />` components inspect user role claims before mounting route components.
3. **Audit Logging**: Destructive actions (deletions, suspensions, feature toggles, manual billing adjustments) are written to `/activityLogs` with immutable timestamps.
4. **Credential Isolation**: Website credentials, API keys, and sensitive tokens are encrypted and masked in the UI with copy-to-clipboard audit logging.

---

# Performance & Scaling Strategy

- **Vite Fast Bundling & Lazy Loading**: Dynamic route imports via `React.lazy()` and `Suspense` for instant bundle loading.
- **TanStack Query Caching**: Stale-while-revalidate caching for static datasets (Categories, Feature Definitions, Organization Lists).
- **Cursor-Based Pagination**: Firestore query pagination using `startAfter()` and query limits (25/50 items per page) to prevent expensive unbounded reads.
- **Optimistic UI Updates**: Instant visual feedback on ticket assignments, status updates, and feature toggles with rollback on failure.
- **Debounced Global Search**: Command Palette (`⌘K`) queries indexed fields with 200ms debounce.
