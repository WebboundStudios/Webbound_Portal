import React, { useState } from 'react'
import { StatusBadge } from '@/components/shared/StatusBadge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  Table,
  TableHeader,
  TableBody,
  TableHead,
  TableRow,
  TableCell,
} from '@/components/ui/table'
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from '@/components/ui/select'
import { useOrgUsers, useAddOrgUser } from '@/hooks/useOrganizations'
import { Users, UserPlus, Mail, Shield, KeyRound, Check } from 'lucide-react'

export function OrgUsersList({ orgId, orgName }) {
  const { data: users = [], isLoading } = useOrgUsers(orgId)
  const addUserMutation = useAddOrgUser()

  const [isAdding, setIsAdding] = useState(false)
  const [displayName, setDisplayName] = useState('')
  const [email, setEmail] = useState('')
  const [role, setRole] = useState('CLIENT_STAFF')
  const [resetSentFor, setResetSentFor] = useState(null)

  const handleAddUser = async (e) => {
    e.preventDefault()
    if (!displayName || !email) return

    await addUserMutation.mutateAsync({
      orgId,
      userData: { displayName, email, role },
    })

    setDisplayName('')
    setEmail('')
    setIsAdding(false)
  }

  const handleTriggerReset = (userEmail) => {
    setResetSentFor(userEmail)
    setTimeout(() => setResetSentFor(null), 3000)
  }

  return (
    <div className="rounded-xl border border-border bg-surface p-4 space-y-4 shadow-xs">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded-lg bg-accent-subtle text-accent border border-accent/20">
            <Users className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-xs font-semibold text-text-primary">Client User Accounts</h3>
            <p className="text-[11px] text-text-secondary">Active authenticated users for {orgName}</p>
          </div>
        </div>

        <Button size="xs" variant="secondary" onClick={() => setIsAdding(!isAdding)}>
          <UserPlus className="w-3.5 h-3.5 mr-1" />
          Add Client User
        </Button>
      </div>

      {/* Add User Drawer / Form */}
      {isAdding && (
        <form onSubmit={handleAddUser} className="p-3 bg-surface-overlay/50 border border-border rounded-xl space-y-3">
          <p className="text-xs font-semibold text-text-primary">Invite / Create Client User</p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
            <Input
              placeholder="Full Name (e.g. Aarav Mehta)"
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
              required
              className="bg-surface"
            />
            <Input
              type="email"
              placeholder="Email Address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="bg-surface"
            />
            <Select value={role} onValueChange={setRole}>
              <SelectTrigger className="h-9 bg-surface text-xs">
                <SelectValue placeholder="Select Role" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="CLIENT_OWNER">Client Owner (Full Access)</SelectItem>
                <SelectItem value="CLIENT_STAFF">Client Staff (Content & Leads)</SelectItem>
                <SelectItem value="CLIENT_VIEWER">Viewer (Read-only)</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="flex justify-end gap-2">
            <Button type="button" variant="ghost" size="xs" onClick={() => setIsAdding(false)}>
              Cancel
            </Button>
            <Button type="submit" size="xs" isLoading={addUserMutation.isPending}>
              Create User & Send Credentials
            </Button>
          </div>
        </form>
      )}

      {/* Users Table */}
      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow className="border-b border-border text-text-secondary text-[11px]">
              <TableHead className="pb-2 font-medium">User Name</TableHead>
              <TableHead className="pb-2 font-medium">Email / Contact</TableHead>
              <TableHead className="pb-2 font-medium">Role Access</TableHead>
              <TableHead className="pb-2 font-medium">Status</TableHead>
              <TableHead className="pb-2 font-medium text-right">Credentials</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody className="divide-y divide-border text-xs">
            {users.map((user) => (
              <TableRow key={user.id} className="hover:bg-surface-overlay/50 transition-colors">
                <TableCell className="py-2.5 font-medium text-text-primary">
                  {user.displayName}
                </TableCell>
                <TableCell className="py-2.5 font-mono text-[11px] text-text-secondary">
                  {user.email}
                </TableCell>
                <TableCell className="py-2.5">
                  <span className="px-2 py-0.5 rounded text-[10px] font-mono uppercase bg-surface-overlay border border-border text-text-secondary">
                    {user.role}
                  </span>
                </TableCell>
                <TableCell className="py-2.5">
                  <StatusBadge status={user.status || 'active'} />
                </TableCell>
                <TableCell className="py-2.5 text-right">
                  <Button
                    variant="ghost"
                    size="xs"
                    onClick={() => handleTriggerReset(user.email)}
                    className="text-accent hover:text-accent font-mono text-[10px]"
                  >
                    {resetSentFor === user.email ? (
                      <span className="text-success inline-flex items-center gap-1">
                        <Check className="w-3 h-3" /> Sent!
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1">
                        <KeyRound className="w-3 h-3" /> Reset Pass
                      </span>
                    )}
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}
