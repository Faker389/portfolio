import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ExternalLink, X, BarChart3, Users, Zap, ChevronLeft, ChevronRight } from 'lucide-react'
import Image from 'next/image'

const PROJECTS = [
  {
    id: 1, name: 'Aplikacja lojalnościowa', category: 'Web App', featured: true,
    description: 'Aplikacja umożliwiająca użytkownikom sprawdzanie aktualnych ofert w sklepie',
    tags: ['Next.js', 'Typescript', 'Firebase firestore','Firebase storage'],
    images: ['/project_photos/vm1.jpg', '/project_photos/vm2.jpg','/project_photos/vm3.jpg','/project_photos/vm4.jpg'],
    github: 'https://github.com/Faker389/vape_me', demo: 'https://www.vapeme.com.pl/',
    metrics: { users: '70', uptime: '99.9%', load: '0.8s' },
    fullDesc: 'Jest to aplikacja dla użytkowników pokazująca obecny stan sklepu. Lecz jest również dashboardem do zarządzania aplikacją mobilną. Tworzeniem kuponów zniżkowych, przelewaniem punktów, wysyłaniem wiadomości użytkownikom itp.'
  },
  {
    id: 2, name: 'Platforma sprzedaży beatów', category: 'Web App', featured: true,
    description: 'Platforma umożliwiająca kupno dostępnych tam beatów jak i zamówienie własnych',
    tags: ['Next.js', 'Typescript', 'Stripe','Firebase firestore','Firebase storage'],
    images: ['/project_photos/oski1.JPG', '/project_photos/oski2.JPG', '/project_photos/oski3.JPG'],
    github: 'https://github.com/Faker389/beaty', demo: 'https://www.prodbyoski.pl/',
    metrics: { users: '30', uptime: '99.5%', load: '1.2s' },
    fullDesc: 'Aplikacja umożliwia elastyczny wybór użytkownikowi czego potrzebuje. Może kupić któryś z dostępnych beatów na wyłączność lub wyporzyczyć. Może także zamówić personalizowany beat'
  },
  {
    id: 3, name: 'Platforma blogowa', category: 'Web App', featured: false,
    description: 'Blog o relacjach ludzkich, dodatkowo możliwość kupna eboka o tym samym temacie',
    tags: ['Next.js', 'Typescript', 'Stripe','Firebase firestore','Firebase storage'],
    images: ['/project_photos/relapy1.jpg','/project_photos/relapy2.jpg','/project_photos/relapy3.jpg' ],
    github: 'https://github.com/Faker389/relapy', demo: 'https://www.relapy.pl/',
    metrics: { users: '100', uptime: '99.8%', load: '0.6s' },
    fullDesc: 'Aplikacja zawiera dashboard do zarzadzania blogiem, śledzenie ile osób kupiło ebok jak i wysyłanie faktury i potwierdzenia na maila klienta'
  },
  {
    id: 4, name: 'CRM / System zarządzania klientami', category: 'Web App', featured: false,
    description: 'System zarządzania klientami w firmie, podgląd lokalizacji, zamówien, generowanie raportów',
    tags: ['Next.js', 'Typescript', 'Stripe','Firebase firestore','Firebase storage'],
    images: ['/project_photos/roadking1.jpg', '/project_photos/roadking2.jpg'],
    github: 'https://github.com/Faker389/roadking', demo: 'https://www.roadking.com.pl/auth/login',
    metrics: { users: '100', uptime: '99.7%', load: '0.4s' },
    fullDesc: 'Jest to system pozwalający pracownikom mieć wszystkich klientów w jednym miejscu, łatwa edycja danych, mapa klientów która sama generuje trase w google maps, generowanie raportów jednym kliknięciem.'
  },
  {
    id: 5, name: 'Aplikacja lojalnościowa mobile', category: 'Mobile', featured: true,
    description: 'Aplikacja typu żabka, skanowaanie produktów i kodu qr przy kasie dodaje do twojego konta punkty',
    tags: ['Flutter', 'Firebase', 'Firebase storage'],
    images: ['/project_photos/vmm1.jpg', '/project_photos/vmm2.jpg','/project_photos/vmm3.jpg'],
    github: 'https://github.com/Faker389/vape_me_mobile', demo: 'https://www.vapeme.com.pl/vape_me.apk',
    metrics: { users: '50', uptime: '99.9%', load: '0.5s' },
    fullDesc: 'Jest to aplikacja mobilna używająca firebase auth na numer telefonu. Użytkownik może odbierać zniżki na produkty, zbierać punkty, przelewać je innym. Otrzymuje powiadomienia push wysłane z dashboardu'
  },
  
]

