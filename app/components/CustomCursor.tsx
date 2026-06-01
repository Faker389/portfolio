import { useEffect, useRef, useState } from 'react'

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)
  const [hovering, setHovering] = useState(false)
  const [hidden, setHidden] = useState(true)
  const pos = useRef({ x: 0, y: 0 })
  const target = useRef({ x: 0, y: 0 })

  useEffect(() => {
    if (window.innerWidth < 1024) return

    const handleMouseMove = (e: MouseEvent) => {
      target.current = { x: e.clientX, y: e.clientY }
      setHidden(false)
    }

    const handleMouseOver = (e: MouseEvent) => {
      const el = e.target as HTMLElement
      if (el.closest('a, button, [role="button"], input, textarea, select, [data-hover]')) {
        setHovering(true)
      }
    }

    const handleMouseOut = (e: MouseEvent) => {
      const el = e.target as HTMLElement
      if (el.closest('a, button, [role="button"], input, textarea, select, [data-hover]')) {
        setHovering(false)
      }
    }

    const animate = () => {
      pos.current.x += (target.current.x - pos.current.x) * 0.15
      pos.current.y += (target.current.y - pos.current.y) * 0.15

      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${pos.current.x - 4}px, ${pos.current.y - 4}px)`
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate(${pos.current.x - (hovering ? 20 : 4)}px, ${pos.current.y - (hovering ? 20 : 4)}px)`
      }
      requestAnimationFrame(animate)
    }

    window.addEventListener('mousemove', handleMouseMove)
    document.addEventListener('mouseover', handleMouseOver)
    document.addEventListener('mouseout', handleMouseOut)
    const raf = requestAnimationFrame(animate)

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      document.removeEventListener('mouseover', handleMouseOver)
      document.removeEventListener('mouseout', handleMouseOut)
      cancelAnimationFrame(raf)
    }
  }, [hovering])

  if (typeof window !== 'undefined' && window.innerWidth < 1024) return null

  return (
    <>
      <div
        ref={dotRef}
        className="fixed top-0 left-0 w-2 h-2 rounded-full bg-[#3b82f6] pointer-events-none z-[9999] mix-blend-difference"
        style={{ opacity: hidden ? 0 : 1, transition: 'opacity 0.2s' }}
      />
      <div
        ref={ringRef}
        className="fixed top-0 left-0 pointer-events-none z-[9998] mix-blend-difference"
        style={{
          width: hovering ? '40px' : '8px',
          height: hovering ? '40px' : '8px',
          borderRadius: '50%',
          border: hovering ? '1px solid rgba(59, 130, 246, 0.5)' : 'none',
          background: hovering ? 'rgba(59, 130, 246, 0.1)' : 'transparent',
          transition: 'width 0.3s ease, height 0.3s ease, background 0.3s ease, border 0.3s ease',
          opacity: hidden ? 0 : 1,
        }}
      />
    </>
  )
}
