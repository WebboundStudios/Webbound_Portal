import React, { useState } from 'react'
import {
  ChevronLeft,
  ChevronRight,
  Edit3,
  Trash2,
  ThumbsUp,
  Globe,
  Lock,
  Plus,
  Layers,
  GripVertical,
  MoveHorizontal,
} from 'lucide-react'

export function KanbanBoard({
  items = [],
  onStageChange,
  onEditItem,
  onDeleteItem,
  onOpenCreate,
}) {
  const [draggedItem, setDraggedItem] = useState(null)
  const [dragOverColId, setDragOverColId] = useState(null)

  const columns = [
    {
      id: 'under_review',
      title: 'Under Review',
      dotColor: 'bg-text-tertiary',
      borderColor: 'border-border',
    },
    {
      id: 'planned',
      title: 'Planned Sprints',
      dotColor: 'bg-accent',
      borderColor: 'border-accent/30',
    },
    {
      id: 'in_progress',
      title: 'In Active Engineering',
      dotColor: 'bg-info',
      borderColor: 'border-info/30',
    },
    {
      id: 'completed',
      title: 'Live in Production',
      dotColor: 'bg-success',
      borderColor: 'border-success/30',
    },
  ]

  const stageOrder = ['under_review', 'planned', 'in_progress', 'completed']

  const handleShiftStage = (e, item, direction) => {
    e?.preventDefault()
    e?.stopPropagation()
    const currentIndex = stageOrder.indexOf(item.stage)
    const nextIndex = direction === 'next' ? currentIndex + 1 : currentIndex - 1
    if (nextIndex >= 0 && nextIndex < stageOrder.length) {
      onStageChange(item.id, stageOrder[nextIndex])
    }
  }

  // Drag Handlers
  const handleDragStart = (e, item) => {
    setDraggedItem(item)
    e.dataTransfer.setData('text/plain', item.id)
    e.dataTransfer.effectAllowed = 'move'
  }

  const handleDragEnd = () => {
    setDraggedItem(null)
    setDragOverColId(null)
  }

  const handleDragOver = (e, colId) => {
    e.preventDefault()
    e.dataTransfer.dropEffect = 'move'
    if (dragOverColId !== colId) {
      setDragOverColId(colId)
    }
  }

  const handleDragLeave = (e, colId) => {
    // Only reset if leaving the column boundary
    if (!e.currentTarget.contains(e.relatedTarget)) {
      if (dragOverColId === colId) {
        setDragOverColId(null)
      }
    }
  }

  const handleDrop = (e, colId) => {
    e.preventDefault()
    e.stopPropagation()
    const itemId = e.dataTransfer.getData('text/plain') || draggedItem?.id
    if (itemId && colId) {
      onStageChange(itemId, colId)
    }
    setDraggedItem(null)
    setDragOverColId(null)
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 items-stretch">
      {columns.map((col) => {
        const colItems = items.filter((i) => i.stage === col.id)
        const isColumnActiveTarget = dragOverColId === col.id && draggedItem?.stage !== col.id

        return (
          <div
            key={col.id}
            onDragOver={(e) => handleDragOver(e, col.id)}
            onDragLeave={(e) => handleDragLeave(e, col.id)}
            onDrop={(e) => handleDrop(e, col.id)}
            className={`rounded-2xl border transition-all duration-200 p-3.5 space-y-3 shadow-2xs h-full flex flex-col ${
              isColumnActiveTarget
                ? 'border-accent ring-2 ring-accent/30 bg-accent-subtle/20 scale-[1.01]'
                : 'border-border bg-surface-overlay/30'
            }`}
          >
            {/* Column Header */}
            <div className="flex items-center justify-between pb-2.5 border-b border-border">
              <div className="flex items-center gap-2">
                <span className={`w-2.5 h-2.5 rounded-full ${col.dotColor} shadow-2xs`} />
                <h3 className="font-bold text-xs text-text-primary tracking-tight">{col.title}</h3>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-surface border border-border text-text-secondary shadow-2xs">
                  {colItems.length}
                </span>
              </div>

              {col.id === 'planned' && (
                <button
                  type="button"
                  onClick={onOpenCreate}
                  className="p-1 rounded-md text-text-tertiary hover:text-text-primary hover:bg-surface border border-transparent hover:border-border cursor-pointer transition-colors"
                  title="Add Feature to Sprint"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {/* Column Cards List */}
            <div className="space-y-3 flex-1 flex flex-col min-h-[320px]">
              {colItems.length === 0 && !isColumnActiveTarget ? (
                <div className="p-8 text-center border-2 border-dashed border-border rounded-xl bg-surface/50 space-y-2 flex flex-col items-center justify-center flex-1 my-auto">
                  <div className="p-2.5 rounded-xl bg-surface-overlay border border-border text-text-tertiary">
                    <Layers className="w-4 h-4" />
                  </div>
                  <p className="text-text-secondary text-xs font-medium">No features in this column</p>
                  <p className="text-text-tertiary text-[11px]">Drag & drop cards here or create a new feature.</p>
                </div>
              ) : (
                <>
                  {colItems.map((item) => {
                    const currentIndex = stageOrder.indexOf(item.stage)
                    const canShiftLeft = currentIndex > 0
                    const canShiftRight = currentIndex < stageOrder.length - 1
                    const isBeingDragged = draggedItem?.id === item.id

                    return (
                      <div
                        key={item.id}
                        draggable={true}
                        onDragStart={(e) => handleDragStart(e, item)}
                        onDragEnd={handleDragEnd}
                        className={`p-4 rounded-xl border bg-surface transition-all space-y-3 text-xs group flex flex-col justify-between cursor-grab active:cursor-grabbing select-none ${
                          isBeingDragged
                            ? 'opacity-40 border-dashed border-accent scale-95 shadow-none'
                            : 'border-border hover:border-accent/40 shadow-xs hover:shadow-md'
                        }`}
                      >
                        <div className="space-y-2">
                          {/* Top Header: Drag Handle, Title & Visibility Badge */}
                          <div className="flex items-start justify-between gap-2">
                            <div className="flex items-start gap-1.5 flex-1 min-w-0">
                              <GripVertical className="w-3.5 h-3.5 text-text-tertiary shrink-0 mt-0.5 opacity-40 group-hover:opacity-100 transition-opacity" />
                              <h4 className="font-semibold text-xs text-text-primary group-hover:text-accent transition-colors leading-snug truncate">
                                {item.title}
                              </h4>
                            </div>
                            {item.visibility === 'public' || item.isPublic ? (
                              <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-medium bg-success-subtle text-success border border-success/20 shrink-0">
                                <Globe className="w-2.5 h-2.5" />
                                Public
                              </span>
                            ) : (
                              <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-medium bg-surface-overlay text-text-tertiary border border-border shrink-0">
                                <Lock className="w-2.5 h-2.5" />
                                Private
                              </span>
                            )}
                          </div>

                          {/* Description */}
                          <p className="text-[11px] text-text-secondary line-clamp-3 leading-relaxed pl-5">
                            {item.description}
                          </p>
                        </div>

                        <div className="space-y-2 pt-1 pl-5">
                          {/* Meta Info: Target Scope & Upvote Badge */}
                          <div className="flex items-center justify-between text-[11px] pt-2 border-t border-border">
                            <span className="text-text-tertiary truncate max-w-[130px] font-sans text-[11px]">
                              {item.orgName || 'Global Platform'}
                            </span>
                            <div className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-accent-subtle text-accent font-semibold text-[10px] border border-accent/20">
                              <ThumbsUp className="w-2.5 h-2.5" />
                              <span>{item.upvotesCount || item.upvotes || 0}</span>
                            </div>
                          </div>

                          {/* Stage Shift Controls & Actions */}
                          <div className="flex items-center justify-between pt-1 border-t border-border/60">
                            <div className="flex items-center gap-1">
                              <button
                                type="button"
                                disabled={!canShiftLeft}
                                onClick={(e) => handleShiftStage(e, item, 'prev')}
                                className="px-2 py-0.5 rounded border border-border bg-surface-overlay/80 text-text-secondary hover:text-text-primary hover:bg-surface disabled:opacity-30 disabled:pointer-events-none transition-colors cursor-pointer text-[10px] flex items-center gap-0.5"
                                title="Move Backward"
                              >
                                <ChevronLeft className="w-3 h-3" />
                                <span>Prev</span>
                              </button>
                              <button
                                type="button"
                                disabled={!canShiftRight}
                                onClick={(e) => handleShiftStage(e, item, 'next')}
                                className="px-2 py-0.5 rounded border border-border bg-surface-overlay/80 text-text-secondary hover:text-text-primary hover:bg-surface disabled:opacity-30 disabled:pointer-events-none transition-colors cursor-pointer text-[10px] flex items-center gap-0.5"
                                title="Move Forward"
                              >
                                <span>Next</span>
                                <ChevronRight className="w-3 h-3" />
                              </button>
                            </div>

                            <div className="flex items-center gap-1">
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.preventDefault()
                                  e.stopPropagation()
                                  onEditItem(item)
                                }}
                                className="p-1 rounded text-text-tertiary hover:text-text-primary hover:bg-surface-overlay transition-colors cursor-pointer"
                                title="Edit Feature"
                              >
                                <Edit3 className="w-3.5 h-3.5" />
                              </button>
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.preventDefault()
                                  e.stopPropagation()
                                  onDeleteItem(item.id)
                                }}
                                className="p-1 rounded text-text-tertiary hover:text-destructive hover:bg-destructive-subtle transition-colors cursor-pointer"
                                title="Delete Feature"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    )
                  })}

                  {/* Drop Target Placeholder Indicator */}
                  {isColumnActiveTarget && (
                    <div className="p-3.5 rounded-xl border-2 border-dashed border-accent bg-accent-subtle/30 text-accent flex items-center justify-center gap-2 text-xs font-semibold animate-pulse">
                      <MoveHorizontal className="w-4 h-4" />
                      <span>Release to place in {col.title}</span>
                    </div>
                  )}
                </>
              )}
            </div>
          </div>
        )
      })}
    </div>
  )
}
