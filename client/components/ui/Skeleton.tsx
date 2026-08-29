import React from 'react'
import { cn } from '@/lib/utils'

interface SkeletonProps {
  className?: string
}

export function Skeleton({ className }: SkeletonProps) {
  return (
    <div
      className={cn('shimmer rounded-lg', className)}
      aria-hidden="true"
    />
  )
}

export function CardSkeleton({ className }: SkeletonProps) {
  return (
    <div className={cn('p-5 rounded-2xl bg-surface border border-border space-y-4', className)}>
      <div className="flex items-center justify-between">
        <Skeleton className="h-3 w-24" />
        <Skeleton className="h-8 w-8 rounded-xl" />
      </div>
      <Skeleton className="h-7 w-28" />
      <div className="flex items-center gap-2 pt-2 border-t border-border-subtle">
        <Skeleton className="h-3 w-12" />
        <Skeleton className="h-3 w-20" />
      </div>
    </div>
  )
}

export function MetricSkeleton() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {[...Array(4)].map((_, i) => <CardSkeleton key={i} />)}
    </div>
  )
}

export function TableSkeleton({ rows, count, cols }: { rows?: number; count?: number; cols?: number }) {
  const rowCount = count ?? rows ?? 5
  return (
    <div className="rounded-2xl bg-surface border border-border overflow-hidden">
      <div className="p-4 border-b border-border-subtle flex items-center justify-between">
        <Skeleton className="h-4 w-32" />
        <Skeleton className="h-8 w-24 rounded-xl" />
      </div>
      <div className="divide-y divide-border-subtle">
        {[...Array(rowCount)].map((_, i) => (
          <div key={i} className="p-4 flex items-center gap-4">
            <Skeleton className="h-8 w-8 rounded-full shrink-0" />
            <div className="flex-1 space-y-1.5">
              <Skeleton className="h-3 w-32" />
              <Skeleton className="h-3 w-48" />
            </div>
            <Skeleton className="h-5 w-16 rounded-full" />
            <Skeleton className="h-3 w-20 hidden sm:block" />
          </div>
        ))}
      </div>
    </div>
  )
}

export function ListSkeleton({ rows, count }: { rows?: number; count?: number }) {
  const rowCount = count ?? rows ?? 4
  return (
    <div className="space-y-3">
      {[...Array(rowCount)].map((_, i) => (
        <div key={i} className="flex items-start gap-3 p-3.5 rounded-xl bg-surface border border-border">
          <Skeleton className="w-8 h-8 rounded-xl shrink-0" />
          <div className="flex-1 space-y-1.5">
            <Skeleton className="h-3 w-40" />
            <Skeleton className="h-3 w-64" />
          </div>
          <Skeleton className="h-3 w-16 shrink-0" />
        </div>
      ))}
    </div>
  )
}

export function PageSkeleton() {
  return (
    <div className="space-y-6 animate-fade-in">
      {/* Page header skeleton */}
      <div className="flex items-start justify-between gap-4">
        <div className="space-y-2">
          <Skeleton className="h-7 w-52" />
          <Skeleton className="h-4 w-80" />
        </div>
        <Skeleton className="h-9 w-28 rounded-xl" />
      </div>
      {/* Metric cards */}
      <MetricSkeleton />
      {/* Content area */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <TableSkeleton rows={4} />
        </div>
        <div className="space-y-3">
          <ListSkeleton rows={3} />
        </div>
      </div>
    </div>
  )
}
