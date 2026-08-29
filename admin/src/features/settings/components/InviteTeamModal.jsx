import React from 'react'
import { useForm, Controller } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { teamInviteSchema } from '@/schemas/settings.schema'
import { ADMIN_ROLES } from '@/constants/roles'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog'
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from '@/components/ui/select'
import { Check, UserPlus } from 'lucide-react'

export function InviteTeamModal({ isOpen, onClose, onInvite, isInviting }) {
  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(teamInviteSchema),
    defaultValues: {
      email: '',
      displayName: '',
      role: ADMIN_ROLES.SUPPORT,
    },
  })

  const onSubmit = async (data) => {
    await onInvite(data)
    reset()
    onClose()
  }

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-md p-6 space-y-4">
        <DialogHeader>
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-xl bg-accent-subtle border border-accent/20 text-accent">
              <UserPlus className="w-4 h-4" />
            </div>
            <div>
              <DialogTitle className="text-sm font-bold text-text-primary">
                Invite Team Administrator
              </DialogTitle>
              <DialogDescription className="text-[11px] text-text-secondary">
                Grant platform administrative access and specify role scope.
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-3 pt-1">
          <div className="space-y-1">
            <label className="text-[11px] font-medium text-text-secondary">Full Name</label>
            <Input placeholder="e.g. Ananya Sharma" {...register('displayName')} />
            {errors.displayName && (
              <p className="text-[10px] text-destructive">{errors.displayName.message}</p>
            )}
          </div>

          <div className="space-y-1">
            <label className="text-[11px] font-medium text-text-secondary">Corporate Email Address</label>
            <Input placeholder="ananya@webbound.in" {...register('email')} />
            {errors.email && <p className="text-[10px] text-destructive">{errors.email.message}</p>}
          </div>

          <div className="space-y-1">
            <label className="text-[11px] font-medium text-text-secondary">Assigned Admin Role</label>
            <Controller
              control={control}
              name="role"
              render={({ field }) => (
                <Select value={field.value} onValueChange={field.onChange}>
                  <SelectTrigger className="w-full bg-surface">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value={ADMIN_ROLES.SUPER_ADMIN}>Super Admin — Full Platform Control</SelectItem>
                    <SelectItem value={ADMIN_ROLES.ADMIN}>Admin — Client &amp; Website Ops</SelectItem>
                    <SelectItem value={ADMIN_ROLES.SUPPORT}>Support Lead — Ticket Triage &amp; Health</SelectItem>
                    <SelectItem value={ADMIN_ROLES.CONTENT_MANAGER}>Content Lead — Help CMS &amp; Guides</SelectItem>
                    <SelectItem value={ADMIN_ROLES.BILLING_OPS}>Billing Ops — Invoices &amp; Subscriptions</SelectItem>
                  </SelectContent>
                </Select>
              )}
            />
          </div>

          <div className="flex justify-end gap-2 pt-3 border-t border-border">
            <Button type="button" variant="ghost" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit" isLoading={isInviting}>
              <Check className="w-3.5 h-3.5 mr-1" />
              Send Admin Invitation
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
