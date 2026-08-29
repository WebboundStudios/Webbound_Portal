# PRD.md

# Webbound Management - Admin Dashboard Product Requirements Document

---

# Project Overview

## Project Name

**Webbound Management — Admin Dashboard**

---

## Vision

The **Webbound Admin Dashboard** is the centralized operational command center built exclusively for the Webbound agency team (Super Admins, Account Managers, Support Engineers, Content Specialists, and Billing Ops).

While the Client Dashboard gives customers visibility into their single organization and website, the Admin Dashboard empowers Webbound to manage hundreds of client organizations, configure dynamic website feature registries, process and resolve support tickets, manage billing and invoices, author help documentation, dispatch broadcast notifications, monitor global website health and uptime, and oversee all agency workflows from a single, high-performance interface.

The application must match the speed, visual polish, and ergonomics of world-class operational consoles like **Stripe Dashboard**, **Linear**, **Vercel**, **Raycast**, and **Retool**.

---

# Objectives

The Admin Dashboard should allow the Webbound team to:

- Manage all Client Organizations and User Accounts
- Create, configure, and monitor client Websites
- Dynamically toggle and configure Feature Registries per website
- Receive, triage, assign, update, and resolve Support Tickets
- Author, edit, publish, categorize, and tag Help Center Guides & Video Tutorials
- Track Client Subscriptions, Invoices, and Payment Statuses
- Dispatch Broadcast Announcements and emergency outage banners
- Monitor real-time Website Health (Domain, Uptime, SSL, CMS Usage, Storage)
- Oversee Lead generation pipelines across all client sites
- Review and upload Client Documents, Brand Assets, and Contracts
- Publish Website Changelogs, Timelines, and Maintenance logs
- Plan Website Roadmaps and track client feature requests
- View aggregated agency-wide and per-client Analytics
- Inspect immutable System Audit & Activity Logs
- Manage Admin Roles and Permissions

---

# Target Users & Roles

## 1. Super Admin (Webbound Founders / Lead Engineers)
- Full unconstrained access to all organizations, websites, billing, settings, team permissions, security rules, and audit logs.
- Can delete or archive organizations, promote/demote team members, and configure global platform constants.

## 2. Account / Project Manager
- Manages client onboarding, timelines, roadmap approvals, deliverables, contracts, and communication.
- Can create organizations, update client details, post announcements, and manage website milestones.

## 3. Support Engineer
- Triages, investigates, updates status, adds internal notes, and responds to client support tickets and bug reports.
- Monitors uptime, website health, CMS storage limits, and error alerts.

## 4. Content & Documentation Manager
- Authors and maintains Help Center step-by-step guides, video tutorials, and feature documentation.
- Publishes website changelogs, maintenance history logs, and knowledge base articles.

## 5. Billing & Operations Specialist
- Oversees subscription renewals, invoices, manual payment verification, payment history, and financial records.

---

# Product Goals

The Admin Dashboard should:

- Eliminate manual database queries or direct Firebase console editing for daily operations.
- Provide a unified single pane of glass for all client websites and support queues.
- Standardize customer onboarding and feature activation workflows.
- Drastically speed up ticket resolution times with internal notes and status pipelines.
- Keep client feature registries strictly synchronized with client UI capabilities.
- Provide full operational auditability for every administrative action.
- Deliver lightning-fast keyboard-first navigation (`⌘K` Command Palette).

---

# Core Modules

## 1. Authentication & Role-Based Access Control (RBAC)

### Features
- Secure Admin Login with email/password and MFA support.
- Firebase Custom Claims verification for administrative roles:
  - `SUPER_ADMIN`
  - `ADMIN`
  - `SUPPORT`
  - `CONTENT_MANAGER`
  - `BILLING_OPS`
- Session persistence and auto-lock after inactivity.
- Password reset and team invite flows.
- Strict route protection and unauthorized access redirection.

---

## 2. Organization & Client Management

### Features
- Organization Directory (searchable, filterable by status, plan, creation date, tier).
- Organization Profile:
  - Business Name, Slug, Logo, Primary Contact, Phone, Email, Address, GST/Tax ID.
  - Linked Website(s).
  - Assigned Account Manager.
  - Subscription Plan & Billing Status.
  - Active Users & Client Permissions.
