import React, { useState } from 'react'
import { Outlet } from 'react-router-dom'
import { Sidebar } from './Sidebar'
import { Header } from './Header'
import { CommandPalette } from './CommandPalette'
import { KeyboardShortcutsModal } from './KeyboardShortcutsModal'
import { CommandPaletteProvider } from '@/context/CommandPaletteContext'
import { useKeyboardShortcuts } from '@/hooks/useKeyboardShortcuts'

export function AdminLayout() {
  const [isCollapsed, setIsCollapsed] = useState(false)
  const { isShortcutsModalOpen, setIsShortcutsModalOpen } = useKeyboardShortcuts()

  return (
    <CommandPaletteProvider>
      <div className="flex h-screen w-screen overflow-hidden bg-background text-text-primary">
        {/* Collapsible Sidebar */}
        <Sidebar isCollapsed={isCollapsed} setIsCollapsed={setIsCollapsed} />

        {/* Main Content Area */}
        <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
          <Header onOpenShortcuts={() => setIsShortcutsModalOpen(true)} />
          <main className="flex-1 overflow-y-auto p-4 sm:p-6 bg-background">
            <div className="max-w-7xl mx-auto space-y-6">
              <Outlet />
            </div>
          </main>
        </div>

        {/* Global Command Palette Modal */}
        <CommandPalette />

        {/* Global Keyboard Shortcuts Modal */}
        <KeyboardShortcutsModal
          isOpen={isShortcutsModalOpen}
          onClose={() => setIsShortcutsModalOpen(false)}
        />
      </div>
    </CommandPaletteProvider>
  )
}
