import React, { lazy, Suspense } from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider } from '@/context/AuthContext'
import { ProtectedRoute } from '@/components/shared/ProtectedRoute'
import { AdminLayout } from '@/components/layout/AdminLayout'

// Lazy loaded Auth Pages
const LoginPage = lazy(() =>
  import('@/routes/auth/LoginPage').then((m) => ({ default: m.LoginPage }))
)
const ForgotPasswordPage = lazy(() =>
  import('@/routes/auth/ForgotPasswordPage').then((m) => ({ default: m.ForgotPasswordPage }))
)
const UnauthorizedPage = lazy(() =>
  import('@/routes/auth/UnauthorizedPage').then((m) => ({ default: m.UnauthorizedPage }))
)

// Lazy loaded Dashboard & Modules
const DashboardOverviewPage = lazy(() =>
  import('@/routes/dashboard/DashboardOverviewPage').then((m) => ({ default: m.DashboardOverviewPage }))
)
const OrganizationsListPage = lazy(() =>
  import('@/routes/dashboard/organizations/OrganizationsListPage').then((m) => ({ default: m.OrganizationsListPage }))
)
const CreateOrganizationPage = lazy(() =>
  import('@/routes/dashboard/organizations/CreateOrganizationPage').then((m) => ({ default: m.CreateOrganizationPage }))
)
const OrganizationDetailPage = lazy(() =>
  import('@/routes/dashboard/organizations/OrganizationDetailPage').then((m) => ({ default: m.OrganizationDetailPage }))
)
const WebsitesListPage = lazy(() =>
  import('@/routes/dashboard/websites/WebsitesListPage').then((m) => ({ default: m.WebsitesListPage }))
)
const WebsiteDetailPage = lazy(() =>
  import('@/routes/dashboard/websites/WebsiteDetailPage').then((m) => ({ default: m.WebsiteDetailPage }))
)
const TicketsListPage = lazy(() =>
  import('@/routes/dashboard/tickets/TicketsListPage').then((m) => ({ default: m.TicketsListPage }))
)
const TicketDetailPage = lazy(() =>
  import('@/routes/dashboard/tickets/TicketDetailPage').then((m) => ({ default: m.TicketDetailPage }))
)
const HelpCenterListPage = lazy(() =>
  import('@/routes/dashboard/help-center/HelpCenterListPage').then((m) => ({ default: m.HelpCenterListPage }))
)
const CreateArticlePage = lazy(() =>
  import('@/routes/dashboard/help-center/CreateArticlePage').then((m) => ({ default: m.CreateArticlePage }))
)
const EditArticlePage = lazy(() =>
  import('@/routes/dashboard/help-center/EditArticlePage').then((m) => ({ default: m.EditArticlePage }))
)
const BillingOverviewPage = lazy(() =>
  import('@/routes/dashboard/billing/BillingOverviewPage').then((m) => ({ default: m.BillingOverviewPage }))
)
const BroadcastListPage = lazy(() =>
  import('@/routes/dashboard/broadcast/BroadcastListPage').then((m) => ({ default: m.BroadcastListPage }))
)
const AssetVaultPage = lazy(() =>
  import('@/routes/dashboard/assets/AssetVaultPage').then((m) => ({ default: m.AssetVaultPage }))
)
const RoadmapsOverviewPage = lazy(() =>
  import('@/routes/dashboard/roadmaps/RoadmapsOverviewPage').then((m) => ({ default: m.RoadmapsOverviewPage }))
)
const AuditLogsPage = lazy(() =>
  import('@/routes/dashboard/audit-logs/AuditLogsPage').then((m) => ({ default: m.AuditLogsPage }))
)
const PlatformSettingsPage = lazy(() =>
  import('@/routes/dashboard/settings/PlatformSettingsPage').then((m) => ({ default: m.PlatformSettingsPage }))
)

function RouteLoadingFallback() {
  return (
    <div className="p-8 flex items-center justify-center min-h-[300px]">
      <div className="space-y-3 text-center">
        <div className="w-8 h-8 border-2 border-border border-t-accent rounded-full animate-spin mx-auto" />
        <p className="text-xs font-mono text-text-secondary">Loading module view...</p>
      </div>
    </div>
  )
}

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Suspense fallback={<RouteLoadingFallback />}>
          <Routes>
            {/* Public Auth Routes */}
            <Route path="/login" element={<LoginPage />} />
            <Route path="/forgot-password" element={<ForgotPasswordPage />} />
            <Route path="/unauthorized" element={<UnauthorizedPage />} />

            {/* Authenticated Admin Shell */}
            <Route
              element={
                <ProtectedRoute>
                  <AdminLayout />
                </ProtectedRoute>
              }
            >
              {/* Dashboard Overview */}
              <Route index element={<DashboardOverviewPage />} />

              {/* Organizations Module */}
              <Route path="organizations" element={<OrganizationsListPage />} />
              <Route path="organizations/new" element={<CreateOrganizationPage />} />
              <Route path="organizations/:orgId" element={<OrganizationDetailPage />} />

              {/* Websites & Deployments */}
              <Route path="websites" element={<WebsitesListPage />} />
              <Route path="websites/:websiteId" element={<WebsiteDetailPage />} />

              {/* Support Desk */}
              <Route path="tickets" element={<TicketsListPage />} />
              <Route path="tickets/:ticketId" element={<TicketDetailPage />} />

              {/* Help Center CMS */}
              <Route path="help-center" element={<HelpCenterListPage />} />
              <Route path="help-center/new" element={<CreateArticlePage />} />
              <Route path="help-center/:articleId" element={<EditArticlePage />} />

              {/* Billing & Invoices */}
              <Route path="billing" element={<BillingOverviewPage />} />

              {/* Broadcast Announcements */}
              <Route path="broadcast" element={<BroadcastListPage />} />

              {/* Master Asset Vault */}
              <Route path="assets" element={<AssetVaultPage />} />

              {/* Roadmaps & Changelogs */}
              <Route path="roadmaps" element={<RoadmapsOverviewPage />} />

              {/* Audit Logs & Security */}
              <Route path="audit-logs" element={<AuditLogsPage />} />

              {/* Platform Settings & Team Roles */}
              <Route path="settings" element={<PlatformSettingsPage />} />
            </Route>

            {/* Catch-all redirect */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Suspense>
      </AuthProvider>
    </BrowserRouter>
  )
}

export default App
