import { useEffect } from 'react'

export default function CursorGlow() {
  useEffect(() => {
    // Only on non-touch desktop
    if (window.matchMedia('(hover: none)').matches) return
    const el = document.createElement('div')
    el.className = 'cursor-glow'
    document.body.appendChild(el)
    let raf
    const move = (e) => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        el.style.left = e.clientX + 'px'
        el.style.top  = e.clientY + 'px'
      })
    }
    window.addEventListener('mousemove', move, { passive: true })
    return () => {
      window.removeEventListener('mousemove', move)
      cancelAnimationFrame(raf)
      el.remove()
    }
  }, [])
  return null
}
