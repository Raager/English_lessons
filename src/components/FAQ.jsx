import React, { useState, memo, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, Minus } from 'lucide-react'

const FAQS = [
  { q: 'Як проходить перший урок?',
    a: 'Перший урок — безкоштовне знайомство. Ми обговоримо ваші цілі, я проведу короткий тест рівня і разом складемо план. Без тиску і жодних зобов\'язань.' },
  { q: 'Який рівень потрібен для початку?',
    a: 'Будь-який! Від повного нуля (A0) до просунутого (C1+). Для кожного рівня є окрема програма. Головне — ваше бажання навчатися.' },
  { q: 'Як часто потрібно займатися?',
    a: 'Для стабільного прогресу рекомендую 2–3 уроки на тиждень. Навіть 1 урок на тиждень з якісним ДЗ дасть результат за 2–3 місяці.' },
  { q: 'Чи можна перенести або скасувати урок?',
    a: 'Так. Урок можна перенести або скасувати за 24 години — без жодних санкцій.' },
  { q: 'Які матеріали потрібні для навчання?',
    a: 'Нічого купувати не потрібно. Всі матеріали надаю безкоштовно: Google Slides, Notion, PDF, відео. Потрібен лише комп\'ютер або телефон із камерою.' },
  { q: 'Чи можна займатися з телефона?',
    a: 'Так, Zoom та Google Meet чудово працюють на смартфонах. Для кращого досвіду рекомендую планшет або ноутбук.' },
  { q: 'Скільки часу займе вивчення одного рівня?',
    a: 'При заняттях двічі на тиждень один рівень займає 4–6 місяців. Залежить від темпу та самостійної практики.' },
  { q: 'Як відбувається оплата?',
    a: 'Оплата за кожен урок або пакетом (4, 8, 12 уроків зі знижкою). PrivatBank, Monobank, PayPal, Wise.' },
]

const Item = memo(({ q, a, open, onToggle }) => (
  <div className="rounded-2xl overflow-hidden transition-colors duration-300"
    style={{
      background: open ? 'rgba(124,92,255,.08)' : 'rgba(11,23,48,.62)',
      border: `1px solid ${open ? 'rgba(124,92,255,.32)' : 'rgba(255,255,255,.07)'}`,
    }}>
    <button
      className="w-full flex items-center justify-between px-5 sm:px-7 py-4 sm:py-5 text-left group"
      onClick={onToggle}>
      <span className={`font-semibold text-sm sm:text-base transition-colors duration-300 font-display ${open ? 'text-white' : 'text-white/75 group-hover:text-white'}`}>
        {q}
      </span>
      <motion.div
        className="w-7 h-7 sm:w-8 sm:h-8 rounded-xl flex items-center justify-center shrink-0 ml-3 transition-colors duration-300"
        style={{
          background: open ? 'rgba(124,92,255,.24)' : 'rgba(255,255,255,.06)',
          border: `1px solid ${open ? 'rgba(124,92,255,.4)' : 'rgba(255,255,255,.1)'}`,
        }}
        animate={{ rotate: open ? 45 : 0 }} transition={{ duration: .22 }}>
        {open
          ? <Minus size={13} style={{ color: 'var(--violet-light,#A78BFF)' }} />
          : <Plus  size={13} className="text-white/50" />}
      </motion.div>
    </button>
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 'auto', opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: .28, ease: [0.22,1,0.36,1] }}
          style={{ overflow: 'hidden' }}>
          <div className="px-5 sm:px-7 pb-5">
            <div className="w-full h-px mb-4" style={{ background: 'rgba(124,92,255,.14)' }} />
            <p className="text-white/60 text-xs sm:text-sm leading-relaxed">{a}</p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  </div>
))

export default function FAQ() {
  const [open, setOpen] = useState(null)
  const toggle = useCallback(i => setOpen(o => o === i ? null : i), [])

  return (
    <section id="faq" className="py-20 sm:py-28 relative overflow-hidden">
      <div className="absolute top-1/2 left-0 w-[min(400px,50vw)] h-[min(400px,50vw)] -translate-y-1/2 opacity-[.07] pointer-events-none"
        style={{ background: 'radial-gradient(circle,rgba(79,209,255,.45) 0%,transparent 70%)' }} />

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="reveal text-center mb-12 sm:mb-16">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-5 text-cyan-400 text-sm font-medium"
            style={{ background: 'rgba(79,209,255,.08)', border: '1px solid rgba(79,209,255,.2)' }}>
            FAQ
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4 font-display">
            Відповіді на<br className="hidden sm:block" />
            <span className="gradient-text"> ваші запитання</span>
          </h2>
          <p className="text-white/50 text-base sm:text-lg">
            Не знайшли відповідь? Напишіть у Telegram — відповім за 15 хвилин.
          </p>
        </div>

        <div className="space-y-2.5 sm:space-y-3 reveal">
          {FAQS.map((f, i) => (
            <motion.div key={i}
              initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ delay: i * .04 }}>
              <Item q={f.q} a={f.a} open={open === i} onToggle={() => toggle(i)} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
