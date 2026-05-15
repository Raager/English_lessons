import React, { useEffect, Suspense, lazy, useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import ScrollProgress from './components/ScrollProgress'
import CursorGlow from './components/CursorGlow'
import LoadingScreen from './components/LoadingScreen'

// Lazy-load below-the-fold sections
const About        = lazy(() => import('./components/About'))
const Services     = lazy(() => import('./components/Services'))
const Stats        = lazy(() => import('./components/Stats'))
const Testimonials = lazy(() => import('./components/Testimonials'))
const LessonFormat = lazy(() => import('./components/LessonFormat'))
const Pricing      = lazy(() => import('./components/Pricing'))
const FAQ          = lazy(() => import('./components/FAQ'))
const Contact      = lazy(() => import('./components/Contact'))
const Footer       = lazy(() => import('./components/Footer'))

function SectionFallback() {
  return <div style={{ height: '200px' }} />
}

export default function App() {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 1800)
    return () => clearTimeout(t)
  }, [])

  useEffect(() => {
    if (loading) return
    // IntersectionObserver for .reveal elements
    const io = new IntersectionObserver(
      (entries) => entries.forEach(e => e.isIntersecting && e.target.classList.add('visible')),
      { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
    )
    // Observe existing + future elements via a second observer on body
    const observe = () => document.querySelectorAll('.reveal:not(.visible)').forEach(el => io.observe(el))
    observe()
    const mo = new MutationObserver(observe)
    mo.observe(document.body, { childList: true, subtree: true })
    return () => { io.disconnect(); mo.disconnect() }
  }, [loading])

  if (loading) return <LoadingScreen />

  return (
    <div className="relative bg-[#07111F] min-h-screen overflow-x-hidden">
      <CursorGlow />
      <ScrollProgress />
      <Navbar />
      <main>
        <Hero />
        <Suspense fallback={<SectionFallback />}>
          <About />
          <Services />
          <Stats />
          <Testimonials />
          <LessonFormat />
          <Pricing />
          <FAQ />
          <Contact />
        </Suspense>
      </main>
      <Suspense fallback={null}>
        <Footer />
      </Suspense>
    </div>
  )
}
