'use client'

import {
  type KeyboardEvent,
  type PointerEvent,
  useCallback,
  useEffect,
  useRef,
  useState,
} from 'react'
import { lenses } from '@/data/profile'
import styles from './Dial.module.css'

const DETENTS = [-50, 0, 50]
const MIN = -78
const MAX = 78

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v))
const nearest = (angle: number) =>
  DETENTS.reduce(
    (best, d, i) => (Math.abs(d - angle) < Math.abs(DETENTS[best] - angle) ? i : best),
    0,
  )

function pointerAngle(e: PointerEvent, el: HTMLElement) {
  const r = el.getBoundingClientRect()
  return (
    (Math.atan2(e.clientX - (r.left + r.width / 2), r.top + r.height / 2 - e.clientY) * 180) /
    Math.PI
  )
}

export default function Dial() {
  const [index, setIndex] = useState(0)
  const knob = useRef<HTMLDivElement>(null)
  const dialEl = useRef<HTMLDivElement>(null)
  const angle = useRef(DETENTS[0])
  const velocity = useRef(0)
  const target = useRef(DETENTS[0])
  const frame = useRef(0)
  const drag = useRef<{ last: number } | null>(null)
  const reduced = useRef(false)

  const paint = useCallback(() => {
    if (knob.current) knob.current.style.transform = `rotate(${angle.current}deg)`
  }, [])

  const settle = useCallback(
    (to: number) => {
      target.current = to
      cancelAnimationFrame(frame.current)
      if (reduced.current) {
        angle.current = to
        velocity.current = 0
        paint()
        return
      }
      let last = performance.now()
      const step = (now: number) => {
        const dt = Math.min((now - last) / 1000, 1 / 30)
        last = now
        velocity.current += (240 * (target.current - angle.current) - 19 * velocity.current) * dt
        angle.current += velocity.current * dt
        paint()
        if (Math.abs(velocity.current) > 0.4 || Math.abs(target.current - angle.current) > 0.05) {
          frame.current = requestAnimationFrame(step)
        } else {
          angle.current = target.current
          velocity.current = 0
          paint()
        }
      }
      frame.current = requestAnimationFrame(step)
    },
    [paint],
  )

  const select = useCallback(
    (i: number) => {
      const next = clamp(i, 0, DETENTS.length - 1)
      setIndex((prev) => {
        if (prev !== next) navigator.vibrate?.(8)
        return next
      })
      settle(DETENTS[next])
    },
    [settle],
  )

  useEffect(() => {
    reduced.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    return () => cancelAnimationFrame(frame.current)
  }, [])

  useEffect(() => {
    document.documentElement.dataset.lens = lenses[index].id
  }, [index])

  useEffect(() => {
    const el = dialEl.current
    const section = el?.closest('section')
    if (!el || !section) return
    const desktop = window.matchMedia('(min-width: 1024px)')
    const smooth = (x: number) => x * x * (3 - 2 * x)
    const detentSpace = (p: number) => {
      if (p < 0.18) return 0
      if (p < 0.42) return smooth((p - 0.18) / 0.24)
      if (p < 0.58) return 1
      if (p < 0.82) return 1 + smooth((p - 0.58) / 0.24)
      return 2
    }
    const progress = () => {
      if (desktop.matches) {
        const r = section.getBoundingClientRect()
        const range = r.height - window.innerHeight
        return range > 0 ? clamp(-r.top / range, 0, 1) : 0
      }
      const r = el.getBoundingClientRect()
      const centre = r.top + r.height / 2
      return clamp((window.innerHeight * 0.85 - centre) / (window.innerHeight * 0.6), 0, 1)
    }
    let raf = 0
    let idle = 0
    let lastT = detentSpace(progress())
    const update = () => {
      raf = 0
      if (drag.current) return
      const t = detentSpace(progress())
      if (t === lastT) return
      lastT = t
      settle(DETENTS[0] + t * (DETENTS[1] - DETENTS[0]))
      window.clearTimeout(idle)
      if (t % 1 !== 0) idle = window.setTimeout(() => settle(DETENTS[Math.round(t)]), 160)
      const i = Math.round(t)
      setIndex((prev) => {
        if (prev !== i) navigator.vibrate?.(8)
        return i
      })
    }
    if (lastT !== 0) {
      settle(DETENTS[0] + lastT * (DETENTS[1] - DETENTS[0]))
      setIndex(Math.round(lastT))
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(raf)
      window.clearTimeout(idle)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [settle])

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    cancelAnimationFrame(frame.current)
    velocity.current = 0
    e.currentTarget.setPointerCapture(e.pointerId)
    drag.current = { last: pointerAngle(e, e.currentTarget) }
  }

  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!drag.current) return
    const now = pointerAngle(e, e.currentTarget)
    let delta = now - drag.current.last
    if (delta > 180) delta -= 360
    if (delta < -180) delta += 360
    drag.current.last = now
    angle.current = clamp(angle.current + delta, MIN, MAX)
    paint()
    const i = nearest(angle.current)
    setIndex((prev) => {
      if (prev !== i) navigator.vibrate?.(8)
      return i
    })
  }

  const onPointerUp = () => {
    if (!drag.current) return
    drag.current = null
    select(nearest(angle.current))
  }

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const moves: Record<string, number> = {
      ArrowRight: index + 1,
      ArrowUp: index + 1,
      ArrowLeft: index - 1,
      ArrowDown: index - 1,
      Home: 0,
      End: DETENTS.length - 1,
    }
    if (!(e.key in moves)) return
    e.preventDefault()
    select(moves[e.key])
  }

  const lens = lenses[index]

  return (
    <div className={styles.instrument}>
      <div ref={dialEl} className={styles.dial}>
        <svg className={styles.ticks} viewBox="-118 -118 236 236" aria-hidden="true">
          {Array.from({ length: 33 }, (_, n) => {
            const a = MIN + (n * (MAX - MIN)) / 32
            const major = DETENTS.some((d) => Math.abs(d - a) < 0.5)
            const rad = (a * Math.PI) / 180
            const r1 = 104
            const r2 = major ? 114 : 109
            return (
              <line
                key={a}
                x1={Math.sin(rad) * r1}
                y1={-Math.cos(rad) * r1}
                x2={Math.sin(rad) * r2}
                y2={-Math.cos(rad) * r2}
                stroke={major ? '#8c8c92' : '#2a2a2e'}
                strokeWidth={major ? 1.6 : 1}
              />
            )
          })}
        </svg>

        {lenses.map((l, i) => {
          const rad = (DETENTS[i] * Math.PI) / 180
          const r = 70
          return (
            <button
              key={l.id}
              type="button"
              className={`etched ${styles.detent}`}
              style={{ left: `${50 + Math.sin(rad) * r}%`, top: `${50 - Math.cos(rad) * r}%` }}
              aria-pressed={index === i}
              onClick={() => select(i)}
            >
              <span className="lamp" data-on={index === i} aria-hidden="true" />
              {l.label}
            </button>
          )
        })}

        <div className={styles.bezel} />
        <div className={styles.sweep}>
          <div
            ref={knob}
            className={styles.knob}
            role="slider"
            tabIndex={0}
            aria-label="Lens"
            aria-valuemin={0}
            aria-valuemax={DETENTS.length - 1}
            aria-valuenow={index}
            aria-valuetext={lens.label}
            style={{ transform: `rotate(${DETENTS[0]}deg)` }}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            onPointerCancel={onPointerUp}
            onKeyDown={onKeyDown}
          >
            <div className={styles.cap} />
            <span className={styles.indicator} />
          </div>
        </div>
        <div className={styles.glint} aria-hidden="true" />
      </div>

      <div className={`recess ${styles.readout}`} aria-live="polite">
        <div key={lens.id} className="reveal">
          <p className={styles.headline}>{lens.headline}</p>
          <ul className={styles.lines}>
            {lens.lines.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}
