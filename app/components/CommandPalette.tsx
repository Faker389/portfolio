import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, Navigation, ExternalLink, Mail, Download, Sun, Terminal } from 'lucide-react'

interface CommandPaletteProps {
  open: boolean
  onClose: () => void
  onNavigate: (id: string) => void
  onOpenTerminal: () => void
}

interface CommandItem {
  id: string
  label: string
  icon: typeof Search
  href?: string
}

const commands = [
  { category: 'Nawigacja', items: [
    { id: 'hero', label: 'Przejdź do hero', icon: Navigation },
    { id: 'about', label: 'Przejdź do o mnie', icon: Navigation },
    { id: 'skills', label: 'Przejdź do umiejętności', icon: Navigation },
    { id: 'projects', label: 'Przejdź do projektów', icon: Navigation },
    { id: 'experience', label: 'Przejdź do doświadczenia', icon: Navigation },
    { id: 'testimonials', label: 'Przejdź do opini', icon: Navigation },
    { id: 'contact', label: 'Przejdź do kontaktów', icon: Navigation },
  ] as CommandItem[]},
  { category: 'Akcje', items: [
    { id: 'copy-email', label: 'Kopiuj email', icon: Mail },
    { id: 'download-resume', label: 'Pobierz CV', icon: Download },
  ] as CommandItem[]},
  { category: 'Linki', items: [
    { id: 'github', label: 'GitHub', icon: ExternalLink, href: 'https://github.com/Faker389' },
    { id: 'linkedin', label: 'LinkedIn', icon: ExternalLink, href: 'https://www.linkedin.com/in/micha%C5%82-magry%C5%9B-a62aa3340/' },
  ] as CommandItem[]},
]

export default function CommandPalette({ open, onClose, onNavigate, onOpenTerminal }: CommandPaletteProps) {
  const [query, setQuery] = useState('')
  const [selected, setSelected] = useState(0)
  const inputRef = useRef<HTMLInputElement>(null)
  const ref = useRef<HTMLAnchorElement>(null)

  const allItems: CommandItem[] = commands.flatMap(c => c.items)
  const filtered = query.trim()
    ? allItems.filter((item: CommandItem) => item.label.toLowerCase().includes(query.toLowerCase()))
    : allItems

  useEffect(() => {
    if (open) {
      setQuery('')
      setSelected(0)
      setTimeout(() => inputRef.current?.focus(), 100)
    }
  }, [open])

  useEffect(() => {
    if (!open) return
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { onClose(); return }
      if (e.key === 'ArrowDown') { setSelected(prev => (prev + 1) % filtered.length); e.preventDefault() }
      if (e.key === 'ArrowUp') { setSelected(prev => (prev - 1 + filtered.length) % filtered.length); e.preventDefault() }
      if (e.key === 'Enter') {
        const item = filtered[selected]
        if (item) handleSelect(item)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [open, filtered, selected])

  const handleSelect = (item: CommandItem) => {
    if (item.href) {
      window.open(item.href, '_blank', 'noopener noreferrer')
    } else if (item.id === 'open-terminal') {
      onOpenTerminal()
    } else if (item.id === 'copy-email') {
      navigator.clipboard.writeText('michal200614@gmail.com')
    } else if (item.id === 'download-resume') {
      ref.current&&ref.current.click()
    } else {
      onNavigate(item.id)
    }
    onClose()
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[300] flex items-start justify-center pt-[20vh]"
          onClick={onClose}
        >
          <a href='/CV.pdf' ref={ref} download="CV.pdf" />
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            onClick={e => e.stopPropagation()}
            className="w-full max-w-[600px] mx-4 glass-card backdrop-blur-xl overflow-hidden"
          >
            <div className="flex items-center gap-3 px-4 py-3 border-b border-[#1f2937]">
              <Search size={18} className="text-[#6b7280]" />
              <input
                ref={inputRef}
                value={query}
                onChange={e => { setQuery(e.target.value); setSelected(0) }}
                placeholder="Type a command or search..."
                className="flex-1 bg-transparent text-white placeholder-[#6b7280] outline-none font-body text-base"
              />
            </div>
            <div className="max-h-[400px] overflow-y-auto py-2">
              {query.trim() ? (
                <div className="px-2">
                  {filtered.map((item, i) => (
                    <button
                      key={item.id}
                      onClick={() => handleSelect(item)}
                      onMouseEnter={() => setSelected(i)}
                      className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-left transition-colors ${
                        i === selected ? 'bg-[rgba(59,130,246,0.1)]' : 'hover:bg-[#1a1a1a]'
                      }`}
                    >
                      <item.icon size={16} className="text-[#6b7280]" />
                      <span className="text-sm text-white">{item.label}</span>
                    </button>
                  ))}
                  {filtered.length === 0 && (
                    <p className="text-center text-[#6b7280] py-8 text-sm">Nie znaleziono komendy</p>
                  )}
                </div>
              ) : (
                commands.map(group => (
                  <div key={group.category} className="px-2 mb-2">
                    <p className="px-3 py-1.5 text-xs text-[#6b7280] uppercase tracking-wider">{group.category}</p>
                    {group.items.map((item) => {
                      const globalIdx = allItems.indexOf(item)
                      return (
                        <button
                          key={item.id}
                          onClick={() => handleSelect(item)}
                          onMouseEnter={() => setSelected(globalIdx)}
                          className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-left transition-colors ${
                            globalIdx === selected ? 'bg-[rgba(59,130,246,0.1)]' : 'hover:bg-[#1a1a1a]'
                          }`}
                        >
                          <item.icon size={16} className="text-[#6b7280]" />
                          <span className="text-sm text-white">{item.label}</span>
                        </button>
                      )
                    })}
                  </div>
                ))
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
