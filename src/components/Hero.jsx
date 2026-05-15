import React, { useEffect, useRef, useState, useCallback, memo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown, Star } from 'lucide-react'

const WORDS = ['Впевнено', 'Сучасно', 'Ефективно', 'Швидко']

const CARDS = [
  { label: 'IELTS',    icon: '🎯', pos: { top: '8%',    left: '-6%'  } },
  { label: 'Speaking', icon: '🗣️', pos: { top: '6%',    right: '-4%' } },
  { label: 'Grammar',  icon: '✍️', pos: { bottom: '18%', left: '-8%'  } },
  { label: 'Business', icon: '💼', pos: { bottom: '12%', right: '-4%' } },
]

const FloatCard = memo(({ label, icon, pos, delay }) => (
  <motion.div
    className="absolute glass-light rounded-xl px-3 py-2 flex items-center gap-2 pointer-events-none"
    style={pos}
    initial={{ opacity: 0, scale: .6 }}
    animate={{ opacity: 1, scale: 1, y: [0, -8, 0] }}
    transition={{
      opacity: { delay: .7 + delay, duration: .35 },
      scale:   { delay: .7 + delay, duration: .35 },
      y: { duration: 3 + delay, repeat: Infinity, ease: 'easeInOut', delay },
    }}
  >
    <span className="text-lg leading-none">{icon}</span>
    <span className="text-white text-xs font-semibold whitespace-nowrap font-display">{label}</span>
  </motion.div>
))

