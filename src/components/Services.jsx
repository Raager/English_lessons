import React, { memo } from 'react'
import { motion } from 'framer-motion'
import { MessageCircle, Target, Briefcase, Baby, BookOpen, Sparkles } from 'lucide-react'

const SERVICES = [
  { icon: MessageCircle, title: 'Розмовна англійська',   desc: 'Подолайте мовний бар\'єр. Живі діалоги, рольові ігри, реальні ситуації.', tags: ['Speaking Club','Pronunciation','Fluency'], violet: true },
  { icon: Target,        title: 'Підготовка до IELTS',   desc: 'Стратегічна підготовка: всі 4 модулі, пробні тести, реальні завдання.', tags: ['Academic','General','Score 7+'], violet: false },
  { icon: Briefcase,     title: 'Бізнес-англійська',     desc: 'Переговори, презентації, ділове листування, конференц-дзвінки.', tags: ['Emails','Presentations','Negotiations'], violet: true },
  { icon: Baby,          title: 'Англійська для дітей',  desc: 'Ігрові методики, пісні, казки — навчання через задоволення з 5 років.', tags: ['Від 5 років','Ігри','Phonics'], violet: false },
  { icon: BookOpen,      title: 'Граматика',             desc: 'Чіткі пояснення без нудних правил. Граматика в живому мовленні.', tags: ['A1–C2','Grammar in Use','Practice'], violet: true },
  { icon: Sparkles,      title: 'Для початківців',       desc: 'Починаєте з нуля? Побудуємо міцну базу крок за кроком, без стресу.', tags: ['З нуля','Базовий рівень','A1–A2'], violet: false },
]

const Card = memo(({ icon: Icon, title, desc, tags, violet, i }) => {
  const accent    = violet ? 'var(--violet-light,#A78BFF)' : 'var(--cyan-light,#7EE8FF)'
  const accentBg  = violet ? 'rgba(124,92,255,.12)' : 'rgba(79,209,255,.1)'
  const accentBdr = violet ? 'rgba(124,92,255,.28)' : 'rgba(79,209,255,.28)'
  return (
    <motion.div
      className="relative rounded-2xl p-6 sm:p-7 group cursor-pointer overflow-hidden gradient-border"
      style={{ background: 'rgba(11,23,48,.72)' }}
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: i * .07, duration: .45 }}
      whileHover={{ y: -7 }}
    >
      <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{ background: `radial-gradient(circle at 50% 0%, ${accentBg} 0%,transparent 60%)` }} />
      <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl flex items-center justify-center mb-5 relative z-10 transition-transform duration-300 group-hover:scale-110"
        style={{ background: accentBg, border: `1px solid ${accentBdr}` }}>
        <Icon size={20} style={{ color: accent }} />
      </div>
      <h3 className="text-white font-bold text-base sm:text-lg mb-3 relative z-10 font-display">{title}</h3>
      <p className="text-white/50 text-sm leading-relaxed mb-5 relative z-10">{desc}</p>
      <div className="flex flex-wrap gap-2 relative z-10">
        {tags.map(t => (
          <span key={t} className="text-xs px-2.5 py-1 rounded-full"
            style={{ background: accentBg, color: accent, border: `1px solid ${accentBdr}50` }}>
            {t}
          </span>
        ))}
      </div>
    </motion.div>
  )
})

export default function Services() {
  return (
    <section id="services" className="py-20 sm:py-28 relative overflow-hidden">
      <div className="absolute bottom-0 left-0 w-[min(600px,70vw)] h-[min(400px,50vw)] rounded-full opacity-[.07] pointer-events-none"
        style={{ background: 'radial-gradient(circle,rgba(124,92,255,.5) 0%,transparent 70%)' }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="reveal text-center mb-12 sm:mb-16">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-5 text-violet-400 text-sm font-medium"
            style={{ background: 'rgba(124,92,255,.08)', border: '1px solid rgba(124,92,255,.2)' }}>
            Послуги
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-5 font-display">
            Знайдіть свій<br className="hidden sm:block" />
            <span className="gradient-text"> ідеальний формат</span>
          </h2>
          <p className="text-white/50 text-base sm:text-lg max-w-xl mx-auto">
            Кожен напрямок — продумана програма з чіткими цілями та вимірним результатом.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {SERVICES.map((s, i) => <Card key={s.title} {...s} i={i} />)}
        </div>

        <div className="text-center mt-12 reveal">
          <p className="text-white/40 mb-4 text-sm sm:text-base">Не впевнені, який формат підходить саме вам?</p>
          <button onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })} className="btn-ghost text-sm sm:text-base">
            Отримайте безкоштовну консультацію
          </button>
        </div>
      </div>
    </section>
  )
}