- Create Organization Wizard (sets up Firestore records, creates primary client user, initializes storage directories).
- Edit, Suspend, Reactivate, or Archive Organization.
- Client User Management (reset passwords, send login credentials, update profile).

---

## 3. Website & Feature Registry Engine

### Features
- Global Website Directory (filter by platform, hosting, CMS, health status, feature set).
- Website Detail Inspector:
  - Domain Name(s), Production URL, Staging URL, Repo Link, Hosting Provider, CMS Type.
  - Associated Organization.
  - Website Type (e.g., Portfolio, E-commerce, Corporate, Restaurant, Agency).
- Dynamic Feature Registry Editor:
  - Master toggles for individual features: `Blog`, `Portfolio`, `Gallery`, `FAQ`, `Team`, `Careers`, `Case Studies`, `Booking`, `Testimonials`, `E-commerce`, `Contact Forms`, `Custom CMS`.
  - Feature-specific configuration metadata (e.g., max blog posts, booking provider URL, CMS schema IDs).
  - Real-time sync with Client Dashboard (client UI instantly reflects enabled features).
- Website Credential Vault (encrypted storage for DNS, domain registrar, CMS keys, third-party tokens with audit access logs).

---

## 4. Support Desk & Ticket Command Center

### Features
- Unified Ticket Inbox:
  - Filter by Status (`Open`, `In Progress`, `Pending Client`, `Resolved`, `Closed`).
  - Filter by Priority (`Low`, `Medium`, `High`, `Urgent`).
  - Filter by Category (`Bug Report`, `Change Request`, `Feature Request`, `Billing`, `General`).
  - Filter by Organization or Website.
- Ticket Detail View:
  - Ticket metadata, client details, browser/device info, attachments.
  - Public reply thread (visible to client).
  - Private internal team notes (visible only to Webbound staff).
  - Assignee selection (assign to specific team member).
  - Status transition controls and priority escalation.
  - Resolution summary and time tracking.
- Client Feedback Review:
  - View post-resolution satisfaction ratings and feedback comments from clients.

---

## 5. Help Center & Knowledge Base CMS

### Features
- Guide Editor with rich markdown, step-by-step blocks, image uploads, and YouTube video embeds.
- Guide Metadata Management:
  - Title, Slug, Short Description, Category.
  - Target Feature Tag (e.g., `Blog`, `Gallery`, `Booking`) — guides automatically map to clients with that feature enabled.
  - Target Website Types (e.g., `Restaurant`, `All`, `E-commerce`).
  - Estimated Reading Time, Step Count.
  - Published / Draft status toggle.
- Category Management (create, reorder, icon assignment).
- Guide Analytics (view counts, helpfulness ratings).

---

## 6. Billing & Invoicing Operations

### Features
- Subscription Overview (Active, Trial, Past Due, Canceled, Custom Maintenance Plans).
- Invoice Manager:
  - Create manual invoice records (Invoice Number, Org, Amount, Due Date, Items Breakdown, PDF upload).
  - Mark Invoices as `Paid`, `Unpaid`, `Overdue`, `Void`.
  - Download and email invoice PDFs to client billing contacts.
- Payment History Tracking:
  - Log offline payments (Bank Transfer, UPI, Cheque, Stripe/Razorpay reference).
  - Payment reconciliation notes.
- Maintenance & Renewal Alerts (flag upcoming renewals within 30/15/7 days).

---

## 7. Broadcasts & Notification Dispatcher

### Features
- System Notification Composer:
  - Send direct notification to a specific Organization or broadcast to All Organizations.
  - Type selection (`Info`, `Warning`, `Alert`, `Success`, `Maintenance`).
  - Action link / URL redirect configuration.
  - Delivery channels: In-app badge, dashboard banner, email trigger.
- Emergency Banner Management:
  - Create global or per-organization urgent alert banners (e.g., Scheduled Downtime, Third-Party Outage).
  - Start time, expiration time, dismissible toggle, banner severity styling.
- Notification History & delivery status audit.

---

## 8. Global Website Health & System Monitoring

