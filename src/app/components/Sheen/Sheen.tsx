'use client'

import { useEffect, useRef } from 'react'

export default function Sheen() {
  const light = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = light.current
    const host = el?.parentElement?.parentElement
    if (!el || !host) return
    let raf = 0
    const move = (e: PointerEvent) => {
      const r = host.getBoundingClientRect()
      const x = e.clientX - r.left
      const y = e.clientY - r.top
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        el.style.transform = `translate3d(${x}px, ${y}px, 0)`
        el.style.opacity = '1'
      })
    }
    const leave = () => {
      el.style.opacity = '0'
    }
    host.addEventListener('pointermove', move)
    host.addEventListener('pointerleave', leave)
    return () => {
      cancelAnimationFrame(raf)
      host.removeEventListener('pointermove', move)
      host.removeEventListener('pointerleave', leave)
    }
  }, [])

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <div ref={light} className="sheen" />
    </div>
  )
}
