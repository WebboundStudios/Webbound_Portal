import React from 'react'
import {
  CreditCard,
  Building,
  CheckCircle2,
  FileCheck,
  ShieldCheck,
} from 'lucide-react'
import type { PaymentMethodInfo } from '../types/payments.types'

interface PaymentMethodCardProps {
  paymentMethod: PaymentMethodInfo
}

export function PaymentMethodCard({
  paymentMethod,
}: PaymentMethodCardProps) {
  return (
    <div className="p-6 sm:p-7 rounded-3xl bg-surface-card border border-border shadow-sm space-y-6 flex flex-col justify-between">
      <div className="space-y-4">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="space-y-0.5">
            <span className="text-[11px] font-bold uppercase tracking-wider text-text-tertiary">
              Payment & Tax Details
            </span>
            <h3 className="text-base font-bold text-text-primary">
              Primary Payment Method
            </h3>
          </div>

          <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-emerald-500 bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/20">
            <CheckCircle2 className="w-3 h-3" />
            <span>Default</span>
          </span>
        </div>

        {/* Card Mockup Visual */}
        <div className="p-4 rounded-2xl bg-surface border border-border space-y-3 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="font-mono text-sm font-bold text-accent">
              {paymentMethod.brand}
            </span>
            <CreditCard className="w-5 h-5 text-text-tertiary" />
          </div>

          <p className="font-mono text-lg font-bold text-text-primary tracking-widest">
            •••• •••• •••• {paymentMethod.last4}
          </p>

          <div className="flex items-center justify-between text-[11px] text-text-secondary">
            <span className="truncate pr-2">{paymentMethod.billingName}</span>
            <span className="font-mono flex-shrink-0">
              EXP {paymentMethod.expMonth}/{paymentMethod.expYear}
            </span>
          </div>
        </div>

        {/* GSTIN & Billing Address */}
        <div className="space-y-2 pt-2 border-t border-border text-xs">
          {paymentMethod.gstin && (
            <div className="flex items-center justify-between text-text-secondary">
              <span className="text-text-tertiary font-medium">GSTIN Tax ID:</span>
              <span className="font-mono font-bold text-text-primary">
                {paymentMethod.gstin}
              </span>
            </div>
          )}

          <div className="space-y-0.5 pt-1">
            <span className="text-text-tertiary font-medium text-[11px]">Registered Billing Address:</span>
            <p className="text-text-secondary leading-relaxed text-[11px]">
              {paymentMethod.billingAddress}
            </p>
          </div>
        </div>
      </div>

      <div className="pt-2 border-t border-border flex items-center justify-between text-[11px] text-text-tertiary">
        <div className="flex items-center gap-1.5">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
          <span>PCI-DSS Compliant Encryption</span>
        </div>
        <span className="text-accent font-medium">Auto-renew enabled</span>
      </div>
    </div>
  )
}
