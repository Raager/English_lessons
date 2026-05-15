import React, { useState, useCallback, memo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Send, MessageCircle, Instagram, Phone, Mail, CheckCircle, Loader } from 'lucide-react'

const SOCIALS = [
  { icon: MessageCircle, label: 'Telegram',  handle: '@maria_english', href: 'https://t.me/maria_english',
    color: 'rgba(0,136,204,.14)', bdr: 'rgba(0,136,204,.28)', accent: '#2AABEE' },
  { icon: Instagram,     label: 'Instagram', handle: '@maria.english',  href: 'https://instagram.com/maria.english',
    color: 'rgba(225,48,108,.11)', bdr: 'rgba(225,48,108,.28)', accent: '#E1306C' },
  { icon: Phone,         label: 'WhatsApp',  handle: '+380 XX XXX XXXX', href: 'https://wa.me/380XXXXXXXXX',
    color: 'rgba(37,211,102,.11)', bdr: 'rgba(37,211,102,.28)', accent: '#25D366' },
  { icon: Mail,          label: 'Email',     handle: 'maria@english.com', href: 'mailto:maria@english.com',
    color: 'rgba(124,92,255,.11)', bdr: 'rgba(124,92,255,.28)', accent: 'var(--violet-light,#A78BFF)' },
]

const inputCls = "w-full px-4 py-3 sm:py-3.5 rounded-xl text-white text-sm outline-none transition-colors duration-250 placeholder:text-white/20"
const inputStyle = { background: 'rgba(255,255,255,.04)', border: '1px solid rgba(255,255,255,.1)' }

function Field({ label, required, children }) {
  return (
    <div>
      <label className="block text-white/50 text-xs sm:text-sm mb-2">{label}{required && ' *'}</label>
      {children}
    </div>
  )
}

const SocialLink = memo(({ icon: Icon, label, handle, href, color, bdr, accent, i }) => (
  <motion.a href={href} target="_blank" rel="noopener noreferrer"
    className="flex items-center gap-4 p-4 sm:p-5 rounded-2xl group transition-all duration-300"
    style={{ background: color, border: `1px solid ${bdr.replace('.28)', '.14)')}` }}
    whileHover={{ x: 5, borderColor: bdr, background: color.replace('.14)', '.2)').replace('.11)', '.16)') }}
    initial={{ opacity: 0, x: 24 }} whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true }} transition={{ delay: i * .09 }}>
    <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl flex items-center justify-center shrink-0"
      style={{ background: color, border: `1px solid ${bdr}` }}>
      <Icon size={20} style={{ color: accent }} />
    </div>
    <div className="flex-1 min-w-0">
      <p className="text-white font-semibold text-sm font-display">{label}</p>
      <p className="text-white/40 text-xs sm:text-sm truncate">{handle}</p>
    </div>
    <span className="text-white/20 group-hover:text-white/55 transition-colors">→</span>
  </motion.a>
))

