export const ADMIN_ROLES = {
  SUPER_ADMIN: 'SUPER_ADMIN',
  ADMIN: 'ADMIN',
  SUPPORT: 'SUPPORT',
  CONTENT_MANAGER: 'CONTENT_MANAGER',
  BILLING_OPS: 'BILLING_OPS',
}

export const ALL_ADMIN_ROLES = Object.values(ADMIN_ROLES)

export const ROLE_LABELS = {
  [ADMIN_ROLES.SUPER_ADMIN]: 'Super Admin',
  [ADMIN_ROLES.ADMIN]: 'Operations Admin',
  [ADMIN_ROLES.SUPPORT]: 'Support Engineer',
  [ADMIN_ROLES.CONTENT_MANAGER]: 'Content Manager',
  [ADMIN_ROLES.BILLING_OPS]: 'Billing Ops',
}