### Features
- Global Health Matrix (grid view of all active client websites with health status indicators).
- Metrics Tracking per Website:
  - Domain Expiry & DNS Status.
  - Uptime & Response Time (latency graphs).
  - SSL Certificate Validity & Renewal Countdown.
  - CMS Storage & Bandwidth Quotas.
  - Last Deployment Timestamp & Status.
- Incident Management:
  - Log website downtime incidents, root cause, resolution steps, and time to recovery.

---

## 9. Global Analytics & Lead Overview

### Features
- Aggregate Agency Metrics:
  - Total active client websites, total monthly page views across all clients, total leads captured.
- Individual Client Analytics Inspector:
  - View client traffic trends, page views, top referrers, device/country breakdowns.
  - Lead conversion funnels (form submissions, WhatsApp clicks, call clicks).
- Lead Repository Inspector:
  - Search and inspect incoming leads per client for debugging or client reporting assistance.

---

## 10. Documents & Brand Asset Vault

### Features
- Master Document Manager:
  - Upload signed contracts, proposals, scope of work documents, and handover certificates to organization vaults.
  - Set document visibility (Client Visible vs Admin Internal).
- Brand Asset Manager:
  - Upload official logos, font packages, vector assets, and brand guidelines for each client.
  - Generate temporary secure download URLs.

---

## 11. Website Roadmap & Changelog Management

### Features
- Roadmap Kanban Board:
  - Manage feature request pipeline (`Requested`, `Approved`, `In Development`, `Testing`, `Completed`).
  - Convert client feature requests into active roadmap items with target release quarters.
- Changelog Publisher:
  - Publish public release notes and version changelogs per website (e.g., "Updated Hero Section", "Integrated New Booking Engine").
  - Categorize entries (`New Feature`, `Improvement`, `Bug Fix`, `Maintenance`).
- Maintenance History Logger:
  - Log completed scheduled maintenance, plugin updates, security patches, and optimizations.

---

## 12. Client Onboarding & Launch Checklist Manager

### Features
- Launch Readiness Tracker:
  - Interactive verification checklist for upcoming launches (Domain Connected, Analytics Live, SSL Active, Forms Verified, Mobile QA, SEO Metas, Favicon, Redirects).
  - Mark checklist items as complete with timestamps and responsible team member.
- Onboarding Tour Manager:
  - Configure onboarding welcome video and guide steps for newly created client accounts.

---

## 13. System Audit & Activity Logs

### Features
- Immutable Audit Trail:
  - Logs all administrative actions: `USER_CREATED`, `ORG_UPDATED`, `FEATURE_TOGGLED`, `TICKET_RESOLVED`, `INVOICE_GENERATED`, `BANNER_PUBLISHED`.
  - Records: Timestamp, Admin Actor UID/Email, Target Resource Type, Target Resource ID, Old Value, New Value, IP/User Agent.
- Searchable & Filterable log table with JSON diff inspector.

---

# Non-Functional Requirements

## Performance
- Global search / Command Palette (`⌘K`) responses under 100ms.
- Virtualized lists / paginated tables for handling thousands of records.
- Heavy administrative queries optimized with compound Firestore indices.
- Fast optimistic UI updates for ticket status changes and feature toggling.

## Security & Compliance
- Zero Trust Administrative Access: Every mutation validated against user claims on both client and backend security rules.
- Role-based UI masking (e.g., Billing Ops cannot alter website feature registries; Content Managers cannot modify billing).
- Encrypted storage for sensitive third-party credentials.
- Immutable, tamper-proof activity logging for all destructive operations.

## Reliability & Usability
- Keyboard ergonomics: full keyboard shortcut map for navigation, search, ticket triage, and modal controls.
- Real-time synchronization via Firestore snapshot listeners for critical queues (Support Tickets, Emergency Alerts).
- Robust empty states, skeleton loaders, and contextual error handling with retry actions.

---

# Success Metrics

The Admin Dashboard will be considered successful if it:

- Reduces client onboarding and website setup time from days to under 15 minutes.
- Slashes ticket triage and resolution cycle time by 50%.
- Eliminates manual developer intervention for toggling client features and publishing guides.
- Provides 100% visibility into client website uptime, health, and renewals across the agency.
- Delivers a flawless, unified administrative workflow for all Webbound team members.
