import React from 'react'
import { Link } from 'react-router-dom'
import { CreateOrgWizard } from '@/features/organizations/components/CreateOrgWizard'
import { Button } from '@/components/ui/button'
import { ArrowLeft } from 'lucide-react'

export function CreateOrganizationPage() {
  return (
    <div className="space-y-6">
      {/* Top Header */}
      <div className="flex items-center justify-between pb-3 border-b border-border">
        <div className="flex items-center gap-3">
          <Link to="/organizations">
            <Button variant="ghost" size="xs" className="h-8 w-8 p-0">
              <ArrowLeft className="w-4 h-4" />
            </Button>
          </Link>
          <div>
            <h1 className="text-xl font-bold text-text-primary">Onboard Client Organization</h1>
            <p className="text-xs text-text-secondary">
              Follow the multi-step wizard to provision a new client organization, website registry, and client owner credentials.
            </p>
          </div>
        </div>
      </div>

      {/* Wizard */}
      <CreateOrgWizard />
    </div>
  )
}
