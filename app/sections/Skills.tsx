import { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import Image from 'next/image';

const TECHS = [
  { name: 'React', color: '#61DAFB', icon: 'react' },
  { name: 'Next.js', color: '#ffffff', icon: 'nextjs' },
  { name: 'TypeScript', color: '#3178C6', icon: 'ts' },
  { name: 'Node.js', color: '#339933', icon: 'node' },
  { name: 'C++', color: '#3776AB', icon: 'cpp' },
  { name: 'C#', color: '#4169E1', icon: 'chash' },
  { name: 'Docker', color: '#2496ED', icon: 'docker' },
  { name: 'Firebase', color: '#FF9900', icon: 'firebase' },
  { name: 'MongoDB', color: '#FF9900', icon: 'mongo' },
  { name: 'PostgreSQL', color: '#FF9900', icon: 'postgres' },
  { name: 'Tailwind', color: '#06B6D4', icon: 'tailwind' },
  { name: 'SQL', color: '#8B5CF6', icon: 'sql' },
]

const PROFICIENCY = [
  { skill: 'React / Next.js', pct: 95 },
  { skill: 'TypeScript', pct: 92 },
  { skill: 'Node.js', pct: 88 },
  { skill: 'Next.js', pct: 85 },
  { skill: 'PostgreSQL', pct: 82 },
  { skill: 'Docker', pct: 78 },
  { skill: 'AWS / Firebase', pct: 75 },
  { skill: 'Tailwind CSS', pct: 98 },
]

function TechIcon({ name, color }: { name: string; color: string }) {
  const icons: Record<string, React.ReactNode> = {
    react:<Image src="/physics.png" width={55} height={55} alt="react" />,
    nextjs:<Image src="/next.webp" width={55} height={55} alt="nextjs" />,
    ts:<Image src="/typescript.png" width={55} height={55} alt="ts" />,
    node:<Image src="/node-js.png" width={55} height={55} alt="node" />,
    cpp:<Image src="/c-.png" width={55} height={55} alt="cpp" />,
    chash:<Image src="/c-sharp.png" width={55} height={55} alt="chash" />,
    docker:<Image src="/docer.png" width={55} height={55} alt="docker" />,
    firebase:<Image src="/firebase.png" width={55} height={55} alt="firebase" />,
    mongo:<Image src="/mongo.png" width={55} height={55} alt="mongo" />,
    postgres:<Image src="/postgre.png" width={55} height={55} alt="postgres" />,
    tailwind:<Image src="/tailwind.png" width={55} height={55} alt="tailwind" />,
    sql :<Image src="/sql.png" width={55} height={55} alt="sql" />,
  }

  return (
    <div className="w-7 h-7 flex items-center justify-center">
      {icons[name] || <div className="w-5 h-5 rounded-full" style={{ background: color }} />}
    </div>
  )
}

function ProficiencyBar({ skill, pct, delay }: { skill: string; pct: number; delay: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true })
  const [width, setWidth] = useState(0)

  useEffect(() => {
    if (inView) {
      const timer = setTimeout(() => setWidth(pct), delay * 100)
      return () => clearTimeout(timer)
    }
  }, [inView, pct, delay])

  return (
    <div ref={ref} className="space-y-2">
      <div className="flex justify-between items-center">
        <span className="text-sm font-medium text-white">{skill}</span>
        <span className="text-sm font-mono text-[#3b82f6]">{pct}%</span>
      </div>
      <div className="h-1.5 bg-[#1a1a1a] rounded-full overflow-hidden">
        <motion.div
          className="h-full rounded-full"
          style={{
            width: `${width}%`,
            background: 'linear-gradient(90deg, #3b82f6, #8b5cf6)',
            transition: 'width 1.2s ease-out',
          }}
        />
      </div>
    </div>
  )
}

export default function Skills() {
  return (
    <section id="skills" className="relative py-24 md:py-32 bg-black overflow-hidden">
      <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(ellipse at center, rgba(59,130,246,0.05) 0%, transparent 60%)' }} />
      <div className="absolute inset-0 grid-pattern opacity-30" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <motion.div {...{ initial: { opacity: 0, y: 30 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true }, transition: { duration: 0.6 } }} className="text-center">
          <span className="section-label justify-center">TECH STACK</span>
          <h2 className="font-heading font-bold text-3xl sm:text-4xl md:text-5xl text-white mt-4">Technologie w których pracuje</h2>
          <p className="mt-4 text-[#9ca3af] max-w-[500px] mx-auto">Cały czas się rozwijam i poznaje nowe technologie aby móc tworzyć nowe rzeczy</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative mx-auto mt-16 w-[350px] h-[350px] md:w-[500px] md:h-[500px]"
        >
          <div className="absolute inset-0 rounded-full border border-[rgba(59,130,246,0.1)]" />
          <div className="absolute inset-[15%] rounded-full border border-[rgba(255,255,255,0.03)]" />
          <div className="absolute inset-[30%] rounded-full border border-[rgba(255,255,255,0.03)]" />

          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-center">
            <div className="relative">
              <div className="absolute inset-0 w-20 h-20 -m-2 rounded-full" style={{ background: 'radial-gradient(circle, rgba(59,130,246,0.4) 0%, transparent 70%)', animation: 'pulse-glow 3s ease-in-out infinite' }} />
              <p className="relative font-heading font-medium text-transparent text-sm">My Stack</p>
            </div>
          </div>

          <div
            className="absolute inset-0"
            style={{ animation: 'orbit 60s linear infinite' }}
          >
            {TECHS.map((tech, i) => {
              const angle = (360 / TECHS.length) * i
              const radius = 45 
              const x = 50 + radius * Math.cos((angle * Math.PI) / 180)
              const y = 50 + radius * Math.sin((angle * Math.PI) / 180)
              return (
                <div
                  key={tech.name}
                  className="absolute w-12 h-12 md:w-16 md:h-16 -translate-x-1/2 -translate-y-1/2 glass-card flex items-center justify-center cursor-pointer group"
                  style={{
                    left: `${x}%`,
                    top: `${y}%`,
                    animation: 'counter-orbit 60s linear infinite',
                  }}
                  title={tech.name}
                >
                  <div className="group-hover:scale-110 transition-transform duration-300">
                    <TechIcon name={tech.icon} color={tech.color} />
                  </div>
                  <div className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" style={{ boxShadow: `0 0 20px ${tech.color}30` }} />
                </div>
              )
            })}
          </div>
        </motion.div>

        <div className="mt-16 grid md:grid-cols-2 gap-5 max-w-4xl mx-auto">
          {PROFICIENCY.map((p, i) => (
            <ProficiencyBar key={p.skill} skill={p.skill} pct={p.pct} delay={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