function ProjectImageCarousel({
  images,
  alt,
}: {
  images: string[]
  alt: string
}) {
  const [index, setIndex] = useState(0)
  const hasMultiple = images.length > 1

  const goPrev = () => setIndex(i => (i - 1 + images.length) % images.length)
  const goNext = () => setIndex(i => (i + 1) % images.length)

  return (
    <div className="relative w-full aspect-video overflow-hidden bg-black">
      <AnimatePresence mode="wait">
        <motion.img
          key={images[index]}
          src={images[index]}
          alt={alt}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="w-full h-full object-cover"
        />
      </AnimatePresence>

      {hasMultiple && (
        <>
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous image"
            className="absolute left-3 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full glass-card flex items-center justify-center text-white hover:text-[#3b82f6] transition-colors cursor-pointer"
          >
            <ChevronLeft size={20} />
          </button>
          <button
            type="button"
            onClick={goNext}
            aria-label="Next image"
            className="absolute right-3 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full glass-card flex items-center justify-center text-white hover:text-[#3b82f6] transition-colors cursor-pointer"
          >
            <ChevronRight size={20} />
          </button>
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5 z-10">
            {images.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`Go to image ${i + 1}`}
                className={`h-1.5 rounded-full transition-all ${
                  i === index ? 'w-6 bg-[#3b82f6]' : 'w-1.5 bg-white/40 hover:bg-white/70'
                }`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  )
}

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('All')
  const [selectedProject, setSelectedProject] = useState<typeof PROJECTS[0] | null>(null)

  const filtered = activeFilter === 'All' ? PROJECTS : PROJECTS.filter(p => p.category === activeFilter)

  return (
    <section id="projects" className="relative py-24 md:py-32 bg-black overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
          <span className="section-label">FEATURED WORK</span>
          <h2 className="font-heading font-bold text-3xl sm:text-4xl md:text-5xl text-white mt-4">Projects that push boundaries</h2>
        </motion.div>

        <motion.div layout className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-[280px]">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, i) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3, delay: i * 0.05 }}
                className={`relative overflow-hidden glass-card group cursor-pointer ${
                  project.featured ? 'md:col-span-2' : ''
                }`}
                onClick={() => setSelectedProject(project)}
              >
                <img
                  src={project.images[0]}
                  alt={project.name}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[rgba(0,0,0,0.9)] via-[rgba(0,0,0,0.4)] to-transparent" />

                <div className="absolute top-3 right-3 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <a href={project.github} onClick={e => e.stopPropagation()} target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-full glass-card flex items-center justify-center text-white hover:text-[#3b82f6] transition-colors">
                    <Image src="/github.png" width={50} height={50} alt="github" />
                  </a>
                  <a href={project.demo} onClick={e => e.stopPropagation()} target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-full glass-card flex items-center justify-center text-white hover:text-[#3b82f6] transition-colors">
                    <ExternalLink size={16} />
                  </a>
                </div>

                <div className="absolute bottom-0 left-0 right-0 p-5 transition-transform duration-300 group-hover:-translate-y-1">
                  <div className="flex gap-2 mb-2">
                    {project.tags.map(tag => (
                      <span key={tag} className="text-[10px] font-mono px-2 py-0.5 rounded-full text-[#3b82f6]" style={{ background: 'rgba(59,130,246,0.15)', border: '1px solid rgba(59,130,246,0.3)' }}>
                        {tag}
                      </span>
                    ))}
                  </div>
                  <h3 className="font-heading font-medium text-xl text-white">{project.name}</h3>
                  <p className="text-sm text-[#9ca3af] mt-1 line-clamp-2">{project.description}</p>
                </div>

                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                  <span className="font-heading font-medium text-white text-lg" style={{ textShadow: '0 2px 10px rgba(0,0,0,0.8)' }}>View Project</span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[200] flex items-center justify-center p-4"
            onClick={() => setSelectedProject(null)}
          >
            <div className="absolute inset-0 bg-[rgba(0,0,0,0.8)] backdrop-blur-xl" />
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.4, ease: 'easeOut' }}
              onClick={e => e.stopPropagation()}
              className="relative w-full max-w-[900px] max-h-[85vh] overflow-y-auto glass-card backdrop-blur-2xl"
              style={{ border: '1px solid rgba(59,130,246,0.2)' }}
            >
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full glass-card flex items-center justify-center text-white hover:text-[#3b82f6] transition-colors cursor-pointer"
              >
                <X size={18} />
              </button>

              <ProjectImageCarousel key={selectedProject.id} images={selectedProject.images} alt={selectedProject.name} />

              <div className="p-8 md:p-10">
                <h2 className="font-heading font-bold text-3xl md:text-4xl text-white">{selectedProject.name}</h2>
                <p className="mt-4 text-[#9ca3af] text-lg leading-relaxed">{selectedProject.fullDesc}</p>

                <div className="flex gap-2 mt-4">
                  {selectedProject.tags.map(tag => (
                    <span key={tag} className="text-xs font-mono px-3 py-1 rounded-full text-[#3b82f6]" style={{ background: 'rgba(59,130,246,0.15)', border: '1px solid rgba(59,130,246,0.3)' }}>
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="grid grid-cols-3 gap-4 mt-8">
                  {[
                    { label: 'Users', value: selectedProject.metrics.users, icon: Users },
                    { label: 'Uptime', value: selectedProject.metrics.uptime, icon: Zap },
                    { label: 'Load Time', value: selectedProject.metrics.load, icon: BarChart3 },
                  ].map(m => (
                    <div key={m.label} className="glass-card p-4 text-center">
                      <m.icon size={20} className="mx-auto text-[#3b82f6] mb-2" />
                      <p className="font-heading font-bold text-xl text-white">{m.value}</p>
                      <p className="text-xs text-[#6b7280]">{m.label}</p>
                    </div>
                  ))}
                </div>

                <div className="mt-8">
                  <p className="text-sm text-[#6b7280] mb-3">Aktywność użytkowników</p>
                  <div className="flex items-end gap-2 h-32">
                    {[40, 50, 45, 70, 50, 60, 75, 50, 80, 90, 85, 96].map((h, i) => (
                      <div key={i} className="flex-1 rounded-t-sm" style={{ height: `${h}%`, background: `linear-gradient(to top, #3b82f6, #8b5cf6)`, opacity: 0.7 + (i * 0.025) }} />
                    ))}
                  </div>
                  <div className="flex justify-between mt-1">
                    {['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'].map(m => (
                      <span key={m} className="text-[10px] text-[#6b7280] flex-1 text-center">{m}</span>
                    ))}
                  </div>
                </div>

                <div className="flex gap-4 mt-8">
                  <a href={selectedProject.demo} target="_blank" rel="noopener noreferrer" className="btn-primary flex-1 justify-center">
                    <ExternalLink size={16} /> Live Demo
                  </a>
                  <a href={selectedProject.github} target="_blank" rel="noopener noreferrer" className="btn-secondary flex-1 justify-center">
                    <Image src="/github.png" width={50} height={50} alt="github" /> Sprawdź projekt
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
