import React from 'react'
import { ADMIN_ROLES } from '@/constants/roles'
import { Shield, Trash2, Plus, UserCheck, ShieldCheck } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from '@/components/ui/select'

export function TeamMembersList({
  members = [],
  onUpdateRole,
  onRemoveMember,
  onOpenInvite,
  isLoading,
}) {
  const roleOptions = [
    { value: ADMIN_ROLES.SUPER_ADMIN, label: 'Super Admin (Full Access)' },
    { value: ADMIN_ROLES.ADMIN, label: 'Platform Admin' },
    { value: ADMIN_ROLES.SUPPORT, label: 'Support Lead' },
    { value: ADMIN_ROLES.CONTENT_MANAGER, label: 'Content Lead' },
    { value: ADMIN_ROLES.BILLING_OPS, label: 'Billing Ops' },
  ]

  const getRoleBadge = (role) => {
    switch (role) {
      case ADMIN_ROLES.SUPER_ADMIN:
        return (
          <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-accent-subtle text-accent border border-accent/30">
            SUPER ADMIN
          </span>
        )
      case ADMIN_ROLES.SUPPORT:
        return (
          <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-info-subtle text-info border border-info/30">
            SUPPORT LEAD
          </span>
        )
      case ADMIN_ROLES.CONTENT_MANAGER:
        return (
          <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-success-subtle text-success border border-success/30">
            CONTENT LEAD
          </span>
        )
      case ADMIN_ROLES.BILLING_OPS:
        return (
          <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-warning-subtle text-warning border border-warning/30">
            BILLING OPS
          </span>
        )
      default:
        return (
          <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-surface-overlay text-text-secondary border border-border">
            ADMIN
          </span>
        )
    }
  }

  const handleDelete = (member) => {
    const confirmed = window.confirm(`Revoke administrative access for ${member.displayName}?`)
    if (confirmed) {
      onRemoveMember(member.id)
    }
  }

  return (
    <div className="rounded-xl border border-border bg-surface p-5 space-y-4 shadow-xs text-xs text-text-primary">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-border pb-3">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-xl bg-accent-subtle border border-accent/20 text-accent">
            <Shield className="w-4 h-4" />
          </div>
          <div>
            <h3 className="font-semibold text-xs text-text-primary">
              Administrative Team & RBAC Permissions
            </h3>
            <p className="text-[11px] text-text-secondary">
              Manage internal team members, access roles, and granular security levels.
            </p>
          </div>
        </div>

        <Button size="sm" onClick={onOpenInvite} className="h-8 text-xs gap-1">
          <Plus className="w-3.5 h-3.5" />
          <span>Invite Admin</span>
        </Button>
      </div>

      <div className="divide-y divide-border">
        {members.map((member) => (
          <div
            key={member.id}
            className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-surface-overlay/30 px-2 rounded-xl transition-colors"
          >
            {/* Member Info */}
            <div className="flex items-center gap-3 min-w-0">
              <Avatar size="default" className="border border-border">
                <AvatarImage src={member.avatarUrl} alt={member.displayName} />
                <AvatarFallback className="bg-accent-subtle text-accent font-bold text-xs">
                  {member.displayName?.slice(0, 2).toUpperCase() || 'AD'}
                </AvatarFallback>
              </Avatar>
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-text-primary truncate">
                    {member.displayName}
                  </span>
                  {getRoleBadge(member.role)}
                </div>
                <p className="text-[11px] text-text-tertiary flex items-center gap-2 font-mono mt-0.5">
                  <span>{member.email}</span>
                  <span>•</span>
                  <span>Last active: {member.lastActive || 'Today'}</span>
                </p>
              </div>
            </div>

            {/* Role Switcher & Delete */}
            <div className="flex items-center gap-2 self-end sm:self-auto shrink-0">
              <Select
                value={member.role}
                onValueChange={(newRole) => onUpdateRole(member.id, newRole)}
              >
                <SelectTrigger className="h-8 bg-surface text-xs min-w-[150px]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {roleOptions.map((opt) => (
                    <SelectItem key={opt.value} value={opt.value}>
                      {opt.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              {member.role !== ADMIN_ROLES.SUPER_ADMIN ? (
                <Button
                  variant="ghost"
                  size="xs"
                  onClick={() => handleDelete(member)}
                  className="h-8 w-8 p-0 text-text-tertiary hover:text-destructive"
                  title="Remove from Team"
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              ) : (
                <div className="w-8 flex items-center justify-center text-text-tertiary" title="Owner (Protected)">
                  <ShieldCheck className="w-4 h-4 text-accent" />
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
