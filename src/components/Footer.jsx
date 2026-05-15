import React, { memo } from 'react'
import { motion } from 'framer-motion'
import { MessageCircle, Instagram, Mail, ArrowUp } from 'lucide-react'

const NAV = [
  { label: 'Про мене',   href: '#about' },
  { label: 'Послуги',   href: '#services' },
  { label: 'Результати', href: '#stats' },
  { label: 'Відгуки',   href: '#testimonials' },
  { label: 'Ціни',      href: '#pricing' },
  { label: 'FAQ',        href: '#faq' },
  { label: 'Контакти',  href: '#contact' },
]

const go = (href) => document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })

const SocIcon = memo(({ Icon, href, color }) => (
  <motion.a href={href} target="_blank" rel="noopener noreferrer"
    className="w-9 h-9 rounded-xl flex items-center justify-center transition-all duration-300"
    style={{ background: 'rgba(255,255,255,.05)', border: '1px solid rgba(255,255,255,.08)' }}
    whileHover={{ scale: 1.12, borderColor: color, background: `${color}20` }}>
    <Icon size={15} style={{ color }} />
  </motion.a>
))

export default function Footer() {
  return (
    <footer className="relative overflow-hidden pt-14 sm:pt-16 pb-8"
      style={{ borderTop: '1px solid rgba(124,92,255,.1)', background: 'rgba(4,9,15,.85)' }}>
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[min(600px,90vw)] h-[1px]"
        style={{ background: 'linear-gradient(90deg,transparent,rgba(124,92,255,.45),transparent)' }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 sm:gap-12 mb-10 sm:mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-5">
              <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl flex items-center justify-center shrink-0"
                style={{ background: 'linear-gradient(135deg,rgba(124,92,255,.28),rgba(79,209,255,.14))', border: '1px solid rgba(124,92,255,.4)' }}>
                <span className="gradient-text font-bold text-xs sm:text-sm font-display">МБ</span>
              </div>
              <div>
                <p className="text-white font-semibold text-sm font-display">Марія Бурлак</p>
                <p className="text-white/40 text-[11px]">English Tutor · Cambridge CELTA</p>
              </div>
            </div>
            <p className="text-white/40 text-sm leading-relaxed max-w-xs mb-6">
              Онлайн-репетитор з англійської мови. Допомагаю досягати реальних результатів.
            </p>
            <div className="flex items-center gap-2.5">
              <SocIcon Icon={MessageCircle} href="https://t.me/maria_english"        color="#2AABEE" />
              <SocIcon Icon={Instagram}     href="https://instagram.com/maria.english" color="#E1306C" />
              <SocIcon Icon={Mail}          href="mailto:maria@english.com"           color="var(--violet-light,#A78BFF)" />
            </div>
          </div>

          {/* Nav */}
          <div>
            <h4 className="text-white/60 text-[11px] font-semibold tracking-[.25em] uppercase mb-5">Навігація</h4>
            <ul className="grid grid-cols-2 gap-y-2 gap-x-3">
              {NAV.map(l => (
                <li key={l.href}>
                  <button onClick={() => go(l.href)}
                    className="text-white/45 hover:text-white text-sm transition-colors hover-underline">
                    {l.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* CTA */}
          <div>
            <h4 className="text-white/60 text-[11px] font-semibold tracking-[.25em] uppercase mb-5">Запишіться зараз</h4>
            <p className="text-white/40 text-sm leading-relaxed mb-5">
              Перший пробний урок — безкоштовно. Починаємо вже цього тижня.
            </p>
            <motion.button onClick={() => go('#contact')} className="btn-primary text-sm w-full sm:w-auto"
              whileHover={{ scale: 1.02 }} whileTap={{ scale: .97 }}>
              Записатися →
            </motion.button>
          </div>
        </div>

        <div className="h-px w-full mb-6" style={{ background: 'rgba(255,255,255,.05)' }} />

        <div className="flex flex-col xs:flex-row items-center justify-between gap-4">
          <p className="text-white/25 text-xs text-center xs:text-left">
            © {new Date().getFullYear()} Марія Бурлак. Усі права захищено. Зроблено з ❤️
          </p>
          <div className="flex items-center gap-5">
            <span className="text-white/25 text-xs">Зроблено в Україні 🇺🇦</span>
            <motion.button
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="w-9 h-9 rounded-xl flex items-center justify-center text-white/30 hover:text-white transition-colors"
              style={{ background: 'rgba(255,255,255,.04)', border: '1px solid rgba(255,255,255,.07)' }}
              whileHover={{ scale: 1.1, y: -2 }} aria-label="Нагору">
              <ArrowUp size={15} />
            </motion.button>
          </div>
        </div>
      </div>
    </footer>
  )
}
