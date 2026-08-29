import React, { useState } from 'react'
import { Copy, Check, ChevronDown, ChevronRight } from 'lucide-react'

export function JsonViewer({ data, title = 'Payload Data', defaultExpanded = false }) {
  const [isExpanded, setIsExpanded] = useState(defaultExpanded)
  const [isCopied, setIsCopied] = useState(false)

  const jsonString = JSON.stringify(data, null, 2)

  const copyToClipboard = () => {
    navigator.clipboard.writeText(jsonString)
    setIsCopied(true)
    setTimeout(() => setIsCopied(false), 2000)
  }

  return (
    <div className="rounded-xl border border-border bg-surface-overlay overflow-hidden text-xs shadow-xs">
      <div className="flex items-center justify-between px-3 py-1.5 bg-surface border-b border-border">
        <button
          type="button"
          onClick={() => setIsExpanded(!isExpanded)}
          className="flex items-center gap-1.5 font-mono text-[11px] text-text-secondary hover:text-text-primary cursor-pointer"
        >
          {isExpanded ? <ChevronDown className="w-3.5 h-3.5" /> : <ChevronRight className="w-3.5 h-3.5" />}
          <span>{title}</span>
        </button>

        <button
          type="button"
          onClick={copyToClipboard}
          className="text-text-tertiary hover:text-text-primary transition-colors p-1 cursor-pointer"
          title="Copy JSON"
        >
          {isCopied ? <Check className="w-3.5 h-3.5 text-success" /> : <Copy className="w-3.5 h-3.5" />}
        </button>
      </div>

      {isExpanded && (
        <pre className="p-3 overflow-x-auto text-[11px] font-mono text-text-secondary leading-relaxed max-h-60 overflow-y-auto bg-surface-overlay">
          <code>{jsonString}</code>
        </pre>
      )}
    </div>
  )
}
