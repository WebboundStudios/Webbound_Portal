import type { UserRole } from '@/types'

export const ROLES: Record<UserRole, UserRole> = {
  CLIENT: 'CLIENT',
  SUPER_ADMIN: 'SUPER_ADMIN',
} as const

/**
 * Role hierarchy (higher index = more permissions).
 * Used for permission checks — not implemented until Admin Dashboard phase.
 */
export const ROLE_HIERARCHY: UserRole[] = ['CLIENT', 'SUPER_ADMIN']
