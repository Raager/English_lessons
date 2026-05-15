import React, { useEffect, useRef, useState, memo } from 'react'
import { motion } from 'framer-motion'

const STATS = [
  { value: 200,  suffix: '+', label: 'Студентів навчено', icon: '👥', sub: 'з усього світу' },
  { value: 3500, suffix: '+', label: 'Проведених уроків', icon: '📚', sub: 'за 7 років' },
  { value: 4.9,  suffix: '',  label: 'Середній рейтинг',  icon: '⭐', sub: 'з 5.0 можливих' },
  { value: 7,    suffix: '+', label: 'Років досвіду',      icon: '🏆', sub: 'офіційного викладання' },
]

const MARQUEE_ITEMS = ['IELTS 7.5+','Business English','Speaking Fluency','Cambridge CELTA','Online Lessons','Pronunciation','Grammar Mastery','Kids English']

function Counter({ value, suffix }) {
  const [count, setCount] = useState(0)
  const ref    = useRef(null)
  const fired  = useRef(false)
  const isFloat = !Number.isInteger(value)

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting || fired.current) return
      fired.current = true
      const dur = 1800, fps = 60, frames = (dur / 1000) * fps
      let frame = 0
      const tick = () => {
        frame++
        const progress = frame / frames
        const eased = 1 - Math.pow(1 - progress, 3)
        const cur = value * eased
        setCount(isFloat ? parseFloat(cur.toFixed(1)) : Math.floor(cur))
        if (frame < frames) requestAnimationFrame(tick)
        else setCount(value)
      }
      requestAnimationFrame(tick)
    }, { threshold: 0.5 })
    if (ref.current) io.observe(ref.current)
    return () => io.disconnect()
  }, [value, isFloat])

  return (
    <span ref={ref}>
      {isFloat ? count.toFixed(1) : count.toLocaleString()}{suffix}
    </span>
  )
}

const StatCard = memo(({ value, suffix, label, icon, sub, i }) => (
  <motion.div
    className="relative glass rounded-2xl p-6 sm:p-8 text-center group overflow-hidden"
    initial={{ opacity: 0, y: 24, scale: .96 }}
    whileInView={{ opacity: 1, y: 0, scale: 1 }}
    viewport={{ once: true }}
    transition={{ delay: i * .09, duration: .45 }}
    whileHover={{ y: -5 }}
  >
    <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
      style={{ background: 'radial-gradient(circle at 50% 100%,rgba(124,92,255,.14) 0%,transparent 60%)' }} />
    <div className="text-2xl sm:text-3xl mb-3 relative z-10">{icon}</div>
    <div className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-2 relative z-10 font-display">
      <span className="gradient-text"><Counter value={value} suffix={suffix} /></span>
    </div>
    <h3 className="text-white font-semibold text-sm sm:text-base mb-1 relative z-10 font-display">{label}</h3>
    <p className="text-white/35 text-xs sm:text-sm relative z-10">{sub}</p>
    <motion.div className="absolute bottom-0 left-0 right-0 h-[2px] rounded-b-2xl"
      style={{ background: 'linear-gradient(90deg,var(--violet,#7C5CFF),var(--cyan,#4FD1FF))' }}
      initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }}
      viewport={{ once: true }} transition={{ delay: .3 + i * .09, duration: .55 }} />
  </motion.div>
))

export default function Stats() {
  return (
    <section id="stats" className="py-20 sm:py-24 relative overflow-hidden">
      {/* Marquee */}
      <div className="mb-14 sm:mb-20 overflow-hidden py-3.5"
        style={{ borderTop: '1px solid rgba(124,92,255,.1)', borderBottom: '1px solid rgba(124,92,255,.1)', background: 'rgba(124,92,255,.03)' }}>
        <div className="flex gap-10 marquee-track whitespace-nowrap">
          {[...MARQUEE_ITEMS,...MARQUEE_ITEMS].map((item, i) => (
            <span key={i} className="inline-flex items-center gap-3 text-xs sm:text-sm font-medium text-white/30">
              <span className="w-1.5 h-1.5 rounded-full bg-violet-600 inline-block shrink-0" />{item}
            </span>
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="reveal text-center mb-12 sm:mb-16">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-5 text-cyan-400 text-sm font-medium"
            style={{ background: 'rgba(79,209,255,.08)', border: '1px solid rgba(79,209,255,.2)' }}>
            Результати
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4 font-display">
            Цифри, які{' '}
            <span className="gradient-text">говорять самі</span>
          </h2>
          <p className="text-white/50 text-base sm:text-lg max-w-xl mx-auto">
            Кожен показник — реальні студенти та реальні результати.
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {STATS.map((s, i) => <StatCard key={s.label} {...s} i={i} />)}
        </div>

        <motion.div className="mt-10 sm:mt-14 flex flex-wrap justify-center gap-3"
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }}
          viewport={{ once: true }} transition={{ delay: .4 }}>
          {['🎓 Cambridge CELTA','🌍 Студенти з 10+ країн','💯 98% рекомендують','⚡ Результат за 30 днів'].map(b => (
            <span key={b} className="px-4 py-2 rounded-full text-xs sm:text-sm text-white/55"
              style={{ background: 'rgba(255,255,255,.04)', border: '1px solid rgba(255,255,255,.08)' }}>
              {b}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
