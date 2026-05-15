import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

export default function LoadingScreen() {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    let v = 0
    const id = setInterval(() => {
      v += Math.random() * 18
      if (v >= 100) { v = 100; clearInterval(id) }
      setProgress(v)
    }, 100)
    return () => clearInterval(id)
  }, [])

  return (
    <motion.div
      className="fixed inset-0 z-[99999] flex flex-col items-center justify-center"
      style={{ background: 'var(--navy-950, #04090F)' }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
    >
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(124,92,255,.1) 0%, transparent 70%)' }} />
      </div>

      <motion.div
        className="relative z-10 flex flex-col items-center gap-7"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <motion.div
          className="w-16 h-16 rounded-2xl flex items-center justify-center font-bold text-lg font-display"
          style={{
            background: 'linear-gradient(135deg,rgba(124,92,255,.25),rgba(79,209,255,.12))',
            border: '1px solid rgba(124,92,255,.4)',
          }}
          animate={{ rotate: [0,4,-4,0] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
        >
          <span className="gradient-text">МБ</span>
        </motion.div>

        <div className="text-center space-y-1">
          <p className="text-white/40 text-xs tracking-[.3em] uppercase font-display">Завантаження</p>
          <motion.p className="text-white/20 text-xs"
            animate={{ opacity: [.2,.5,.2] }}
            transition={{ duration: 1.6, repeat: Infinity }}>
            Марія Бурлак — English Tutor
          </motion.p>
        </div>

        <div className="w-44 h-[2px] bg-white/10 rounded-full overflow-hidden">
          <div
            className="h-full rounded-full transition-all duration-150"
            style={{
              width: `${Math.min(progress, 100)}%`,
              background: 'linear-gradient(90deg, var(--violet,#7C5CFF), var(--cyan,#4FD1FF))',
            }}
          />
        </div>
      </motion.div>
    </motion.div>
  )
}
