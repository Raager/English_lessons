import React, { memo } from 'react'
import { motion } from 'framer-motion'
import { Heart, Target, Globe, Users } from 'lucide-react'

const TIMELINE = [
  { year: '2017', title: 'Початок викладання',  desc: 'Перші кроки як репетитор — і вже тоді відчутні результати студентів.' },
  { year: '2019', title: 'Сертифікація CELTA',  desc: 'Отримала міжнародний сертифікат Cambridge CELTA з відзнакою.' },
  { year: '2021', title: 'Онлайн-формат',       desc: 'Повністю перейшла в онлайн — і охопила студентів з усього світу.' },
  { year: '2024', title: '200+ студентів',       desc: 'Сотні успішних кейсів: IELTS 7.5+, роботи мрії, переїзди за кордон.' },
]

const VALUES = [
  { icon: Heart,  title: 'Індивідуальний підхід',  desc: 'Кожен урок будується під вас — ваш темп, ваші цілі, ваш стиль.' },
  { icon: Target, title: 'Орієнтація на результат', desc: 'Не просто теорія — реальний прогрес вже за місяць.' },
  { icon: Globe,  title: 'Живі матеріали',          desc: 'Netflix, подкасти, BBC — навчання через справжній контент.' },
  { icon: Users,  title: 'Підтримка 24/7',          desc: 'Питання між уроками? Завжди можна написати у Telegram.' },
]

const ValueCard = memo(({ icon: Icon, title, desc, i }) => (
  <motion.div
    className="glass-light rounded-2xl p-5 sm:p-6 group"
    style={{ border: '1px solid rgba(255,255,255,.06)' }}
    whileHover={{ y: -5 }}
    initial={{ opacity: 0, y: 24 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay: i * .08 }}
  >
    <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl flex items-center justify-center mb-4 transition-transform duration-300 group-hover:scale-110"
      style={{ background: 'rgba(124,92,255,.14)', border: '1px solid rgba(124,92,255,.28)' }}>
      <Icon size={18} style={{ color: 'var(--violet-light,#A78BFF)' }} />
    </div>
    <h4 className="text-white font-semibold text-sm mb-2 font-display">{title}</h4>
    <p className="text-white/45 text-sm leading-relaxed">{desc}</p>
  </motion.div>
))

export default function About() {
  return (
    <section id="about" className="py-20 sm:py-28 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[min(500px,60vw)] h-[min(500px,60vw)] rounded-full opacity-[.09] pointer-events-none"
        style={{ background: 'radial-gradient(circle,rgba(79,209,255,.5) 0%,transparent 70%)' }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="reveal text-center mb-14 sm:mb-20">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-5 text-cyan-400 text-sm font-medium"
            style={{ background: 'rgba(79,209,255,.08)', border: '1px solid rgba(79,209,255,.2)' }}>
            Про мене
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-5 font-display">
            Ваш шлях до англійської<br className="hidden sm:block" />
            <span className="gradient-text"> починається тут</span>
          </h2>
          <p className="text-white/50 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            Мене звати Марія Бурлак. Я — сертифікований репетитор з англійської з 7+ роками досвіду.
            Моя місія — зробити англійську доступною, зрозумілою та цікавою.
          </p>
        </div>

        {/* Main grid */}
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-start mb-16 sm:mb-24">
          {/* Story card */}
          <div className="reveal">
            <div className="glass rounded-2xl sm:rounded-3xl p-6 sm:p-8 lg:p-10 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-36 h-36 rounded-full opacity-20 pointer-events-none"
                style={{ background: 'radial-gradient(circle,var(--violet,#7C5CFF),transparent)', transform: 'translate(30%,-30%)' }} />

              <div className="flex items-center gap-4 mb-7">
                <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl flex items-center justify-center text-3xl shrink-0"
                  style={{ background: 'rgba(124,92,255,.15)', border: '1px solid rgba(124,92,255,.3)' }}>
                  👩‍🏫
                </div>
                <div>
                  <h3 className="text-white font-bold text-lg sm:text-xl font-display">Марія Бурлак</h3>
                  <p className="text-white/40 text-xs sm:text-sm">Cambridge CELTA · 7+ років досвіду</p>
                </div>
              </div>

              <p className="text-white/60 leading-relaxed mb-5 text-sm sm:text-base">
                Я відчула на собі, як важко вчити мову без правильного підходу — і вирішила змінити це для своїх студентів.
                Закінчила факультет іноземних мов, отримала сертифікат Cambridge CELTA та пройшла навчання у Великій Британії.
              </p>
              <p className="text-white/60 leading-relaxed mb-7 text-sm sm:text-base">
                Зараз навчаю онлайн студентів з України, Польщі, Канади та інших країн. Мій підхід —
                поєднати академічну базу з живою розмовною практикою, щоб ви говорили впевнено в реальному житті.
              </p>

              <div className="flex flex-wrap gap-2">
                {['Cambridge CELTA','IELTS Specialist','Business English','Kids Expert'].map(t => (
                  <span key={t} className="px-3 py-1.5 rounded-full text-[11px] sm:text-xs font-medium text-violet-400"
                    style={{ background: 'rgba(124,92,255,.12)', border: '1px solid rgba(124,92,255,.22)' }}>
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Timeline */}
          <div className="reveal space-y-5">
            {TIMELINE.map(({ year, title, desc }, i) => (
              <motion.div key={year}
                className="flex gap-4 sm:gap-5 group"
                initial={{ opacity: 0, x: 24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * .09, duration: .45 }}>
                <div className="flex flex-col items-center">
                  <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl flex items-center justify-center text-[11px] sm:text-xs font-bold shrink-0 transition-transform duration-300 group-hover:scale-105 font-display"
                    style={{
                      background: 'linear-gradient(135deg,rgba(124,92,255,.28),rgba(79,209,255,.18))',
                      border: '1px solid rgba(124,92,255,.32)',
                      color: 'var(--violet-light,#A78BFF)',
                    }}>
                    {year}
                  </div>
                  {i < TIMELINE.length - 1 && (
                    <div className="w-px flex-1 mt-3"
                      style={{ background: 'linear-gradient(to bottom,rgba(124,92,255,.28),transparent)' }} />
                  )}
                </div>
                <div className="pb-4 sm:pb-6">
                  <h4 className="text-white font-semibold mb-1 font-display text-sm sm:text-base">{title}</h4>
                  <p className="text-white/50 text-xs sm:text-sm leading-relaxed">{desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Values */}
        <div className="reveal">
          <h3 className="text-xl sm:text-2xl font-bold text-white text-center mb-8 sm:mb-10 font-display">
            Мої принципи роботи
          </h3>
          <div className="grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {VALUES.map((v, i) => <ValueCard key={v.title} {...v} i={i} />)}
          </div>
        </div>
      </div>
    </section>
  )
}