export default function Hero() {
  const [wordIdx, setWordIdx] = useState(0)
  const mousePosRef = useRef({ x: 0, y: 0 })
  const avatarRef   = useRef(null)
  const isMobileRef = useRef(false)

  useEffect(() => {
    isMobileRef.current = window.matchMedia('(max-width:1023px)').matches
    const t = setInterval(() => setWordIdx(i => (i + 1) % WORDS.length), 2600)
    return () => clearInterval(t)
  }, [])

  useEffect(() => {
    if (isMobileRef.current) return
    let raf
    const fn = (e) => {
      const { innerWidth: w, innerHeight: h } = window
      mousePosRef.current = { x: (e.clientX / w - .5) * 22, y: (e.clientY / h - .5) * 22 }
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        if (avatarRef.current) {
          avatarRef.current.style.transform =
            `translate(${mousePosRef.current.x * -.12}px, ${mousePosRef.current.y * -.08}px)`
        }
      })
    }
    window.addEventListener('mousemove', fn, { passive: true })
    return () => { window.removeEventListener('mousemove', fn); cancelAnimationFrame(raf) }
  }, [])

  const scrollTo = useCallback((id) => {
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' })
  }, [])

  return (
    <section className="relative min-h-[100dvh] flex items-center overflow-hidden grid-bg" id="hero">
      {/* Static blobs — CSS animation only, no JS */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden>
        <div className="absolute w-[min(700px,90vw)] h-[min(700px,90vw)] rounded-full opacity-[.18]"
          style={{ background: 'radial-gradient(circle,rgba(124,92,255,.7) 0%,transparent 70%)', top: '-18%', left: '-14%' }} />
        <div className="absolute w-[min(560px,80vw)] h-[min(560px,80vw)] rounded-full opacity-[.13]"
          style={{ background: 'radial-gradient(circle,rgba(79,209,255,.6) 0%,transparent 70%)', bottom: '-18%', right: '-8%' }} />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-24 sm:pt-28 pb-16 sm:pb-20">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">

          {/* ── Left column ── */}
          <div className="order-2 lg:order-1">
            {/* Available badge */}
            <motion.div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-6 sm:mb-8"
              style={{ background: 'rgba(124,92,255,.1)', border: '1px solid rgba(124,92,255,.3)' }}
              initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .55 }}>
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse inline-block" />
              <span className="text-white/70 text-xs sm:text-sm">Доступна для нових студентів</span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              className="text-4xl xs:text-5xl sm:text-6xl lg:text-[4.25rem] font-bold leading-[1.06] tracking-tight mb-5 sm:mb-6 font-display"
              initial={{ opacity: 0, y: 36 }} animate={{ opacity: 1, y: 0 }}
              transition={{ duration: .75, delay: .1 }}>
              <span className="text-white">Вивчайте<br />англійську</span>
              <br />
              {/* Animated word — fixed height prevents layout shift */}
              <span className="block relative overflow-hidden" style={{ height: '1.15em' }}>
                <AnimatePresence mode="wait">
                  <motion.span
                    key={wordIdx}
                    className="gradient-text absolute left-0 top-0 font-display"
                    initial={{ y: '105%', opacity: 0 }}
                    animate={{ y: 0,      opacity: 1 }}
                    exit={  { y: '-105%', opacity: 0 }}
                    transition={{ duration: .38, ease: [0.22,1,0.36,1] }}
                  >
                    {WORDS[wordIdx]}
                  </motion.span>
                </AnimatePresence>
              </span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p className="text-white/50 text-base sm:text-lg lg:text-xl leading-relaxed mb-8 sm:mb-10 max-w-lg"
              initial={{ opacity: 0, y: 26 }} animate={{ opacity: 1, y: 0 }}
              transition={{ duration: .75, delay: .22 }}>
              Індивідуальні онлайн-уроки для дорослих і дітей.
              Від розмовної практики до підготовки до IELTS —
              ваш прогрес відчутний вже після першого місяця.
            </motion.p>

            {/* CTA buttons */}
            <motion.div className="flex flex-col xs:flex-row gap-3 sm:gap-4 mb-10 sm:mb-12"
              initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}
              transition={{ duration: .75, delay: .32 }}>
              <button onClick={() => scrollTo('#contact')} className="btn-primary text-sm sm:text-base px-7 py-3.5">
                Записатися на урок →
              </button>
              <button onClick={() => scrollTo('#contact')} className="btn-ghost text-sm sm:text-base px-7 py-3.5">
                Безкоштовна консультація
              </button>
            </motion.div>

            {/* Social proof */}
            <motion.div className="flex items-center gap-4 sm:gap-6"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .48 }}>
              <div className="flex -space-x-2.5">
                {['👩‍💼','👨‍💻','👩‍🎓','👨‍🏫'].map((e,i) => (
                  <div key={i}
                    className="w-8 h-8 sm:w-9 sm:h-9 rounded-full border-2 flex items-center justify-center text-sm sm:text-base"
                    style={{ borderColor: 'var(--navy-900,#07111F)', background: 'rgba(124,92,255,.2)' }}>
                    {e}
                  </div>
                ))}
              </div>
              <div>
                <div className="flex items-center gap-0.5 mb-0.5">
                  {[...Array(5)].map((_,i) => (
                    <Star key={i} size={12} className="fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-white/50 text-xs sm:text-sm">200+ задоволених студентів</p>
              </div>
            </motion.div>
          </div>

          {/* ── Right column — avatar ── */}
          <div className="order-1 lg:order-2 relative flex justify-center items-center min-h-[280px] sm:min-h-[340px] lg:min-h-auto">
            {/* Avatar ring */}
            <div ref={avatarRef} className="relative transition-transform duration-150 will-change-transform">
              <div className="relative w-56 h-56 xs:w-64 xs:h-64 sm:w-72 sm:h-72 lg:w-80 lg:h-80">
                {/* Spinning conic ring */}
                <div className="absolute inset-0 rounded-full animate-spin"
                  style={{
                    background: 'conic-gradient(from 0deg, var(--violet,#7C5CFF), var(--cyan,#4FD1FF), var(--violet,#7C5CFF))',
                    animationDuration: '14s',
                  }} />
                <div className="absolute inset-[3px] rounded-full" style={{ background: 'var(--navy-800,#0B1730)' }} />
                <div className="absolute inset-[3px] rounded-full overflow-hidden flex items-end justify-center"
                  style={{ background: 'linear-gradient(160deg,rgba(124,92,255,.22) 0%,rgba(79,209,255,.09) 100%)' }}>
                  <div className="text-center pb-3 sm:pb-4">
                    <div className="text-6xl sm:text-7xl lg:text-8xl mb-1.5 leading-none">👩‍🏫</div>
                    <div className="glass rounded-full px-3 py-1 inline-flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse inline-block" />
                      <span className="text-white/70 text-[11px]">Онлайн</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating cards */}
              {CARDS.map((c, i) => (
                <FloatCard key={c.label} {...c} delay={i * 0.4} />
              ))}
            </div>

            {/* Stats strip */}
            <motion.div
              className="absolute -bottom-2 sm:-bottom-4 left-1/2 -translate-x-1/2 glass rounded-2xl px-4 sm:px-6 py-2.5 sm:py-3 flex items-center gap-3 sm:gap-5 whitespace-nowrap"
              initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1, duration: .5 }}>
              {[['7+','Років'],['4.9','Рейтинг'],['200+','Студентів']].map(([v,l],i) => (
                <React.Fragment key={l}>
                  {i > 0 && <div className="w-px h-7 bg-white/10" />}
                  <div className="text-center">
                    <p className="gradient-text font-bold text-lg sm:text-xl font-display leading-none">{v}</p>
                    <p className="text-white/40 text-[10px] sm:text-xs mt-0.5">{l}</p>
                  </div>
                </React.Fragment>
              ))}
            </motion.div>
          </div>

        </div>
      </div>

      {/* Scroll cue */}
      <button
        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 cursor-pointer opacity-50 hover:opacity-80 transition-opacity"
        onClick={() => scrollTo('#about')}
        aria-label="Прокрутити вниз"
      >
        <span className="text-white text-[10px] tracking-[.25em] uppercase">Прокрутіть</span>
        <ChevronDown className="text-white animate-bounce" size={18} />
      </button>
    </section>
  )
}
