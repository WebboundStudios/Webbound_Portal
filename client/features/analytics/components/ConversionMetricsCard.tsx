import React from 'react'
import {
  FileText,
  MessageCircle,
  Phone,
  Download,
  Target,
  Sparkles,
  ArrowUpRight,
} from 'lucide-react'
import type { ConversionGoalItem } from '../types/analytics.types'

interface ConversionMetricsCardProps {
  conversions: ConversionGoalItem[]
}

export function ConversionMetricsCard({ conversions }: ConversionMetricsCardProps) {
  const getGoalIcon = (iconName: string) => {
    switch (iconName) {
      case 'FileText':
        return FileText
      case 'MessageCircle':
        return MessageCircle
      case 'Phone':
        return Phone
      case 'Download':
        return Download
      default:
        return Target
    }
  }

  const totalConversions = conversions.reduce((acc, c) => acc + c.count, 0)

  return (
    <div className="p-5 sm:p-6 rounded-2xl bg-surface-card border border-border space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-sm font-bold text-text-primary flex items-center gap-2">
            <span>Lead Inquiries & Conversion Goals</span>
            <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold bg-accent-subtle text-accent border border-accent/20">
              {totalConversions} Total Actions
            </span>
          </h3>
          <p className="text-xs text-text-secondary">
            Direct client engagement actions triggered across contact forms, chats, and calls
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
        {conversions.map((goal) => {
          const Icon = getGoalIcon(goal.icon)

          return (
            <div
              key={goal.name}
              className="p-4 rounded-xl bg-surface border border-border space-y-2 hover:border-border-strong transition-colors"
            >
              <div className="flex items-center justify-between">
                <div className="w-8 h-8 rounded-lg bg-accent-subtle border border-accent/20 text-accent flex items-center justify-center">
                  <Icon className="w-4 h-4" />
                </div>
                <span className="text-xs font-semibold text-emerald-500">
                  {goal.conversionRate} conv.
                </span>
              </div>

              <div className="space-y-0.5">
                <p className="text-lg font-bold text-text-primary">
                  {goal.count.toLocaleString()}
                </p>
                <p className="text-xs text-text-secondary font-medium truncate">
                  {goal.name}
                </p>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
