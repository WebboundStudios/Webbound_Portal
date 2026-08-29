import React from 'react'
import {
  Rocket,
  Shield,
  Zap,
  Tag,
  Calendar,
  Edit3,
  Trash2,
  Plus,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Empty } from '@/components/ui/empty'

export function ChangelogsList({
  changelogs = [],
  onEditChangelog,
  onDeleteChangelog,
  onOpenCreate,
  isLoading,
}) {
  if (isLoading) {
    return (
      <div className="rounded-xl border border-border bg-surface p-12 text-center space-y-3">
        <div className="w-8 h-8 border-2 border-border border-t-accent rounded-full animate-spin mx-auto" />
        <p className="text-xs text-text-secondary font-mono">Loading product releases...</p>
      </div>
    )
  }

  const getTypeBadge = (type) => {
    switch (type) {
      case 'major_release':
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-accent-subtle text-accent border border-accent/30">
            <Rocket className="w-3 h-3" /> Major Release
          </span>
        )
      case 'security_patch':
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-destructive-subtle text-destructive border border-destructive/30">
            <Shield className="w-3 h-3" /> Security Patch
          </span>
        )
      case 'performance_boost':
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-success-subtle text-success border border-success/30">
            <Zap className="w-3 h-3" /> Performance Boost
          </span>
        )
      default:
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-info-subtle text-info border border-info/30">
            <Tag className="w-3 h-3" /> Feature Update
          </span>
        )
    }
  }

  return (
    <div className="space-y-4">
      {/* Header Toolbar */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-sm font-bold text-text-primary">Product Release Timeline</h2>
          <p className="text-[11px] text-text-secondary">
            Published version notes synchronized with client portal changelogs.
          </p>
        </div>

        <Button size="sm" onClick={onOpenCreate}>
          <Plus className="w-3.5 h-3.5 mr-1" />
          Publish New Version Release
        </Button>
      </div>

      {changelogs.length === 0 ? (
        <div className="rounded-xl border border-border bg-surface p-8 shadow-xs">
          <Empty
            icon={<Rocket className="w-10 h-10 text-text-tertiary" />}
            title="No release notes published yet"
            description="Publish your first changelog entry to inform clients of new platform enhancements."
          />
        </div>
      ) : (
        <div className="space-y-4">
          {changelogs.map((log) => (
            <div
              key={log.id}
              className="rounded-xl border border-border bg-surface p-5 space-y-4 shadow-xs text-xs text-text-primary"
            >
              {/* Top Banner */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-border pb-3">
                <div className="flex items-center gap-2.5">
                  <span className="px-2.5 py-1 rounded-md bg-accent text-white font-mono font-bold text-xs shadow-xs">
                    {log.version}
                  </span>
                  <div>
                    <h3 className="font-bold text-sm text-text-primary">{log.title}</h3>
                    <p className="text-[11px] text-text-secondary flex items-center gap-2">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3 h-3 text-text-tertiary" />
                        {log.releaseDate}
                      </span>
                      <span>•</span>
                      <span>By {log.author}</span>
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  {getTypeBadge(log.type)}

                  <div className="flex items-center gap-1">
                    <Button
                      variant="ghost"
                      size="xs"
                      onClick={() => onEditChangelog(log)}
                    >
                      <Edit3 className="w-3.5 h-3.5 text-text-secondary" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="xs"
                      onClick={() => onDeleteChangelog(log.id)}
                    >
                      <Trash2 className="w-3.5 h-3.5 text-destructive" />
                    </Button>
                  </div>
                </div>
              </div>

              {/* Summary Description */}
              <p className="text-xs text-text-secondary leading-relaxed">{log.summary}</p>

              {/* Changelog Category Sections */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
                {(log.sections || []).map((sec, idx) => (
                  <div key={idx} className="p-3 rounded-lg bg-surface-overlay/50 border border-border space-y-1.5">
                    <h4 className="font-bold text-xs text-text-primary flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                      {sec.category}
                    </h4>
                    <ul className="space-y-1 pl-4 list-disc text-text-secondary text-[11px]">
                      {(sec.items || []).map((item, itemIdx) => (
                        <li key={itemIdx}>{item}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
