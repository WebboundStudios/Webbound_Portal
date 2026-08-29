import React, { useState, useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { useCommandPalette } from '@/context/CommandPaletteContext'
import { useAuth } from '@/hooks/useAuth'
import { NAVIGATION_ITEMS } from '@/constants/navigation'
import { Kbd } from '@/components/ui/kbd'
import {
  Search,
  BookOpen,
  Radio,
  Plus,
} from 'lucide-react'

export function CommandPalette() {
  const { isOpen, closePalette } = useCommandPalette()
  const { hasRole } = useAuth()
  const navigate = useNavigate()
  const [query, setQuery] = useState('')
  const [selectedIndex, setSelectedIndex] = useState(0)
  const inputRef = useRef(null)

  useEffect(() => {
    if (isOpen) {
      setQuery('')
      setSelectedIndex(0)
      setTimeout(() => inputRef.current?.focus(), 50)
    }
  }, [isOpen])

  // Build command list based on user role and query
  const allCommands = [
    // Navigation items
    ...NAVIGATION_ITEMS.flatMap((group) =>
      group.items
        .filter((item) => hasRole(item.roles))
        .map((item) => ({
          id: `nav-${item.path}`,
          title: item.label,
          category: group.category,
          icon: item.icon,
          action: () => {
            navigate(item.path)
            closePalette()
          },
        }))
    ),
    // Quick Actions
    {
      id: 'action-new-org',
      title: 'Create New Organization',
      category: 'Quick Actions',
      icon: Plus,
      action: () => {
        navigate('/organizations/new')
        closePalette()
      },
    },
    {
      id: 'action-broadcast',
      title: 'Compose Broadcast Alert',
      category: 'Quick Actions',
      icon: Radio,
      action: () => {
        navigate('/broadcast')
        closePalette()
      },
    },
    {
      id: 'action-help-editor',
      title: 'Author Knowledge Base Guide',
      category: 'Quick Actions',
      icon: BookOpen,
      action: () => {
        navigate('/help-center/new')
        closePalette()
      },
    },
  ]

  const filteredCommands = allCommands.filter((cmd) =>
    cmd.title.toLowerCase().includes(query.toLowerCase()) ||
    cmd.category.toLowerCase().includes(query.toLowerCase())
  )

  useEffect(() => {
    setSelectedIndex(0)
  }, [query])

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setSelectedIndex((prev) => (prev + 1) % (filteredCommands.length || 1))
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setSelectedIndex((prev) => (prev - 1 + filteredCommands.length) % (filteredCommands.length || 1))
    } else if (e.key === 'Enter' && filteredCommands[selectedIndex]) {
      e.preventDefault()
      filteredCommands[selectedIndex].action()
    }
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-start justify-center pt-20 px-4">
      {/* Backdrop click to close */}
      <div className="fixed inset-0" onClick={closePalette} />

      {/* Palette Container */}
      <div className="w-full max-w-lg rounded-2xl border border-border bg-surface shadow-2xl overflow-hidden z-10 animate-in fade-in zoom-in-95 duration-150 text-text-primary">
        {/* Search Header */}
        <div className="p-3 border-b border-border flex items-center gap-2.5 bg-surface">
          <Search className="w-4 h-4 text-text-tertiary shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Type a command or jump to page..."
            className="w-full bg-transparent text-xs text-text-primary placeholder:text-text-placeholder focus:outline-none"
          />
          <Kbd>ESC</Kbd>
        </div>

        {/* Results List */}
        <div className="max-h-80 overflow-y-auto p-2 space-y-1">
          {filteredCommands.length === 0 ? (
            <div className="p-6 text-center text-xs text-text-tertiary">
              No matching commands or pages found.
            </div>
          ) : (
            filteredCommands.map((cmd, idx) => {
              const Icon = cmd.icon
              const isSelected = idx === selectedIndex
              return (
                <button
                  key={cmd.id}
                  type="button"
                  onClick={cmd.action}
                  onMouseEnter={() => setSelectedIndex(idx)}
                  className={`w-full px-3 py-2 rounded-xl flex items-center justify-between text-xs transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-accent-subtle text-accent font-semibold border border-accent/20'
                      : 'text-text-secondary hover:bg-surface-overlay hover:text-text-primary'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <Icon className="w-4 h-4 shrink-0" />
                    <span className="font-medium text-text-primary">{cmd.title}</span>
                  </div>
                  <span className="text-[10px] font-mono text-text-tertiary uppercase">{cmd.category}</span>
                </button>
              )
            })
          )}
        </div>

        {/* Footer shortcuts helper */}
        <div className="px-3 py-2 bg-surface-overlay border-t border-border flex items-center justify-between text-[10px] text-text-tertiary">
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1">
              <Kbd>↑↓</Kbd> Navigate
            </span>
            <span className="flex items-center gap-1">
              <Kbd>↵</Kbd> Select
            </span>
          </div>
          <span>Webbound Raycast Engine</span>
        </div>
      </div>
    </div>
  )
}
