import React, { memo } from 'react'
import { motion } from 'framer-motion'
import { Check, Zap, Star, Crown } from 'lucide-react'

const PLANS = [
  {
    icon: Zap, name: 'Пробний урок', price: null, period: 'одноразово',
    desc: 'Ідеально, щоб познайомитись і зрозуміти чи підходимо один одному.',
    features: ['60 хвилин спілкування','Визначення рівня','Обговорення цілей','Рекомендації по програмі','Без зобов\'язань'],
    cta: 'Записатися безкоштовно', featured: false,
    accentColor: 'var(--cyan-light,#7EE8FF)', accentBg: 'rgba(79,209,255,.09)', accentBdr: 'rgba(79,209,255,.22)',
  },
  {
    icon: Star, name: 'Стандарт', price: '800', priceUSD: '~$20', period: 'за урок', badge: 'Найпопулярніший',
    desc: 'Оптимальний формат для стабільного прогресу з регулярними заняттями.',
    features: ['60 хвилин на урок','Індивідуальна програма','Домашні завдання + перевірка','Матеріали в подарунок','Підтримка у Telegram','Прогрес-звіт щомісяця'],
    cta: 'Обрати Стандарт', featured: true,
    accentColor: 'var(--violet-light,#A78BFF)', accentBg: 'rgba(124,92,255,.14)', accentBdr: 'rgba(124,92,255,.38)',
  },
  {
    icon: Crown, name: 'Premium', price: '1200', priceUSD: '~$30', period: 'за урок',
    desc: 'Максимальна інтенсивність для тих, хто прагне швидкого прориву.',
    features: ['90 хвилин на урок','Пріоритетний розклад','Необмежена підтримка','Додаткові розмовні сесії','Аналіз помилок + аудіо','Щотижневий звіт','Бібліотека матеріалів'],
    cta: 'Обрати Premium', featured: false,
    accentColor: 'var(--cyan-light,#7EE8FF)', accentBg: 'rgba(79,209,255,.09)', accentBdr: 'rgba(79,209,255,.22)',
  },
]

const PlanCard = memo(({ plan, i }) => {
  const { icon: Icon, name, price, priceUSD, period, desc, features, cta, featured, badge, accentColor, accentBg, accentBdr } = plan
  return (
    <motion.div
      className={`relative rounded-3xl overflow-hidden ${featured ? 'md:-mt-4 md:mb-4' : ''}`}
      initial={{ opacity: 0, y: 42 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }} transition={{ delay: i * .11, duration: .5 }}
      whileHover={{ y: -7 }}
    >
      {featured && (
        <div className="absolute inset-0 rounded-3xl pointer-events-none z-0 p-px"
          style={{ background: 'linear-gradient(135deg,rgba(124,92,255,.6),rgba(79,209,255,.3),rgba(124,92,255,.6))' }}>
          <div className="absolute inset-[1px] rounded-3xl" style={{ background: 'var(--navy-800,#0B1730)' }} />
        </div>
      )}

      <div className="relative z-10 p-6 sm:p-8 flex flex-col h-full"
        style={{
          background: featured
            ? 'linear-gradient(160deg,rgba(124,92,255,.16) 0%,rgba(11,23,48,.96) 60%)'
            : 'rgba(11,23,48,.72)',
          border: featured ? '1px solid rgba(124,92,255,.4)' : '1px solid rgba(255,255,255,.07)',
          borderRadius: '24px',
          boxShadow: featured ? '0 0 60px rgba(124,92,255,.18), 0 0 100px rgba(124,92,255,.08)' : 'none',
        }}>
        {badge && (
          <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 z-20">
            <span className="px-4 py-1.5 rounded-full text-xs font-bold text-white"
              style={{ background: 'linear-gradient(135deg,var(--violet,#7C5CFF),#5B3FE0)' }}>
              ⭐ {badge}
            </span>
          </div>
        )}

        <div className="flex items-center gap-3 mb-5 sm:mb-6">
          <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl flex items-center justify-center shrink-0"
            style={{ background: accentBg, border: `1px solid ${accentBdr}` }}>
            <Icon size={19} style={{ color: accentColor }} />
          </div>
          <h3 className="text-white font-bold text-base sm:text-lg font-display">{name}</h3>
        </div>

        <div className="mb-4">
          {!price ? (
            <p className="text-2xl sm:text-3xl font-bold gradient-text font-display">Безкоштовно</p>
          ) : (
            <div className="flex items-end gap-2">
              <span className="text-3xl sm:text-4xl font-bold text-white font-display">₴{price}</span>
              <div className="mb-1">
                <span className="text-white/30 text-xs block">{priceUSD}</span>
                <span className="text-white/40 text-xs">/ {period}</span>
              </div>
            </div>
          )}
        </div>

        <p className="text-white/50 text-sm leading-relaxed mb-6">{desc}</p>

        <ul className="space-y-2.5 sm:space-y-3 mb-7 flex-1">
          {features.map(f => (
            <li key={f} className="flex items-start gap-2.5">
              <div className="w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-0.5"
                style={{ background: accentBg, border: `1px solid ${accentBdr}` }}>
                <Check size={10} style={{ color: accentColor }} />
              </div>
              <span className="text-white/65 text-xs sm:text-sm">{f}</span>
            </li>
          ))}
        </ul>

        <motion.button
          onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
          className={`w-full py-3.5 sm:py-4 rounded-2xl font-semibold text-sm transition-all duration-300 ${featured ? 'btn-primary' : 'btn-ghost'}`}
          whileHover={{ scale: 1.02 }} whileTap={{ scale: .98 }}
          style={!featured ? { borderColor: accentBdr, color: accentColor } : {}}>
          {cta}
        </motion.button>
      </div>
    </motion.div>
  )
})

export default function Pricing() {
  return (
    <section id="pricing" className="py-20 sm:py-28 relative overflow-hidden">
      <div className="absolute bottom-0 right-1/4 w-[min(500px,60vw)] h-[min(500px,60vw)] rounded-full opacity-[.07] pointer-events-none"
        style={{ background: 'radial-gradient(circle,rgba(124,92,255,.4) 0%,transparent 70%)' }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="reveal text-center mb-12 sm:mb-16">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-5 text-violet-400 text-sm font-medium"
            style={{ background: 'rgba(124,92,255,.08)', border: '1px solid rgba(124,92,255,.2)' }}>
            Ціни
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-5 font-display">
            Прозорі ціни,<br className="hidden sm:block" />
            <span className="gradient-text"> максимальна цінність</span>
          </h2>
          <p className="text-white/50 text-base sm:text-lg max-w-xl mx-auto">
            Інвестиція у вашу англійську — це інвестиція у вашу кар'єру та свободу.
          </p>
        </div>

        {/* Mobile: stack, md: 3-col */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 sm:gap-6 lg:gap-8 items-start">
          {PLANS.map((p, i) => <PlanCard key={p.name} plan={p} i={i} />)}
        </div>

        <motion.p className="text-center text-white/30 text-xs sm:text-sm mt-8 sm:mt-10 max-w-lg mx-auto"
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
          * Ціни у гривнях. Оплата: PrivatBank, Monobank, PayPal, Wise. Пакети зі знижкою.
        </motion.p>
      </div>
    </section>
  )
}
