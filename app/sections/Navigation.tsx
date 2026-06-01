import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'

interface NavigationProps {
  onNavigate: (id: string) => void
}

const NAV_LINKS = [
  { label: 'O mnie', href: 'about' },
  { label: 'Umiejętności', href: 'skills' },
  { label: 'Projekty', href: 'projects' },
  { label: 'Doświadczenie', href: 'experience' },
  { label: 'Kontakt', href: 'contact' },
]


export default function Navigation({ onNavigate }: NavigationProps) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('')

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 100)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id)
          }
        })
      },
      { threshold: 0.3 }
    )

    NAV_LINKS.forEach(link => {
      const el = document.getElementById(link.href)
      if (el) observer.observe(el)
    })
    const hero = document.getElementById('hero')
    if (hero) observer.observe(hero)

    return () => observer.disconnect()
  }, [])

  const handleNav = (id: string) => {
    onNavigate(id)
    setMobileOpen(false)
  }

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5, ease: 'easeOut', delay: 0.3 }}
        className={`fixed top-0 left-0 right-0 z-[100] h-16 flex items-center justify-between px-6 transition-all duration-300 ${
          scrolled ? 'glass-card backdrop-blur-xl border-b border-[rgba(255,255,255,0.05)]' : 'bg-transparent'
        }`}
      >
        <button onClick={() => handleNav('hero')} className="font-heading font-bold text-lg text-white cursor-pointer">
          Michał<span className="gradient-text">.dev</span>
        </button>

        <div className="hidden lg:flex items-center gap-8">
          {NAV_LINKS.map(link => (
            <button
              key={link.href}
              onClick={() => handleNav(link.href)}
              className={`relative text-sm font-medium transition-colors cursor-pointer ${
                activeSection === link.href ? 'text-[#3b82f6]' : 'text-[#9ca3af] hover:text-white'
              }`}
            >
              {link.label}
              {activeSection === link.href && (
                <motion.div
                  layoutId="nav-dot"
                  className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-[#3b82f6]"
                />
              )}
            </button>
          ))}
        </div>

        <button
          onClick={() => setMobileOpen(true)}
          className="lg:hidden w-11 h-11 flex items-center justify-center text-white cursor-pointer"
          aria-label="Open menu"
        >
          <Menu size={24} />
        </button>
      </motion.nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[200] bg-[rgba(0,0,0,0.95)] backdrop-blur-xl flex flex-col items-center justify-center"
          >
            <button
              onClick={() => setMobileOpen(false)}
              className="absolute top-4 right-4 w-11 h-11 flex items-center justify-center text-white cursor-pointer"
              aria-label="Close menu"
            >
              <X size={24} />
            </button>
            {NAV_LINKS.map((link, i) => (
              <motion.button
                key={link.href}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                onClick={() => handleNav(link.href)}
                className="font-heading font-medium text-2xl text-white py-3 hover:text-[#3b82f6] transition-colors cursor-pointer"
              >
                {link.label}
              </motion.button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
