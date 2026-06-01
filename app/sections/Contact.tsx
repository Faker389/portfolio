import { useState, useEffect, useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Mail, MapPin, Clock, Send, Check} from 'lucide-react'
import Image from 'next/image'

const fadeUp = { initial: { opacity: 0, y: 30 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true }, transition: { duration: 0.6 } }

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const sectionRef = useRef<HTMLDivElement>(null)
  const inView = useInView(sectionRef, { once: true })

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas || !inView) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    canvas.width = canvas.offsetWidth * 2
    canvas.height = canvas.offsetHeight * 2
    ctx.scale(2, 2)

    const w = canvas.offsetWidth
    const h = canvas.offsetHeight

    const dots: { x: number; y: number }[] = []
    const gridSize = 8

    for (let x = 0; x < w; x += gridSize) {
      for (let y = 0; y < h; y += gridSize) {
        const nx = x / w
        const ny = y / h
        let isLand = false

        if (nx > 0.05 && nx < 0.3 && ny > 0.1 && ny < 0.5) isLand = Math.random() > 0.3
        if (nx > 0.18 && nx < 0.32 && ny > 0.45 && ny < 0.85) isLand = Math.random() > 0.25
        if (nx > 0.42 && nx < 0.58 && ny > 0.1 && ny < 0.4) isLand = Math.random() > 0.3
        if (nx > 0.42 && nx < 0.58 && ny > 0.35 && ny < 0.8) isLand = Math.random() > 0.2
        if (nx > 0.55 && nx < 0.9 && ny > 0.1 && ny < 0.6) isLand = Math.random() > 0.25
        if (nx > 0.72 && nx < 0.88 && ny > 0.6 && ny < 0.85) isLand = Math.random() > 0.3

        if (isLand) dots.push({ x, y })
      }
    }

    let animId: number
    const animate = () => {
      ctx.clearRect(0, 0, w, h)

      const time = Date.now() / 1000
      dots.forEach((dot, i) => {
        const pulse = Math.sin(time * 2 + i * 0.1) * 0.3 + 0.5
        const alpha = 0.2 + pulse * 0.2
        ctx.beginPath()
        ctx.arc(dot.x, dot.y, 1.5, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(59, 130, 246, ${alpha})`
        ctx.fill()
      })

      animId = requestAnimationFrame(animate)
    }

    animate()
    return () => cancelAnimationFrame(animId)
  }, [inView])

  const validate = () => {
    const errs: Record<string, string> = {}
    if (!form.name || form.name.length < 2) errs.name = 'Name must be at least 2 characters'
    if (!form.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.email = 'Please enter a valid email'
    if (!form.subject) errs.subject = 'Subject is required'
    if (!form.message || form.message.length < 10) errs.message = 'Message must be at least 10 characters'
    setErrors(errs)
    return Object.keys(errs).length === 0
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!validate()) return
    setSubmitting(true)
    setTimeout(() => {
      setSubmitting(false)
      setSubmitted(true)
      setTimeout(() => setSubmitted(false), 3000)
      setForm({ name: '', email: '', subject: '', message: '' })
    }, 1500)
  }

  return (
    <section id="contact" ref={sectionRef} className="relative py-24 md:py-32 bg-black overflow-hidden">
      <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(ellipse at center, rgba(59,130,246,0.03) 0%, transparent 50%)' }} />

      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-[400px] pointer-events-none opacity-30"
      />

      <div className="relative z-10 max-w-[800px] mx-auto px-6">
        <motion.div {...fadeUp} className="text-center">
          <span className="section-label justify-center">Poznajmy się</span>
          <h2 className="font-heading font-bold text-3xl sm:text-4xl md:text-5xl text-white mt-4">Zbudujmy coś wspaniałego</h2>
          <p className="mt-4 text-[#9ca3af] max-w-[500px] mx-auto">
            Masz pomysł na ciekawy projekt? Pisz śmiało zawsze jestem otwarty do pomocy i nowych doświadczeń.
          </p>
        </motion.div>

        <motion.div {...{ ...fadeUp, transition: { ...fadeUp.transition, delay: 0.1 } }} className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          {[
            { icon: Mail, label: 'Email', value: 'michal200614@gmail.com' },
            { icon: Clock, label: 'Dostępność', value: 'Elastyczna' },
          ].map((item, i) => (
            <div key={i} className="glass-card px-5 py-4 text-center flex-1 max-w-[200px] w-full">
              <item.icon size={24} className="mx-auto text-[#3b82f6] mb-2" />
              <p className="text-xs text-[#6b7280] uppercase">{item.label}</p>
              <p className="text-sm font-medium text-white mt-0.5">{item.value}</p>
            </div>
          ))}
        </motion.div>

        {/* Contact form */}
        <motion.form
          {...{ ...fadeUp, transition: { ...fadeUp.transition, delay: 0.2 } }}
          onSubmit={handleSubmit}
          className="mt-12 max-w-[600px] mx-auto space-y-5"
        >
          <div>
            <label className="block text-sm font-medium text-[#9ca3af] mb-1.5">Imię</label>
            <input
              value={form.name}
              onChange={e => setForm({ ...form, name: e.target.value })}
              placeholder="Your name"
              className={`w-full h-12 bg-[#0a0a0a] border rounded-lg px-4 text-white placeholder-[#6b7280] outline-none transition-all ${
                errors.name ? 'border-red-500' : 'border-[#1f2937] focus:border-[#3b82f6] focus:shadow-[0_0_0_3px_rgba(59,130,246,0.15)]'
              }`}
            />
            {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium text-[#9ca3af] mb-1.5">Email</label>
            <input
              value={form.email}
              onChange={e => setForm({ ...form, email: e.target.value })}
              placeholder="your@email.com"
              type="email"
              className={`w-full h-12 bg-[#0a0a0a] border rounded-lg px-4 text-white placeholder-[#6b7280] outline-none transition-all ${
                errors.email ? 'border-red-500' : 'border-[#1f2937] focus:border-[#3b82f6] focus:shadow-[0_0_0_3px_rgba(59,130,246,0.15)]'
              }`}
            />
            {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium text-[#9ca3af] mb-1.5">Temat</label>
            <input
              value={form.subject}
              onChange={e => setForm({ ...form, subject: e.target.value })}
              placeholder="What's this about?"
              className={`w-full h-12 bg-[#0a0a0a] border rounded-lg px-4 text-white placeholder-[#6b7280] outline-none transition-all ${
                errors.subject ? 'border-red-500' : 'border-[#1f2937] focus:border-[#3b82f6] focus:shadow-[0_0_0_3px_rgba(59,130,246,0.15)]'
              }`}
            />
            {errors.subject && <p className="text-xs text-red-500 mt-1">{errors.subject}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium text-[#9ca3af] mb-1.5">Wiadomość</label>
            <textarea
              value={form.message}
              onChange={e => setForm({ ...form, message: e.target.value })}
              placeholder="Tell me about your project..."
              rows={5}
              className={`w-full resize-none bg-[#0a0a0a] border rounded-lg px-4 py-3 text-white placeholder-[#6b7280] outline-none transition-all overflow-y-scroll ${
                errors.message ? 'border-red-500' : 'border-[#1f2937] focus:border-[#3b82f6] focus:shadow-[0_0_0_3px_rgba(59,130,246,0.15)]'
              }`}
            />
            {errors.message && <p className="text-xs text-red-500 mt-1">{errors.message}</p>}
          </div>

          <button
            type="submit"
            disabled={submitting || submitted}
            className={`w-full btn-primary justify-center transition-all ${
              submitted ? '!bg-gradient-to-r !from-emerald-500 !to-emerald-600' : ''
            }`}
            style={{
              animation: submitted ? 'none' : 'pulse-glow 2s ease-in-out infinite',
            }}
          >
            {submitting ? (
              <><span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Wysyłanie...</>
            ) : submitted ? (
              <><Check size={16} /> Pomyślnie wysłano!</>
            ) : (
              <><Send size={16} /> Wyślij wiadomość</>
            )}
          </button>
        </motion.form>
        <motion.div {...{ ...fadeUp, transition: { ...fadeUp.transition, delay: 0.3 } }} className="mt-10 flex items-center justify-center gap-3">
          {[
            { icon: Mail, href: 'mailto:michal200614@gmail.com' },
          ].map(({ icon: Icon, href }, i) => (
            <a
              key={i}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="w-11 h-11 rounded-full glass-card flex items-center justify-center text-[#9ca3af] hover:text-[#3b82f6] hover:border-[rgba(59,130,246,0.5)] hover:bg-[rgba(59,130,246,0.1)] transition-all duration-300"
            >
              <Icon size={20} />
            </a>
          ))}
            <a target='_blank' href="https://github.com/Faker389"><Image src="/github.png" className='bg-gray-500/20 rounded p-1' width={50} height={50} alt='github' /> </a>
            <a target='_blank' href="https://www.linkedin.com/in/micha%C5%82-magry%C5%9B-a62aa3340/"><Image src="/linkedin.png" width={50} height={50} alt='github' /> </a>
        </motion.div>
      </div>
    </section>
  )
}
