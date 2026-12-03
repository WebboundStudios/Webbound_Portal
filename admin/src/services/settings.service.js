import { ADMIN_ROLES } from '@/constants/roles'
import { logAdminAction } from './audit.service'

const INITIAL_TEAM_MEMBERS = [
  {
    id: 'usr-admin-001',
    displayName: 'Simerdeep Singh',
    email: 'admin@example.com',
    role: ADMIN_ROLES.SUPER_ADMIN,
    status: 'active',
    lastActive: 'Just now',
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150',
    joinedAt: '2026-01-10T00:00:00.000Z',
  },
  {
    id: 'usr-support-002',
    displayName: 'Rajesh Sharma',
    email: 'support@example.com',
    role: ADMIN_ROLES.SUPPORT,
    status: 'active',
    lastActive: '12 mins ago',
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150',
    joinedAt: '2026-02-15T00:00:00.000Z',
  },
  {
    id: 'usr-content-003',
    displayName: 'Neha Verma',
    email: 'content@example.com',
    role: ADMIN_ROLES.CONTENT_MANAGER,
    status: 'active',
    lastActive: '1 hour ago',
    avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150',
    joinedAt: '2026-03-01T00:00:00.000Z',
  },
  {
    id: 'usr-billing-004',
    displayName: 'Kavita Menon',
    email: 'billing@example.com',
    role: ADMIN_ROLES.BILLING_OPS,
    status: 'active',
    lastActive: '3 hours ago',
    avatarUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150',
    joinedAt: '2026-04-10T00:00:00.000Z',
  },
]

const INITIAL_PLATFORM_SETTINGS = {
  sessionTimeoutMinutes: 120,
  twoFactorEnforced: true,
  maintenanceMode: false,
  maintenanceMessage: 'The admin console is undergoing scheduled database maintenance.',
  notifyOnCriticalOutage: true,
  allowedIpRanges: ['103.44.12.0/24', '122.161.45.0/24'],
}

export async function getTeamMembers() {
  try {
    const stored = localStorage.getItem('webbound_team_members')
    if (stored) return JSON.parse(stored)
    localStorage.setItem('webbound_team_members', JSON.stringify(INITIAL_TEAM_MEMBERS))
    return INITIAL_TEAM_MEMBERS
  } catch {
    return INITIAL_TEAM_MEMBERS
  }
}

export async function inviteTeamMember(data) {
  const members = await getTeamMembers()
  const newMember = {
    id: `usr-${Date.now()}`,
    ...data,
    status: 'active',
    lastActive: 'Invited',
    avatarUrl: `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(data.displayName)}`,
    joinedAt: new Date().toISOString(),
  }

  members.push(newMember)
  localStorage.setItem('webbound_team_members', JSON.stringify(members))

  await logAdminAction({
    action: 'TEAM_MEMBER_INVITED',
    targetType: 'settings',
    targetId: newMember.id,
    targetName: newMember.displayName,
    details: `Invited new team administrator "${newMember.displayName}" (${newMember.email}) with role ${newMember.role}.`,
  })

  return newMember
}

export async function updateTeamMemberRole(id, newRole) {
  const members = await getTeamMembers()
  const index = members.findIndex((m) => m.id === id)
  if (index === -1) throw new Error(`Member ${id} not found`)

  const oldRole = members[index].role
  members[index].role = newRole
  localStorage.setItem('webbound_team_members', JSON.stringify(members))

  await logAdminAction({
    action: 'ADMIN_ROLE_UPDATED',
    targetType: 'settings',
    targetId: id,
    targetName: members[index].displayName,
    details: `Updated role for "${members[index].displayName}" from ${oldRole} to ${newRole}.`,
  })

  return members[index]
}

export async function removeTeamMember(id) {
  const members = await getTeamMembers()
  const member = members.find((m) => m.id === id)
  const filtered = members.filter((m) => m.id !== id)
  localStorage.setItem('webbound_team_members', JSON.stringify(filtered))

  await logAdminAction({
    action: 'TEAM_MEMBER_REMOVED',
    targetType: 'settings',
    targetId: id,
    targetName: member?.displayName || id,
    details: `Revoked administrative access for "${member?.displayName}".`,
  })

  return { success: true }
}

export async function getPlatformSettings() {
  try {
    const stored = localStorage.getItem('webbound_platform_settings')
    if (stored) return JSON.parse(stored)
    localStorage.setItem('webbound_platform_settings', JSON.stringify(INITIAL_PLATFORM_SETTINGS))
    return INITIAL_PLATFORM_SETTINGS
  } catch {
    return INITIAL_PLATFORM_SETTINGS
  }
}

export async function updatePlatformSettings(data) {
  const current = await getPlatformSettings()
  const updated = { ...current, ...data }
  localStorage.setItem('webbound_platform_settings', JSON.stringify(updated))

  await logAdminAction({
    action: 'PLATFORM_SETTINGS_UPDATED',
    targetType: 'settings',
    targetId: 'global-settings',
    targetName: 'Platform Security Settings',
    details: `Updated platform security configurations (2FA: ${data.twoFactorEnforced ? 'Enforced' : 'Optional'}, Maintenance: ${data.maintenanceMode ? 'ACTIVE' : 'OFF'}).`,
  })

  return updated
}
