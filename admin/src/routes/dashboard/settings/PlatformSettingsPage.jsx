import React, { useState } from 'react'
import {
  useTeamMembers,
  usePlatformSettings,
  useInviteTeamMember,
  useUpdateTeamMemberRole,
  useRemoveTeamMember,
  useUpdatePlatformSettings,
} from '@/hooks/useSettings'
import { TeamMembersList } from '@/features/settings/components/TeamMembersList'
import { InviteTeamModal } from '@/features/settings/components/InviteTeamModal'
import { SecuritySettingsCard } from '@/features/settings/components/SecuritySettingsCard'
import { AgencyProfileSettingsCard } from '@/features/settings/components/AgencyProfileSettingsCard'
import { IntegrationsSettingsCard } from '@/features/settings/components/IntegrationsSettingsCard'
import { Users, Building2, ShieldCheck, Cpu } from 'lucide-react'

export function PlatformSettingsPage() {
  const [activeTab, setActiveTab] = useState('team') // 'team' | 'agency' | 'security' | 'integrations'
  const [isInviteOpen, setIsInviteOpen] = useState(false)

  const { data: teamMembers = [], isLoading: isTeamLoading } = useTeamMembers()
  const { data: settings, isLoading: isSettingsLoading } = usePlatformSettings()

  const inviteMemberMutation = useInviteTeamMember()
  const updateRoleMutation = useUpdateTeamMemberRole()
  const removeMemberMutation = useRemoveTeamMember()
  const updateSettingsMutation = useUpdatePlatformSettings()

  const handleInvite = async (data) => {
    await inviteMemberMutation.mutateAsync(data)
  }

  const handleUpdateRole = async (id, role) => {
    await updateRoleMutation.mutateAsync({ id, role })
  }

  const handleRemoveMember = async (id) => {
    await removeMemberMutation.mutateAsync(id)
  }

  const handleUpdateSettings = async (data) => {
    await updateSettingsMutation.mutateAsync(data)
  }

  const tabs = [
    { id: 'team', label: 'Team & RBAC Roles', icon: Users },
    { id: 'agency', label: 'Agency & Invoicing Profile', icon: Building2 },
    { id: 'security', label: 'Security & Session Policies', icon: ShieldCheck },
    { id: 'integrations', label: 'Connected Infrastructure', icon: Cpu },
  ]

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between pb-2 border-b border-border">
        <div>
          <h1 className="text-xl font-bold text-text-primary tracking-tight">
            Platform Settings & Agency Controls
          </h1>
          <p className="text-xs text-text-secondary mt-0.5">
            Manage administrative personnel, RBAC assignments, agency invoice details, and security policies.
          </p>
        </div>
      </div>

      {/* Tabs Navigation */}
      <div className="flex items-center gap-2 border-b border-border overflow-x-auto">
        {tabs.map((tab) => {
          const Icon = tab.icon
          const isActive = activeTab === tab.id
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`px-3.5 py-2 text-xs font-semibold border-b-2 transition-all flex items-center gap-1.5 cursor-pointer whitespace-nowrap ${
                isActive
                  ? 'border-accent text-accent'
                  : 'border-transparent text-text-secondary hover:text-text-primary'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{tab.label}</span>
            </button>
          )
        })}
      </div>

      {/* Tab Panels */}
      {activeTab === 'team' && (
        <TeamMembersList
          members={teamMembers}
          onUpdateRole={handleUpdateRole}
          onRemoveMember={handleRemoveMember}
          onOpenInvite={() => setIsInviteOpen(true)}
          isLoading={isTeamLoading}
        />
      )}

      {activeTab === 'agency' && (
        <AgencyProfileSettingsCard
          settings={settings}
          onUpdateSettings={handleUpdateSettings}
          isUpdating={updateSettingsMutation.isPending}
        />
      )}

      {activeTab === 'security' && (
        <SecuritySettingsCard
          settings={settings}
          onUpdateSettings={handleUpdateSettings}
          isUpdating={updateSettingsMutation.isPending}
        />
      )}

      {activeTab === 'integrations' && (
        <IntegrationsSettingsCard />
      )}

      {/* Invite Admin Modal */}
      <InviteTeamModal
        isOpen={isInviteOpen}
        onClose={() => setIsInviteOpen(false)}
        onInvite={handleInvite}
        isInviting={inviteMemberMutation.isPending}
      />
    </div>
  )
}
