import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight, Quote, User } from 'lucide-react'

const TESTIMONIALS = [
  {
    name: 'Piotr', role: 'Roadking CEO',
    quote: "Aplikacja działa świetnie, zaoszczędzam dzięki niej mnóstwo czasu. Jest wykonana 1:1 z wytycznymi.",
  },
  {
    name: 'Szymon', role: 'Relapy Owner',
    quote:"Dzięki pięknemu blogowi mogłem zacząć dzielić się z ludźmi moimi myślami. A design pomógł mi przyciągnąć pierwszych klientów do kupna ebooka"
  },
  {
    name: 'Sara', role: 'Vape me Owner',
    quote: "Aplikacja jest świetna. Prosta a zarazem profesjonalna integracja wersji mobilnej z stroną internetową. Wszystko można łatwo customizować",
  },
  {
    name: 'Oskar', role: 'Producent',
    quote: "Dzięki tej stronie ludzie zauważyli mój talent i zacząłem sprzedawać moje prace do szerszej liczby odbiorców",
  },
]

export default function Testimonials() {
  const [current, setCurrent] = useState(0)
  const [isPaused, setIsPaused] = useState(false)

  const next = useCallback(() => {
    setCurrent(prev => (prev + 1) % TESTIMONIALS.length)
  }, [])

  const prev = useCallback(() => {
    setCurrent(prev => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)
  }, [])

  useEffect(() => {
    if (isPaused) return
    const timer = setInterval(next, 5000)
    return () => clearInterval(timer)
  }, [isPaused, next])

  return (
    <section id="testimonials" className="relative py-24 md:py-32 bg-black overflow-hidden">
      <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(ellipse at center, rgba(139,92,246,0.05) 0%, transparent 50%)' }} />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-center">
          <span className="section-label justify-center">Opinie</span>
          <h2 className="font-heading font-bold text-3xl sm:text-4xl md:text-5xl text-white mt-4">Co mówią ludzie</h2>
        </motion.div>

        <div
          className="mt-12 relative"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <button
            onClick={prev}
            className="hidden md:flex absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 z-10 w-11 h-11 rounded-full glass-card items-center justify-center text-white hover:border-[rgba(59,130,246,0.5)] hover:bg-[rgba(59,130,246,0.1)] transition-all cursor-pointer"
          >
            <ChevronLeft size={20} />
          </button>
          <button
            onClick={next}
            className="hidden md:flex absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 z-10 w-11 h-11 rounded-full glass-card items-center justify-center text-white hover:border-[rgba(59,130,246,0.5)] hover:bg-[rgba(59,130,246,0.1)] transition-all cursor-pointer"
          >
            <ChevronRight size={20} />
          </button>

          <div className="overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={current}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.5, ease: 'easeOut' }}
              >
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {TESTIMONIALS.slice(current, current + 3).concat(
                    TESTIMONIALS.slice(0, Math.max(0, current + 3 - TESTIMONIALS.length))
                  ).map((t, i) => (
                    <TestimonialCard key={`${current}-${i}`} testimonial={t} />
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="flex justify-center gap-2 mt-8">
            {TESTIMONIALS.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className={`w-2 h-2 rounded-full transition-all cursor-pointer ${
                  i === current ? 'bg-[#3b82f6] w-6' : 'bg-[#1a1a1a] hover:bg-[#3b82f6]/50'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function TestimonialCard({ testimonial }: { testimonial: typeof TESTIMONIALS[0] }) {
  return (
    <motion.div
      whileHover={{ y: -8 }}
      transition={{ duration: 0.4 }}
      className="glass-card p-6 md:p-8 min-h-[280px] flex flex-col relative group cursor-default"
    >
      <Quote size={40} className="text-[#8b5cf6] opacity-20 absolute top-4 left-4" />

      <p className="text-white leading-relaxed italic mt-8 flex-1">&ldquo;{testimonial.quote}&rdquo;</p>

      <div className="flex items-center gap-3 mt-6 pt-4 border-t border-[rgba(255,255,255,0.05)]">
        <User
          className="w-12 h-12 rounded-full object-cover border-2 border-[rgba(59,130,246,0.3)]"
        />
        <div>
          <p className="font-heading font-medium text-white">{testimonial.name}</p>
          <p className="text-sm text-[#6b7280]">{testimonial.role}</p>
        </div>
      </div>
    </motion.div>
  )
}
