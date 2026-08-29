import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'

export function useKeyboardShortcuts() {
  const navigate = useNavigate()
  const [isShortcutsModalOpen, setIsShortcutsModalOpen] = useState(false)
  const [lastKey, setLastKey] = useState('')
  const [keyTimeout, setKeyTimeout] = useState(null)

  useEffect(() => {
    const handleKeyDown = (e) => {
      // Ignore shortcut if user is typing in form controls
      const tag = e.target.tagName.toLowerCase()
      if (tag === 'input' || tag === 'textarea' || e.target.isContentEditable) {
        return
      }

      // Check for ? (Shift + /)
      if (e.key === '?' && !e.metaKey && !e.ctrlKey) {
        e.preventDefault()
        setIsShortcutsModalOpen((prev) => !prev)
        return
      }

      // Esc closes modal
      if (e.key === 'Escape') {
        setIsShortcutsModalOpen(false)
        return
      }

      // 2-key sequence handling (G then ...)
      if (lastKey === 'g') {
        switch (e.key.toLowerCase()) {
          case 'd':
            navigate('/')
            break
          case 'o':
            navigate('/organizations')
            break
          case 'w':
            navigate('/websites')
            break
          case 't':
            navigate('/tickets')
            break
          case 'b':
            navigate('/billing')
            break
          case 'v':
            navigate('/assets')
            break
          case 'r':
            navigate('/roadmaps')
            break
          case 'l':
            navigate('/audit-logs')
            break
          case 's':
            navigate('/settings')
            break
          default:
            break
        }
        setLastKey('')
        if (keyTimeout) clearTimeout(keyTimeout)
        return
      }

      if (e.key.toLowerCase() === 'g') {
        setLastKey('g')
        const t = setTimeout(() => setLastKey(''), 1000)
        setKeyTimeout(t)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [lastKey, keyTimeout, navigate])

  return {
    isShortcutsModalOpen,
    setIsShortcutsModalOpen,
  }
}
