import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function LoadingScreen() {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval)
          return 100
        }
        return prev + 2
      })
    }, 30)
    return () => clearInterval(interval)
  }, [])

  return (
    <AnimatePresence>
      <motion.div
        key="loader"
        initial={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.8, ease: 'easeInOut' }}
        className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-black"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="font-heading text-4xl md:text-5xl font-bold gradient-text-animated mb-8"
        >
          M²
        </motion.div>
        <div className="w-[120px] h-[2px] bg-[#1f2937] rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-[#3b82f6] to-[#8b5cf6]"
            style={{ width: `${progress}%` }}
            transition={{ duration: 0.1 }}
          />
        </div>
        <p className="font-mono text-xs text-[#6b7280] mt-4">{progress}%</p>
      </motion.div>
    </AnimatePresence>
  )
}
