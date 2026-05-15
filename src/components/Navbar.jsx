import React, { useState, useEffect, useCallback, memo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'

const NAV = [
  { label: 'Про мене',   href: '#about' },
  { label: 'Послуги',   href: '#services' },
  { label: 'Результати', href: '#stats' },
  { label: 'Відгуки',   href: '#testimonials' },
  { label: 'Ціни',      href: '#pricing' },
  { label: 'Контакти',  href: '#contact' },
]

const NavLink = memo(({ label, href, onClick }) => (
  <button onClick={() => onClick(href)}
    className="text-white/60 hover:text-white text-sm font-medium transition-colors hover-underline">
    {label}
  </button>
))

export default function Navbar() {
  const [scrolled,    setScrolled]   = useState(false)
  const [mobileOpen,  setMobileOpen] = useState(false)

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', fn, { passive: true })
    return () => window.removeEventListener('scroll', fn)
  }, [])

  // lock body scroll when mobile menu open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [mobileOpen])

  const go = useCallback((href) => {
    setMobileOpen(false)
    setTimeout(() => {
      const el = document.querySelector(href)
      if (el) el.scrollIntoView({ behavior: 'smooth' })
    }, mobileOpen ? 300 : 0)
  }, [mobileOpen])

  return (
    <>
      <motion.nav
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
        style={{
          background:   scrolled ? 'rgba(7,17,31,.88)' : 'transparent',
          backdropFilter: scrolled ? 'blur(20px)' : 'none',
          WebkitBackdropFilter: scrolled ? 'blur(20px)' : 'none',
          borderBottom: scrolled ? '1px solid rgba(124,92,255,.1)' : '1px solid transparent',
        }}
        initial={{ y: -80 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.55, ease: [0.22,1,0.36,1] }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16 sm:h-20">
          {/* Logo */}
          <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex items-center gap-2.5 group shrink-0">
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl flex items-center justify-center text-xs font-bold font-display"
              style={{
                background: 'linear-gradient(135deg,rgba(124,92,255,.3),rgba(79,209,255,.15))',
                border: '1px solid rgba(124,92,255,.4)',
              }}>
              <span className="gradient-text">МБ</span>
            </div>
            <div className="hidden xs:block">
              <p className="text-white font-semibold text-sm leading-none font-display">Марія Бурлак</p>
              <p className="text-white/40 text-[11px] mt-0.5">English Tutor</p>
            </div>
          </button>

          {/* Desktop nav */}
          <div className="hidden lg:flex items-center gap-7">
            {NAV.map(l => <NavLink key={l.href} {...l} onClick={go} />)}
          </div>

          {/* Desktop CTA */}
          <div className="hidden lg:block">
            <button onClick={() => go('#contact')} className="btn-primary text-sm px-6 py-3">
              Записатися на урок
            </button>
          </div>

          {/* Mobile burger */}
          <button
            className="lg:hidden w-10 h-10 flex items-center justify-center text-white/70 hover:text-white transition-colors"
            onClick={() => setMobileOpen(o => !o)}
            aria-label="Меню"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              className="fixed inset-0 z-40 lg:hidden bg-black/60 backdrop-blur-sm"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
            />
            <motion.div
              className="fixed top-0 right-0 bottom-0 z-50 lg:hidden w-[78vw] max-w-xs flex flex-col"
              style={{ background: 'rgba(7,17,31,.98)', borderLeft: '1px solid rgba(124,92,255,.18)' }}
              initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 280 }}
            >
              {/* Close row */}
              <div className="flex items-center justify-between px-6 pt-5 pb-4"
                style={{ borderBottom: '1px solid rgba(255,255,255,.06)' }}>
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold font-display"
                    style={{ background: 'rgba(124,92,255,.2)', border: '1px solid rgba(124,92,255,.35)' }}>
                    <span className="gradient-text">МБ</span>
                  </div>
                  <span className="text-white/70 text-sm font-display font-semibold">Марія Бурлак</span>
                </div>
                <button onClick={() => setMobileOpen(false)}
                  className="w-8 h-8 flex items-center justify-center text-white/50 hover:text-white">
                  <X size={18} />
                </button>
              </div>

              {/* Links */}
              <nav className="flex-1 overflow-y-auto px-4 py-4 space-y-1">
                {NAV.map((l, i) => (
                  <motion.button
                    key={l.href}
                    onClick={() => go(l.href)}
                    className="w-full text-left px-4 py-3.5 rounded-xl text-white/70 hover:text-white hover:bg-white/5 text-base font-medium transition-colors"
                    style={{ fontFamily: 'Plus Jakarta Sans' }}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                  >
                    {l.label}
                  </motion.button>
                ))}
              </nav>

              {/* Bottom CTA */}
              <div className="px-4 pb-8 pt-4" style={{ borderTop: '1px solid rgba(255,255,255,.06)' }}>
                <button onClick={() => go('#contact')} className="btn-primary w-full">
                  Записатися на урок
                </button>
                <p className="text-white/25 text-xs text-center mt-3">Перший урок — безкоштовно</p>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
