# Rules.md

# Webbound Management - AI Development Rules

---

# Purpose

This document defines the coding standards, architectural boundaries, security requirements, and development rules that must be followed throughout the project.

Always prioritize **maintainability, scalability, performance, security, and clean architecture** over writing code quickly.

---

# General Rules

- Follow the project documentation before writing code.
- Build only the current requested feature.
- Keep the architecture extensible for future features.
- Never over-engineer.
- Prefer reusable solutions over duplicate code.
- Write production-quality code only.

---

# Project Scope

Current Scope:

- Client Dashboard

Future Scope:

- Admin Dashboard

Do **NOT** implement future features unless explicitly requested.

Future features may influence architecture but must not influence implementation.

---

# Tech Stack

Always use:

- Next.js (App Router)
- TypeScript
- Tailwind CSS
- shadcn/ui
- Framer Motion
- Firebase Authentication
- Firestore
- Firebase Storage
- React Hook Form
- Zod
- TanStack Query
- Lucide React
- Recharts


---

# Code Standards

- Use strict TypeScript.
- Never use `any`.
- Prefer interfaces over unnecessary types.
- Keep functions small and focused.
- Use meaningful names.
- Remove dead code.
- Avoid unnecessary comments.
- Favor composition over large components.

---

# Component Rules

Components should:

- Have a single responsibility.
- Be reusable whenever possible.
- Stay small and readable.
- Never contain business logic.
- Never communicate directly with Firebase.

Business logic belongs in services.

---

# Folder Rules

Keep code organized by feature.

Do not mix unrelated files.

Every feature should have its own:

- components
- hooks
- services
- schemas
- types
- constants

Shared code belongs in `packages`.

---

# Firebase Rules

- Use a single Firebase project.
- Never initialize Firebase multiple times.
- Access Firebase only through shared services.
- Optimize reads and writes.
- Keep Firestore queries efficient.
- Avoid unnecessary listeners.

---

# Firestore Rules

Every document should contain ownership information.

Example:

- organizationId
- websiteId
- createdAt
- updatedAt
- createdBy

Design collections for scalability.

Avoid deeply nested collections unless necessary.

---

# Security Rules

Security is enforced by Firestore Rules, not the frontend.

Default policy:

**Deny everything.**

Only explicitly allowed operations should succeed.

Clients must never:

- Access another organization's data.
- Modify another website.
- Read another client's invoices.
- Upload files outside their organization.
- Modify subscriptions.

Future roles must remain expandable.

---

# Performance Rules

- Lazy load heavy components.
- Optimize Firestore reads.
- Cache server data.
- Use Server Components where appropriate.
- Minimize Client Components.
- Paginate large datasets.
- Avoid unnecessary renders.

Performance should never be sacrificed for convenience.

---

# UI Rules

The dashboard should feel premium.

Avoid generic layouts.

Use:

- Proper spacing
- Consistent typography
- Smooth animations
- Skeleton loaders
- Empty states
- Hover interactions
- Responsive layouts

Prefer shadcn/ui components whenever appropriate.

---

# Forms

Every form should include:

- Validation
- Loading state
- Success state
- Error state
- Disabled submit while processing
- User-friendly error messages

Use:

- React Hook Form
- Zod

---

# Error Handling

Every async operation must handle:

- Loading
- Success
- Error
- Retry
- Empty state

Never expose raw Firebase errors to users.

Convert technical errors into understandable messages.

---

# State Management

Use:

- TanStack Query → Server state
- React Hooks → Local state

Avoid unnecessary global state.

Only introduce Context when multiple components genuinely require shared state.

---

# Accessibility

Ensure:

- Keyboard navigation
- Proper labels
- Focus states
- Semantic HTML
- Sufficient color contrast
- Responsive layouts

Accessibility should never be treated as optional.

---

# Feature Development Rules

Build features one phase at a time.

Do not build unrelated pages, APIs, components, or collections.

Feature visibility should always depend on the website's enabled features.

Avoid hardcoded feature checks.

---

# Documentation Rules

Update project documentation whenever architecture or implementation changes.

When development begins:

- Create `Memory.md`.
- Update it after every completed task.

---

# Things the AI Must Never Do

- Do not generate code outside the current phase.
- Do not implement future features without approval.
- Do not duplicate logic.
- Do not hardcode data that belongs in Firebase.
- Do not bypass Firestore Security Rules.
- Do not expose secrets or API keys.
- Do not access Firebase directly from UI components.
- Do not introduce unnecessary dependencies.
- Do not create placeholder pages or components that are not part of the current scope.
- Do not refactor unrelated code unless requested.

---

# Guiding Principles

Every decision should prioritize:

1. Security
2. Simplicity
3. Scalability
4. Maintainability
5. Performance
6. Reusability
7. User Experience

If multiple solutions exist, choose the one that is simplest while still supporting future growth.