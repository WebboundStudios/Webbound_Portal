# Rules.md

# Webbound Management - Admin Dashboard Development Rules

---

# Purpose

This document defines the architectural boundaries, security policies, coding standards, and operational guidelines that must be strictly enforced while developing the **Webbound Admin Dashboard** using **React (JavaScript / Vite)**.

Because this application possesses elevated privileges across all client organizations and websites, security, data integrity, auditability, and disciplined code structure are non-negotiable.

---

# General Rules

- Read the project documentation (`admin/PRD.md`, `admin/Architecture.md`, `admin/Design.md`, `admin/Phases.md`) before writing any code.
- Build only the features specified in the **current active phase**.
- Complete one phase at a time and obtain approval before advancing.
- Prioritize clean architecture, high information density, and keyboard-first speed over quick, unstructured code.
- Always write production-ready, clean, modern ES6+ JavaScript code.

---

# Security & Authorization Rules

1. **Zero Client Trust**: Frontend UI checks are for user experience only. Every Firestore query, Cloud Function, and backend interaction must be secured by backend security rules or Firebase Admin role validation.
2. **Role Verification**: Always verify that the authenticated user possesses an administrative role claim (`SUPER_ADMIN`, `ADMIN`, `SUPPORT`, `CONTENT_MANAGER`, `BILLING_OPS`).
3. **Privilege Gating**:
   - Only `SUPER_ADMIN` may delete organizations, alter platform settings, or assign administrative roles.
   - Only `BILLING_OPS` and `SUPER_ADMIN` may modify invoices, subscriptions, and financial records.
   - Only `CONTENT_MANAGER`, `ADMIN`, and `SUPER_ADMIN` may publish help center guides and changelogs.
4. **Mandatory Audit Logging**: Every mutating administrative action (creating, updating, deleting, status toggling, or role altering) must automatically record an immutable audit log entry via `auditService.logAction()`.
5. **Credential Masking**: Plaintext API keys, passwords, and database secrets must never be rendered in the UI or stored unencrypted. Sensitive credentials must be masked with copy-to-clipboard actions logged in the audit trail.

---

# Code & JavaScript Standards

- Write clean, modern ESNext JavaScript (`import`/`export`, destructuring, async/await).
- Use **PropTypes** or **JSDoc** comments for complex component props and function signatures to maintain code clarity.
- Define runtime data schemas using **Zod** (`src/schemas/`) to validate all incoming and outgoing data payloads.
- Keep components small, modular, and single-purpose (`.jsx` for React components, `.js` for services/hooks/utils).
- Prefer composition over massive multi-hundred-line monolithic components.
- Delete dead, commented-out, or unused code immediately.

---

# Component & Architecture Rules

- UI components must **never** call Firebase Auth or Firestore SDKs directly.
- All backend operations must be encapsulated within dedicated service modules (`src/services/org.service.js`, `src/services/website.service.js`, `src/services/ticket.service.js`, etc.).
- Server state must be managed exclusively through **TanStack Query** (queries, mutations, invalidations).
- Forms must use **React Hook Form** with **Zod** resolvers for validation.
- All async actions must provide visual feedback: loading spinners/skeletons, success toasts, and human-readable error messages.

---

# UI & Ergonomics Standards

- Strictly follow the **Deep Obsidian Dark Mode** color tokens defined in `admin/Design.md`.
- Maintain high information density with compact table cells, concise badges, and collapsible side panels.
- Every interactive data table must support search, multi-column filtering, sorting, and keyboard navigation.
- Implement the global Command Palette (`⌘K`) for rapid page and resource discovery.
- Include thoughtful empty states for every list, table, and detail view.
- Skeleton loaders must be used during data fetching to prevent layout shifting.

---

# Firestore & Data Rules

- Never execute unbounded queries. Always enforce query `limit()` clauses and cursor-based pagination with `startAfter()`.
- Use compound indices for complex queries (e.g., filtering tickets by `status` + `priority` + `assignedTo`).
- Avoid deep subcollection nesting; use flat root collections with `organizationId` and `websiteId` foreign keys.
- Write operations must preserve document timestamps (`createdAt`, `updatedAt`, `updatedBy`).

---

# Error Handling Rules

- Technical Firebase error codes (`auth/user-not-found`, `permission-denied`, etc.) must be intercepted and translated into clear, actionable, user-friendly messages.
- Global Error Boundaries (`ErrorBoundary.jsx`) must wrap the router and major views to catch unexpected rendering exceptions gracefully.
- Critical operations (e.g., archiving an organization, bulk status updates) must require explicit confirmation dialogs before execution.

---

# Things the AI Must Never Do

- **Never** write code outside the current active development phase.
- **Never** bypass Firestore Security Rules or assume client-side validation is sufficient.
- **Never** directly modify the Firestore database without triggering an audit log record.
- **Never** hardcode mock data where live Firebase services belong.
- **Never** mix administrative logic directly into client portal code (`/client`). Keep `/admin` and `/client` strictly modular.
- **Never** introduce unnecessary or redundant npm packages when standard utilities or shadcn/ui-inspired primitives suffice.
