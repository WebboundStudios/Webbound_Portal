import React from 'react'
import { Link } from 'react-router-dom'
import { StatusBadge } from '@/components/shared/StatusBadge'
import {
  Table,
  TableHeader,
  TableBody,
  TableHead,
  TableRow,
  TableCell,
} from '@/components/ui/table'
import { Empty } from '@/components/ui/empty'
import { Button } from '@/components/ui/button'
import { Globe, ExternalLink, HardDrive, Cpu, ArrowRight } from 'lucide-react'

export function WebsitesDataTable({
  websites = [],
  isLoading,
}) {
  if (isLoading) {
    return (
      <div className="rounded-xl border border-border bg-surface p-12 text-center space-y-3">
        <div className="w-8 h-8 border-2 border-border border-t-accent rounded-full animate-spin mx-auto" />
        <p className="text-xs text-text-secondary font-mono">Loading client websites directory...</p>
      </div>
    )
  }

  if (!websites || websites.length === 0) {
    return (
      <div className="rounded-xl border border-border bg-surface p-8 shadow-xs">
        <Empty
          icon={<Globe className="w-10 h-10 text-text-tertiary" />}
          title="No websites found"
          description="Try adjusting your search queries or provision a new client website."
        />
      </div>
    )
  }

  return (
    <div className="rounded-xl border border-border bg-surface overflow-hidden shadow-xs">
      <div className="overflow-x-auto">
        <Table>
          <TableHeader className="bg-surface-overlay/50">
            <TableRow className="border-b border-border text-text-secondary text-[11px] font-semibold">
              <TableHead className="py-3 px-4">Domain & Live URL</TableHead>
              <TableHead className="py-3 px-3">Organization Owner</TableHead>
              <TableHead className="py-3 px-3">CMS & Architecture</TableHead>
              <TableHead className="py-3 px-3">Hosting Provider</TableHead>
              <TableHead className="py-3 px-3">Status</TableHead>
              <TableHead className="py-3 px-4 text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody className="divide-y divide-border text-xs">
            {websites.map((site) => (
              <TableRow key={site.id} className="hover:bg-surface-overlay/60 transition-colors group cursor-default">
                {/* Domain & External URL */}
                <TableCell className="py-3 px-4">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-lg bg-info-subtle border border-info/20 text-info flex items-center justify-center shrink-0">
                      <Globe className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <Link
                        to={`/websites/${site.id}`}
                        className="font-semibold text-text-primary group-hover:text-accent transition-colors truncate max-w-[220px] flex items-center gap-1"
                      >
                        <span>{site.domain}</span>
                      </Link>
                      <div className="flex items-center gap-1.5 text-[10px] font-mono text-text-tertiary mt-0.5">
                        <span>UID: {site.id}</span>
                        {site.productionUrl && (
                          <>
                            <span>•</span>
                            <a
                              href={site.productionUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="text-info hover:underline flex items-center gap-0.5"
                            >
                              <span>Visit</span>
                              <ExternalLink className="w-2.5 h-2.5" />
                            </a>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                </TableCell>

                {/* Organization Owner */}
                <TableCell className="py-3 px-3">
                  <Link
                    to={`/organizations/${site.orgId}`}
                    className="font-medium text-text-primary hover:text-accent transition-colors truncate max-w-[160px] inline-block"
                  >
                    {site.orgName}
                  </Link>
                </TableCell>

                {/* CMS & Stack */}
                <TableCell className="py-3 px-3">
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-mono uppercase bg-surface-overlay border border-border text-text-secondary">
                    <HardDrive className="w-2.5 h-2.5 text-accent" />
                    {site.cmsType === 'sanity' ? 'Sanity Studio' : site.cmsType || 'Next.js Custom'}
                  </span>
                </TableCell>

                {/* Hosting Provider */}
                <TableCell className="py-3 px-3 font-mono text-[11px] text-text-secondary">
                  <div className="flex items-center gap-1.5">
                    <Cpu className="w-3 h-3 text-text-tertiary" />
                    <span className="font-semibold text-text-primary uppercase">{site.hostingProvider || 'Vercel Edge'}</span>
                  </div>
                </TableCell>

                {/* Health/Operational Status */}
                <TableCell className="py-3 px-3">
                  <StatusBadge status={site.healthStatus || 'healthy'} />
                </TableCell>

                {/* Inspect Action */}
                <TableCell className="py-3 px-4 text-right">
                  <div className="flex items-center justify-end gap-1.5">
                    {site.productionUrl && (
                      <a href={site.productionUrl} target="_blank" rel="noreferrer">
                        <Button variant="ghost" size="xs" className="h-7 w-7 p-0" title="Visit Live Site">
                          <ExternalLink className="w-3.5 h-3.5" />
                        </Button>
                      </a>
                    )}
                    <Link to={`/websites/${site.id}`}>
                      <Button
                        variant="secondary"
                        size="xs"
                        className="gap-1 text-xs text-text-primary hover:text-accent"
                      >
                        <span>Inspect</span>
                        <ArrowRight className="w-3 h-3" />
                      </Button>
                    </Link>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}
