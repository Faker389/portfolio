import { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import Image from 'next/image'

const fadeUp = { initial: { opacity: 0, y: 30 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, margin: '-15%' }, transition: { duration: 0.6 } }
const stagger = (i: number) => ({ ...fadeUp, transition: { ...fadeUp.transition, delay: i * 0.1 } })

const STATS = [
  { number:2, suffix: '+', label: 'Lata doświadczenia' },
  { number: 10, suffix: '+', label: 'Stworzonych projektów' },
  { number: 10, suffix: '+', label: 'Zadowolonych klientów' },
]



function AnimatedCounter({ target, suffix }: { target: number; suffix: string }) {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true })

  useEffect(() => {
    if (!inView) return
    let start = 0
    const duration = 1500
    const increment = target / (duration / 16)
    const timer = setInterval(() => {
      start += increment
      if (start >= target) {
        setCount(target)
        clearInterval(timer)
      } else {
        setCount(Math.floor(start))
      }
    }, 16)
    return () => clearInterval(timer)
  }, [inView, target])

  return <span ref={ref}>{count}{suffix}</span>
}

export default function About() {
  return (
    <section id="about" className="relative py-24 md:py-32 bg-black overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-5 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-2 relative">
            <motion.div {...fadeUp} className="relative">
              <Image
                width={30}
                height={30}
                src="/assets/about-photo.jpg"
                alt="Alex Chen"
                className="w-full max-w-[400px] mx-auto lg:mx-0 rounded-xl object-cover aspect-[3/4]"
              />
              {[
                { text: '2+ Years', pos: 'top-4 -right-2 lg:right-0' },
                { text: '10+ Projects', pos: 'bottom-16 -left-2 lg:left-0' },
                { text: 'Full Stack', pos: 'bottom-4 right-4' },
              ].map((badge, i) => (
                <motion.div
                  key={i}
                  className={`absolute ${badge.pos} px-3 py-1.5 rounded-full text-xs font-mono text-[#3b82f6]`}
                  style={{
                    background: 'rgba(59, 130, 246, 0.15)',
                    backdropFilter: 'blur(8px)',
                    border: '1px solid rgba(59, 130, 246, 0.3)',
                    animation: `float 3s ease-in-out infinite`,
                    animationDelay: `${i * 0.5}s`,
                  }}
                >
                  {badge.text}
                </motion.div>
              ))}
            </motion.div>
          </div>

          <div className="lg:col-span-3">
            <motion.div {...fadeUp}>
              <span className="section-label">O mnie</span>
            </motion.div>

            <motion.h2 {...stagger(1)} className="font-heading font-bold text-3xl sm:text-4xl md:text-5xl text-white mt-4 max-w-[600px] leading-tight">
              Budowanie przyszłości, linijka po linijce
            </motion.h2>

            <motion.p {...stagger(2)} className="mt-6 text-[#9ca3af] leading-relaxed">
              Jestem zafascynowanym full-stack developerem z 2 letnim doświadczeniem tworzenia wszelakich projektów. Moja przygoda zaczęła się od ciekawości i chęci tworzenia co przerodziło się w pasje do tworzenia profesjonalnych aplikacji. 
            </motion.p>

            <motion.p {...stagger(3)} className="mt-4 text-[#9ca3af] leading-relaxed">
              Obecnie. Specjalizuje się w Next.js i backendzie przy użyciu Next.js lub Node.js. Ucze się nowych technologi np. języka Go, dodawania i usprawniania moich aplikacji przez AI.
            </motion.p>

            <motion.div {...stagger(4)} className="mt-10 grid grid-cols-3 gap-4">
              {STATS.map((stat, i) => (
                <div key={i} className="glass-card p-5 text-center">
                  <p className="font-heading font-bold text-3xl md:text-4xl gradient-text">
                    <AnimatedCounter target={stat.number} suffix={stat.suffix} />
                  </p>
                  <p className="text-xs text-[#6b7280] uppercase tracking-wider mt-1">{stat.label}</p>
                </div>
              ))}
            </motion.div>

          </div>
        </div>
      </div>
    </section>
  )
}
