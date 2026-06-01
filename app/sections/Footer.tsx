import { motion } from 'framer-motion'
import { ArrowUp } from 'lucide-react'

interface FooterProps {
  onNavigate: (id: string) => void
}

const LINKS = [
  { label: 'O mnie', href: 'about' },
  { label: 'Umiejętności', href: 'skills' },
  { label: 'Projekty', href: 'projects' },
  { label: 'Doświadczenie', href: 'experience' },
  { label: 'Kontakt', href: 'contact' },
]

export default function Footer({ onNavigate }: FooterProps) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="relative bg-[#0a0a0a] border-t border-[rgba(255,255,255,0.05)]">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row items-center justify-between gap-6"
        >
          <button onClick={scrollToTop} className="font-heading font-bold text-xl text-white cursor-pointer">
            Michał<span className="gradient-text-animated">.dev</span>
          </button>

          <nav className="flex flex-wrap justify-center gap-6">
            {LINKS.map(link => (
              <button
                key={link.href}
                onClick={() => onNavigate(link.href)}
                className="text-sm text-[#9ca3af] hover:text-white transition-colors cursor-pointer"
              >
                {link.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <p className="text-sm text-[#6b7280]">&copy; 2026 Michał Magryś.</p>
            <button
              onClick={scrollToTop}
              className="w-9 h-9 rounded-full glass-card flex items-center justify-center text-[#9ca3af] hover:text-[#3b82f6] hover:border-[rgba(59,130,246,0.5)] transition-all cursor-pointer"
              aria-label="Back to top"
            >
              <ArrowUp size={16} />
            </button>
          </div>
        </motion.div>
      </div>
    </footer>
  )
}
