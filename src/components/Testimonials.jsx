import React, { useState, useEffect, useCallback, memo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight, Star, Quote } from 'lucide-react'

const DATA = [
  { name: 'Марія Іванченко', role: 'IT-менеджер, Варшава',  av: '👩‍💼', score: 'IELTS 7.5', course: 'Підготовка до IELTS',
    text: 'Марія — неймовірний репетитор. Завдяки її підготовці я отримала IELTS 7.5 з першої спроби. Підхід дуже структурований, але водночас живий і цікавий. Відчуваєш прогрес після кожного уроку.' },
  { name: 'Олексій Петренко', role: 'Software Engineer, Берлін', av: '👨‍💻', score: 'C1 рівень', course: 'Бізнес-англійська',
    text: 'Займався 6 місяців — і результат шокував навіть мене. Тепер проводжу технічні інтерв\'ю англійською без жодного хвилювання. Марія вміє пояснити складне просто.' },
  { name: 'Катерина Лисенко', role: 'Студентка, Київ', av: '👩‍🎓', score: 'B2→C1', course: 'Розмовна англійська',
    text: 'Починала з рівня B2, зараз впевнено B2+ і рухаюся до C1. Уроки завжди цікаві без нудних підручників. Дуже подобається, що Марія враховує мої інтереси при підборі матеріалів.' },
  { name: 'Дмитро Коломієць', role: 'Підприємець, Львів', av: '👨‍🏫', score: 'Fluent speaking', course: 'Розмовна + Ділова англійська',
    text: 'Брав уроки перед переїздом до США. Марія допомогла не тільки з мовою, але й з культурними нюансами. Зараз вільно спілкуюсь на роботі і в побуті. Рекомендую всім!' },
  { name: 'Аліна Бойченко', role: 'Мама, Харків', av: '👩', score: 'Дитина A2→B1', course: 'Англійська для дітей',
    text: 'Мій 9-річний син обожнює уроки з Марією! Вона знаходить підхід навіть до активних дітей. За 8 місяців він з нуля дійшов до A2 і вже спілкується з іноземними дітьми онлайн.' },
]

const variants = {
  enter: d => ({ x: d > 0 ? 70 : -70, opacity: 0, scale: .96 }),
  center: { x: 0, opacity: 1, scale: 1 },
  exit:  d => ({ x: d > 0 ? -70 : 70, opacity: 0, scale: .96 }),
}

export default function Testimonials() {
  const [cur, setCur] = useState(0)
  const [dir, setDir] = useState(1)

  const next = useCallback(() => { setDir(1);  setCur(c => (c + 1) % DATA.length) }, [])
  const prev = useCallback(() => { setDir(-1); setCur(c => (c - 1 + DATA.length) % DATA.length) }, [])

  useEffect(() => {
    const t = setInterval(next, 5000)
    return () => clearInterval(t)
  }, [next])

  const t = DATA[cur]

  return (
    <section id="testimonials" className="py-20 sm:py-28 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[min(800px,95vw)] h-[min(400px,50vw)] rounded-full opacity-[.07] pointer-events-none"
        style={{ background: 'radial-gradient(ellipse,rgba(124,92,255,.3) 0%,transparent 70%)' }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="reveal text-center mb-12 sm:mb-16">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-5 text-violet-400 text-sm font-medium"
            style={{ background: 'rgba(124,92,255,.08)', border: '1px solid rgba(124,92,255,.2)' }}>
            Відгуки
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4 font-display">
            Що кажуть<br className="hidden sm:block" />
            <span className="gradient-text"> мої студенти</span>
          </h2>
        </div>

        <div className="relative max-w-3xl mx-auto">
          {/* Card */}
          <div className="relative overflow-hidden" style={{ minHeight: '300px' }}>
            <AnimatePresence custom={dir} mode="wait">
              <motion.div key={cur} custom={dir}
                variants={variants} initial="enter" animate="center" exit="exit"
                transition={{ duration: .38, ease: [0.22,1,0.36,1] }}
                className="glass rounded-2xl sm:rounded-3xl p-6 sm:p-8 lg:p-12 relative overflow-hidden">
                <Quote className="absolute top-5 right-6 opacity-[.08]" size={56}
                  style={{ color: 'var(--violet-light,#A78BFF)' }} />

                <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full mb-5 text-xs font-medium text-violet-400"
                  style={{ background: 'rgba(124,92,255,.12)', border: '1px solid rgba(124,92,255,.24)' }}>
                  {t.course}
                </span>

                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_,i) => <Star key={i} size={14} className="fill-yellow-400 text-yellow-400" />)}
                </div>

                <p className="text-white/75 text-base sm:text-lg leading-relaxed mb-7">"{t.text}"</p>

                <div className="flex items-center justify-between gap-4 flex-wrap">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-xl flex items-center justify-center text-xl"
                      style={{ background: 'rgba(124,92,255,.15)', border: '1px solid rgba(124,92,255,.25)' }}>
                      {t.av}
                    </div>
                    <div>
                      <p className="text-white font-semibold text-sm sm:text-base font-display">{t.name}</p>
                      <p className="text-white/45 text-xs sm:text-sm">{t.role}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="gradient-text font-bold text-sm font-display">{t.score}</p>
                    <p className="text-white/30 text-xs">результат</p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Controls */}
          <div className="flex items-center justify-between mt-6 sm:mt-8">
            <div className="flex gap-2">
              {DATA.map((_,i) => (
                <button key={i}
                  onClick={() => { setDir(i > cur ? 1 : -1); setCur(i) }}
                  className="rounded-full transition-all duration-300"
                  style={{
                    width: i === cur ? '26px' : '8px', height: '8px',
                    background: i === cur ? 'linear-gradient(90deg,var(--violet,#7C5CFF),var(--cyan,#4FD1FF))' : 'rgba(255,255,255,.2)',
                  }} />
              ))}
            </div>
            <div className="flex gap-2 sm:gap-3">
              {[prev, next].map((fn, i) => (
                <motion.button key={i} onClick={fn}
                  className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl flex items-center justify-center text-white/60 hover:text-white transition-colors"
                  style={{ background: 'rgba(255,255,255,.05)', border: '1px solid rgba(255,255,255,.1)' }}
                  whileHover={{ scale: 1.08 }} whileTap={{ scale: .94 }}>
                  {i === 0 ? <ChevronLeft size={18} /> : <ChevronRight size={18} />}
                </motion.button>
              ))}
            </div>
          </div>

          {/* Thumbs — hidden on small mobile */}
          <div className="hidden sm:flex gap-3 justify-center mt-8 flex-wrap">
            {DATA.map((d, i) => (
              <button key={i}
                onClick={() => { setDir(i > cur ? 1 : -1); setCur(i) }}
                className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl transition-all duration-300"
                style={{
                  background: i === cur ? 'rgba(124,92,255,.15)' : 'rgba(255,255,255,.03)',
                  border: `1px solid ${i === cur ? 'rgba(124,92,255,.38)' : 'rgba(255,255,255,.06)'}`,
                }}>
                <span className="text-base">{d.av}</span>
                <div className="text-left">
                  <p className="text-white text-xs font-medium font-display">{d.name.split(' ')[0]}</p>
                  <p className="text-white/35 text-[11px]">{d.score}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
