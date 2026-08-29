import React, { useState } from 'react'
import { useAuditLogs, useSecurityKpis } from '@/hooks/useAudit'
import { AuditKpis } from '@/features/audit/components/AuditKpis'
import { AuditFilterToolbar } from '@/features/audit/components/AuditFilterToolbar'
import { AuditDataTable } from '@/features/audit/components/AuditDataTable'
import { AuditInspectorSheet } from '@/features/audit/components/AuditInspectorSheet'

export function AuditLogsPage() {
  const [search, setSearch] = useState('')
  const [targetType, setTargetType] = useState('all')
  const [adminEmail, setAdminEmail] = useState('all')
  const [limitCount, setLimitCount] = useState(25)
  const [currentPage, setCurrentPage] = useState(1)

  const [selectedLog, setSelectedLog] = useState(null)
  const [isInspectorOpen, setIsInspectorOpen] = useState(false)

  const { data: logs = [], isLoading } = useAuditLogs({
    search,
    targetType,
    adminEmail,
  })

  const { data: kpis } = useSecurityKpis()

  const handleResetFilters = () => {
    setSearch('')
    setTargetType('all')
    setAdminEmail('all')
    setLimitCount(25)
    setCurrentPage(1)
  }

  const handleSelectLog = (log) => {
    setSelectedLog(log)
    setIsInspectorOpen(true)
  }

  // Calculate Pagination
  const totalCount = logs.length
  const totalPages = Math.ceil(totalCount / limitCount) || 1
  const startIndex = (currentPage - 1) * limitCount
  const paginatedLogs = logs.slice(startIndex, startIndex + limitCount)

  const handlePageChange = (page) => {
    setCurrentPage(Math.max(1, Math.min(page, totalPages)))
  }

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between pb-2 border-b border-border">
        <div>
          <h1 className="text-xl font-bold text-text-primary tracking-tight">
            System Audit Trail & Security Ledger
          </h1>
          <p className="text-xs text-text-secondary mt-0.5">
            Cryptographically sealed ledger recording every administrative mutation, status change, and credential access.
          </p>
        </div>
      </div>

      {/* KPI Cards */}
      <AuditKpis kpis={kpis} />

      {/* Filter Toolbar */}
      <AuditFilterToolbar
        search={search}
        setSearch={(val) => {
          setSearch(val)
          setCurrentPage(1)
        }}
        targetType={targetType}
        setTargetType={(val) => {
          setTargetType(val)
          setCurrentPage(1)
        }}
        adminEmail={adminEmail}
        setAdminEmail={(val) => {
          setAdminEmail(val)
          setCurrentPage(1)
        }}
        limitCount={limitCount}
        setLimitCount={(val) => {
          setLimitCount(val)
          setCurrentPage(1)
        }}
        onReset={handleResetFilters}
        totalCount={totalCount}
        displayedCount={paginatedLogs.length}
      />

      {/* Data Table with Pagination */}
      <AuditDataTable
        logs={paginatedLogs}
        onSelectLog={handleSelectLog}
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={handlePageChange}
        isLoading={isLoading}
      />

      {/* Inspector Sheet */}
      <AuditInspectorSheet
        log={selectedLog}
        isOpen={isInspectorOpen}
        onClose={() => {
          setIsInspectorOpen(false)
          setSelectedLog(null)
        }}
      />
    </div>
  )
}
