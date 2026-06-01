import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { ChevronDown, Mail } from 'lucide-react'
import Image from 'next/image'

interface HeroProps {
  onNavigate: (id: string) => void
}

const TITLES = ['Full Stack Developer', 'AI Builder', 'Problem Solver']

export default function Hero({ onNavigate }: HeroProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [titleIndex, setTitleIndex] = useState(0)
  const [displayText, setDisplayText] = useState('')
  const [isDeleting, setIsDeleting] = useState(false)
  const [showScroll, setShowScroll] = useState(true)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let w = canvas.width = window.innerWidth
    let h = canvas.height = window.innerHeight
    const isMobile = w < 768
    const particleCount = isMobile ? 20 : 60
    const connectionDist = 150
    const mouseDist = 200

    const particles: { x: number; y: number; vx: number; vy: number }[] = []
    const mouse = { x: -1000, y: -1000 }

    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.6,
        vy: (Math.random() - 0.5) * 0.6,
      })
    }

    const handleMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX
      mouse.y = e.clientY
    }

    const handleResize = () => {
      w = canvas.width = window.innerWidth
      h = canvas.height = window.innerHeight
    }

    window.addEventListener('mousemove', handleMouseMove)
    window.addEventListener('resize', handleResize)

    let animId: number
    const animate = () => {
      ctx.clearRect(0, 0, w, h)

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i]
        p.x += p.vx
        p.y += p.vy

        if (p.x < 0) p.x = w
        if (p.x > w) p.x = 0
        if (p.y < 0) p.y = h
        if (p.y > h) p.y = 0

        const dx = p.x - mouse.x
        const dy = p.y - mouse.y
        const d = Math.sqrt(dx * dx + dy * dy)
        if (d < mouseDist && d > 0) {
          const force = (mouseDist - d) / mouseDist * 0.5
          p.vx += (dx / d) * force
          p.vy += (dy / d) * force
        }

        ctx.beginPath()
        ctx.arc(p.x, p.y, 1.5, 0, Math.PI * 2)
        ctx.fillStyle = 'rgba(59, 130, 246, 0.6)'
        ctx.fill()

        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j]
          const dist = Math.sqrt((p.x - p2.x) ** 2 + (p.y - p2.y) ** 2)
          if (dist < connectionDist) {
            ctx.beginPath()
            ctx.moveTo(p.x, p.y)
            ctx.lineTo(p2.x, p2.y)
            ctx.strokeStyle = `rgba(59, 130, 246, ${0.15 * (1 - dist / connectionDist)})`
            ctx.lineWidth = 0.5
            ctx.stroke()
          }
        }
      }

      animId = requestAnimationFrame(animate)
    }

    animate()

    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('resize', handleResize)
    }
  }, [])

  useEffect(() => {
    const current = TITLES[titleIndex]
    const speed = isDeleting ? 30 : 50

    const timer = setTimeout(() => {
      if (!isDeleting) {
        setDisplayText(current.slice(0, displayText.length + 1))
        if (displayText.length + 1 === current.length) {
          setTimeout(() => setIsDeleting(true), 2000)
        }
      } else {
        setDisplayText(current.slice(0, displayText.length - 1))
        if (displayText.length === 1) {
          setIsDeleting(false)
          setTitleIndex((titleIndex + 1) % TITLES.length)
        }
      }
    }, speed)

    return () => clearTimeout(timer)
  }, [displayText, isDeleting, titleIndex])

  useEffect(() => {
    const handleScroll = () => {
      setShowScroll(window.scrollY < 100)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <section id="hero" className="relative min-h-[100dvh] flex items-center justify-center overflow-hidden bg-black">
      <canvas ref={canvasRef} className="absolute inset-0 z-0" />

      <div className="absolute inset-0 grid-pattern z-0 opacity-50" />

      <div className="absolute inset-0 z-0" style={{ background: 'radial-gradient(ellipse at center, transparent 0%, transparent 40%, rgba(0,0,0,0.6) 100%)' }} />

      <div className="absolute inset-0 flex items-center justify-center z-0 pointer-events-none">
        <div
          className="w-[600px] h-[600px] rounded-full"
          style={{
            background: 'conic-gradient(from 0deg, transparent 0%, rgba(59,130,246,0.03) 10%, transparent 20%, rgba(59,130,246,0.03) 30%, transparent 40%, rgba(59,130,246,0.03) 50%, transparent 60%, rgba(59,130,246,0.03) 70%, transparent 80%, rgba(59,130,246,0.03) 90%, transparent 100%)',
            animation: 'orbit 20s linear infinite',
            mixBlendMode: 'screen',
          }}
        />
      </div>

      <div className="relative z-10 text-center px-6 max-w-3xl mx-auto">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-lg md:text-xl text-[#9ca3af] mb-2"
        >
          Cześć, jestem
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: 'easeOut' }}
          className="font-heading font-bold text-5xl sm:text-6xl md:text-7xl lg:text-[80px] text-white leading-[0.9] tracking-[-0.03em]"
        >
          Michał Magryś
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-4 h-[40px] md:h-[48px] flex items-center justify-center"
        >
          <h2 className="font-heading font-medium text-2xl sm:text-3xl md:text-4xl gradient-text-animated">
            {displayText}
            <span className="inline-block w-[3px] h-[1em] bg-[#3b82f6] ml-1 animate-pulse align-middle" />
          </h2>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.0 }}
          className="mt-6 text-base md:text-lg text-[#9ca3af] max-w-[600px] mx-auto leading-relaxed"
        >
          Tworze inteligentne rozwiązania do codziennych problemów. Staram się upraszczać skomplikowane zagadnienia na proste rozwiązania.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.2 }}
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <button onClick={() => onNavigate('projects')} className="btn-primary">
            Projekty
          </button>
          <button onClick={() => onNavigate('contact')} className="btn-secondary">
            Kontakt
          </button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.4 }}
          className="mt-8 flex items-center justify-center gap-3"
        >
          {[
            { icon: Mail, href: 'mailto:michal200614@gmail.com' },
          ].map(({ icon: Icon, href }, i) => (
            <a
              key={i}
              href={href}
              rel="noopener noreferrer"
              className="w-11 h-11 rounded-full glass-card flex items-center justify-center text-[#9ca3af] hover:text-[#3b82f6] hover:border-[rgba(59,130,246,0.5)] hover:bg-[rgba(59,130,246,0.1)] transition-all duration-300"
              aria-label={href}
            >
              <Icon size={20} />
            </a>
          ))}
             <a target='_blank' href="https://github.com/Faker389"> 
             <Image className="w-11 h-11 rounded-full glass-card flex items-center justify-center text-[#9ca3af] hover:text-[#3b82f6] hover:border-[rgba(59,130,246,0.5)] hover:bg-[rgba(59,130,246,0.1)] transition-all duration-300" src="/github.png" width={50} height={50} alt='github' /> </a>
             <a target='_blank' href="https://www.linkedin.com/in/micha%C5%82-magry%C5%9B-a62aa3340/"> <Image className="w-11 h-11 rounded-full glass-card flex items-center justify-center text-[#9ca3af] hover:text-[#3b82f6] hover:border-[rgba(59,130,246,0.5)] hover:bg-[rgba(59,130,246,0.1)] transition-all duration-300" src="/linkedin.png" width={50} height={50} alt='linkedin' /> </a>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: showScroll ? 1 : 0 }}
        transition={{ duration: 0.3 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
      >
        <ChevronDown size={20} className="text-[#6b7280]" style={{ animation: 'bounce-scroll 1.5s ease-in-out infinite' }} />
      </motion.div>
    </section>
  )
}