export default function Contact() {
  const [form, setForm] = useState({ name: '', phone: '', goal: '', message: '' })
  const [status, setStatus] = useState('idle')

  const set = useCallback((k, v) => setForm(f => ({ ...f, [k]: v })), [])

  const focusStyle = (e) => { e.target.style.borderColor = 'rgba(124,92,255,.5)' }
  const blurStyle  = (e) => { e.target.style.borderColor = 'rgba(255,255,255,.1)' }

  const submit = async (e) => {
    e.preventDefault()
    setStatus('loading')
    await new Promise(r => setTimeout(r, 1600))
    setStatus('success')
  }

  return (
    <section id="contact" className="py-20 sm:py-28 relative overflow-hidden">
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[min(800px,95vw)] h-[min(400px,50vw)] opacity-[.09] pointer-events-none"
        style={{ background: 'radial-gradient(ellipse,rgba(124,92,255,.5) 0%,transparent 70%)' }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="reveal text-center mb-12 sm:mb-16">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-5 text-violet-400 text-sm font-medium"
            style={{ background: 'rgba(124,92,255,.08)', border: '1px solid rgba(124,92,255,.2)' }}>
            Контакти
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-5 font-display">
            Зробіть перший крок<br className="hidden sm:block" />
            <span className="gradient-text"> до вашої мрії</span>
          </h2>
          <p className="text-white/50 text-base sm:text-lg max-w-xl mx-auto">
            Напишіть мені зараз — і вже завтра розпочнемо вашу подорож до досконалої англійської.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-start">
          {/* Form */}
          <div className="reveal">
            <div className="glass rounded-2xl sm:rounded-3xl p-6 sm:p-8 lg:p-10 relative overflow-hidden"
              style={{ border: '1px solid rgba(124,92,255,.2)' }}>
              <div className="absolute top-0 right-0 w-40 h-40 rounded-full opacity-[.14] pointer-events-none"
                style={{ background: 'radial-gradient(circle,var(--violet,#7C5CFF),transparent)', transform: 'translate(30%,-30%)' }} />

              <AnimatePresence mode="wait">
                {status === 'success' ? (
                  <motion.div key="ok" className="flex flex-col items-center justify-center py-10 text-center"
                    initial={{ opacity: 0, scale: .85 }} animate={{ opacity: 1, scale: 1 }}
                    transition={{ type: 'spring', damping: 18 }}>
                    <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full flex items-center justify-center mb-5"
                      style={{ background: 'rgba(124,92,255,.15)', border: '1px solid rgba(124,92,255,.3)' }}>
                      <CheckCircle size={32} style={{ color: 'var(--violet-light,#A78BFF)' }} />
                    </div>
                    <h3 className="text-white text-xl sm:text-2xl font-bold mb-3 font-display">Повідомлення надіслано!</h3>
                    <p className="text-white/50 text-sm sm:text-base max-w-xs">
                      Дякую! Я зв'яжуся з вами протягом кількох годин.
                    </p>
                    <button onClick={() => setStatus('idle')} className="btn-ghost mt-6 text-sm">
                      Надіслати ще одне
                    </button>
                  </motion.div>
                ) : (
                  <motion.form key="form" onSubmit={submit} className="space-y-4 sm:space-y-5 relative z-10"
                    initial={{ opacity: 1 }} exit={{ opacity: 0 }}>
                    <h3 className="text-white font-bold text-lg sm:text-xl mb-5 sm:mb-6 font-display">Записатися на урок</h3>

                    <div className="grid grid-cols-1 xs:grid-cols-2 gap-4">
                      <Field label="Ваше ім'я" required>
                        <input required value={form.name} onChange={e => set('name', e.target.value)}
                          placeholder="Іванко" className={inputCls} style={inputStyle}
                          onFocus={focusStyle} onBlur={blurStyle} />
                      </Field>
                      <Field label="Телефон / Telegram" required>
                        <input required value={form.phone} onChange={e => set('phone', e.target.value)}
                          placeholder="+380 XX XXX XXXX" className={inputCls} style={inputStyle}
                          onFocus={focusStyle} onBlur={blurStyle} />
                      </Field>
                    </div>

                    <Field label="Ваша ціль">
                      <select value={form.goal} onChange={e => set('goal', e.target.value)}
                        className={inputCls + ' appearance-none cursor-pointer'} style={inputStyle}
                        onFocus={focusStyle} onBlur={blurStyle}>
                        <option value="" style={{ background: '#0B1730' }}>Оберіть мету…</option>
                        {['Підготовка до IELTS','Розмовна практика','Бізнес-англійська','Англійська для дитини','Починаю з нуля','Інше'].map(o => (
                          <option key={o} value={o} style={{ background: '#0B1730' }}>{o}</option>
                        ))}
                      </select>
                    </Field>

                    <Field label="Повідомлення (необов'язково)">
                      <textarea rows={3} value={form.message} onChange={e => set('message', e.target.value)}
                        placeholder="Розкажіть більше про себе та свої цілі…"
                        className={inputCls + ' resize-none'} style={inputStyle}
                        onFocus={focusStyle} onBlur={blurStyle} />
                    </Field>

                    <button type="submit" disabled={status === 'loading'}
                      className="btn-primary w-full flex items-center justify-center gap-2 py-3.5 sm:py-4">
                      {status === 'loading'
                        ? <><Loader size={17} className="animate-spin" />Надсилаємо…</>
                        : <><Send size={17} />Записатися на урок</>}
                    </button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Socials */}
          <div className="reveal space-y-4">
            <div className="mb-6">
              <h3 className="text-white font-bold text-lg sm:text-xl mb-2 font-display">Або зв'яжіться напряму</h3>
              <p className="text-white/50 text-sm leading-relaxed">
                Відповідаю у Telegram протягом 15 хвилин у робочий час.
              </p>
            </div>

            {SOCIALS.map((s, i) => <SocialLink key={s.label} {...s} i={i} />)}

            <div className="glass rounded-2xl p-5 mt-4" style={{ border: '1px solid rgba(255,255,255,.07)' }}>
              <h4 className="text-white font-semibold mb-3.5 text-sm font-display">🕐 Час відповіді</h4>
              <div className="space-y-2">
                {[['Telegram / WhatsApp','~15 хв'],['Email','~2–4 год'],['Instagram','~1 год']].map(([c,t]) => (
                  <div key={c} className="flex justify-between text-xs sm:text-sm">
                    <span className="text-white/45">{c}</span>
                    <span className="text-white/70">{t}</span>
                  </div>
                ))}
              </div>
              <div className="mt-4 pt-4" style={{ borderTop: '1px solid rgba(255,255,255,.07)' }}>
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse inline-block shrink-0" />
                  <span className="text-white/50 text-xs">Пн–Пт: 9:00–21:00 · Сб: 10:00–18:00</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
