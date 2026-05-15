import React, { memo } from 'react'
import { motion } from 'framer-motion'
import { Video, Calendar, User, BookOpen, MessageSquare, Zap } from 'lucide-react'

const STEPS = [
  { icon: Video,         title: 'Zoom або Google Meet',  desc: 'Зручна відеоплатформа на ваш вибір. Уроки у якісному відео та аудіо форматі.', n: '01', violet: true },
  { icon: Calendar,      title: 'Гнучкий розклад',       desc: 'Ви обираєте зручний час. Уроки можна переносити за 24 год. Ранок, день, вечір.', n: '02', violet: false },
  { icon: User,          title: 'Індивідуальна програма', desc: 'Вступний урок безкоштовно — визначаємо рівень і складаємо персональний план.', n: '03', violet: true },
  { icon: BookOpen,      title: 'Інтерактивні матеріали', desc: 'Google Slides, Notion, відео, BBC — тільки живі матеріали, ніяких нудних підручників.', n: '04', violet: false },
  { icon: MessageSquare, title: 'Домашні завдання',       desc: 'Після кожного уроку — невелике ДЗ. Перевіряю і надаю детальний фідбек у Telegram.', n: '05', violet: true },
  { icon: Zap,           title: 'Швидкий прогрес',        desc: 'Перші відчутні результати помітні вже через 4–6 тижнів регулярних занять.', n: '06', violet: false },
]

const Step = memo(({ icon: Icon, title, desc, n, violet, i }) => {
  const accent = violet ? 'var(--violet-light,#A78BFF)' : 'var(--cyan-light,#7EE8FF)'
  const bg     = violet ? 'rgba(124,92,255,.14)' : 'rgba(79,209,255,.1)'
  const bdr    = violet ? 'rgba(124,92,255,.28)' : 'rgba(79,209,255,.26)'
  return (
    <motion.div className="relative group"
      initial={{ opacity: 0, y: 32 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }} transition={{ delay: i * .08, duration: .45 }}>
      <div className="absolute -top-3 -right-1 text-5xl sm:text-6xl font-bold opacity-[.04] pointer-events-none select-none font-display"
        style={{ color: accent }}>{n}</div>
      <div className="glass-light rounded-2xl p-5 sm:p-7 h-full transition-all duration-300"
        style={{ border: '1px solid rgba(255,255,255,.06)' }}>
        <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          style={{ background: `radial-gradient(circle at 0% 0%,${bg} 0%,transparent 60%)` }} />
        <div className="flex items-start gap-3 sm:gap-4 mb-3.5 relative z-10">
          <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-110"
            style={{ background: bg, border: `1px solid ${bdr}` }}>
            <Icon size={18} style={{ color: accent }} />
          </div>
          <span className="text-xl sm:text-2xl font-bold opacity-[.14] mt-1 font-display" style={{ color: accent }}>{n}</span>
        </div>
        <h3 className="text-white font-bold text-sm sm:text-base mb-2 relative z-10 font-display">{title}</h3>
        <p className="text-white/50 text-xs sm:text-sm leading-relaxed relative z-10">{desc}</p>
      </div>
    </motion.div>
  )
})

export default function LessonFormat() {
  const go = (id) => document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' })
  return (
    <section id="format" className="py-20 sm:py-28 relative overflow-hidden">
      <div className="absolute top-1/4 right-0 w-[min(400px,50vw)] h-[min(600px,70vw)] opacity-[.08] pointer-events-none"
        style={{ background: 'radial-gradient(ellipse,rgba(79,209,255,.5) 0%,transparent 70%)' }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="reveal text-center mb-14 sm:mb-20">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-5 text-cyan-400 text-sm font-medium"
            style={{ background: 'rgba(79,209,255,.08)', border: '1px solid rgba(79,209,255,.2)' }}>
            Як проходять уроки
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-5 font-display">
            Зручно, сучасно<br className="hidden sm:block" />
            <span className="gradient-text"> та ефективно</span>
          </h2>
          <p className="text-white/50 text-base sm:text-lg max-w-xl mx-auto">
            Весь процес навчання продуманий до дрібниць — фокусуйтесь лише на прогресі.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
          {STEPS.map((s, i) => <Step key={s.title} {...s} i={i} />)}
        </div>

        {/* CTA Banner */}
        <motion.div className="mt-16 sm:mt-20 glass rounded-2xl sm:rounded-3xl p-6 sm:p-8 lg:p-12 relative overflow-hidden reveal"
          style={{ border: '1px solid rgba(124,92,255,.2)' }}>
          <div className="absolute inset-0 rounded-3xl pointer-events-none"
            style={{ background: 'radial-gradient(ellipse at 70% 50%,rgba(124,92,255,.1) 0%,transparent 70%)' }} />
          <div className="relative z-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 sm:gap-8">
            <div>
              <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold text-white mb-2 sm:mb-3 font-display">Готові почати?</h3>
              <p className="text-white/50 text-sm sm:text-lg max-w-md">
                Перший пробний урок — безкоштовно. Познайомимось, визначимо цілі та побудуємо ваш план.
              </p>
            </div>
            <div className="flex flex-col xs:flex-row gap-3 shrink-0 w-full sm:w-auto">
              <button onClick={() => go('#contact')} className="btn-primary text-sm whitespace-nowrap">
                Записатися на пробний урок
              </button>
              <button onClick={() => go('#pricing')} className="btn-ghost text-sm whitespace-nowrap">
                Переглянути ціни
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
