'use client'

import { useEffect, useRef, useState } from 'react'

interface Screen {
  x: Float32Array
  y: Float32Array
  r: Float32Array
  count: number
}

const INK_ANGLE = (15 * Math.PI) / 180
const WHITE_ANGLE = (45 * Math.PI) / 180
const SWEEP_MS = 1100
const BAND = 0.18

const smooth = (t: number) => t * t * (3 - 2 * t)
const clamp01 = (t: number) => Math.min(1, Math.max(0, t))

function sampleLuminance(img: HTMLImageElement, w: number, h: number) {
  const c = document.createElement('canvas')
  c.width = Math.round(w)
  c.height = Math.round(h)
  const ctx = c.getContext('2d', { willReadFrequently: true })
  if (!ctx || !c.width || !c.height) return null
  const scale = Math.max(w / img.naturalWidth, h / img.naturalHeight)
  const dw = img.naturalWidth * scale
  const dh = img.naturalHeight * scale
  ctx.drawImage(img, (w - dw) / 2, (h - dh) * 0.3, dw, dh)
  const { data } = ctx.getImageData(0, 0, c.width, c.height)
  return (x: number, y: number) => {
    const i =
      (Math.min(c.height - 1, Math.max(0, y | 0)) * c.width +
        Math.min(c.width - 1, Math.max(0, x | 0))) *
      4
    return (0.2126 * data[i] + 0.7152 * data[i + 1] + 0.0722 * data[i + 2]) / 255
  }
}

function buildScreen(
  w: number,
  h: number,
  pitch: number,
  angle: number,
  tone: (x: number, y: number) => number,
): Screen {
  const cos = Math.cos(angle)
  const sin = Math.sin(angle)
  const reach = Math.hypot(w, h)
  const max = Math.ceil(reach / pitch + 2) ** 2
  const x = new Float32Array(max)
  const y = new Float32Array(max)
  const r = new Float32Array(max)
  let n = 0
  for (let u = -reach / 2; u < reach / 2; u += pitch) {
    for (let v = -reach / 2; v < reach / 2; v += pitch) {
      const px = w / 2 + u * cos - v * sin
      const py = h / 2 + u * sin + v * cos
      if (px < -pitch || py < -pitch || px > w + pitch || py > h + pitch) continue
      const t = tone(px, py)
      if (t <= 0.02) continue
      x[n] = px
      y[n] = py
      const grain = Math.sin(px * 12.9898 + py * 78.233) * 43758.5453
      r[n] = Math.sqrt(t) * pitch * 0.62 * (0.86 + 0.28 * (grain - Math.floor(grain)))
      n++
    }
  }
  return { x, y, r, count: n }
}

export default function Halftone({ src, label }: { src: string; label: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [status, setStatus] = useState<'loading' | 'ready' | 'failed'>('loading')

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return
    const root = document.documentElement
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const readInk = () => getComputedStyle(root).getPropertyValue('--ink').trim() || '#5ec8e5'
    const paper = getComputedStyle(root).getPropertyValue('--color-paper').trim() || '#f2ede2'

    let w = 0
    let h = 0
    let ink: Screen | null = null
    let white: Screen | null = null
    let frame = 0
    let disposed = false
    const img = new Image()

    const state = {
      inkNow: readInk(),
      inkWas: '',
      inkStart: 0,
      whiteStart: 0,
      px: -1e4,
      py: -1e4,
      tx: -1e4,
      ty: -1e4,
      hover: 0,
      hoverTarget: 0,
    }

    const layout = () => {
      const rect = canvas.getBoundingClientRect()
      if (!rect.width || !rect.height || !img.naturalWidth) return
      w = rect.width
      h = rect.height
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.round(w * dpr)
      canvas.height = Math.round(h * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const lum = sampleLuminance(img, w, h)
      if (!lum) return
      const pitch = Math.max(5, Math.min(9, w / 78))
      const focus = (x: number, y: number) => {
        const dx = (x / w - 0.5) / 0.62
        const dy = (y / h - 0.42) / 0.7
        return 1 - smooth(clamp01(Math.hypot(dx, dy) - 0.35))
      }
      ink = buildScreen(w, h, pitch, INK_ANGLE, (x, y) => lum(x, y) ** 1.15 * focus(x, y))
      white = buildScreen(
        w,
        h,
        pitch * 1.15,
        WHITE_ANGLE,
        (x, y) => clamp01((lum(x, y) - 0.62) / 0.38) * focus(x, y) * 0.85,
      )
      request()
    }

    const pass = (start: number, now: number) => (reduced ? 1 : clamp01((now - start) / SWEEP_MS))

    const draw = (now: number) => {
      frame = 0
      if (!ink || !white) return
      ctx.clearRect(0, 0, w, h)

      state.px += (state.tx - state.px) * 0.18
      state.py += (state.ty - state.py) * 0.18
      state.hover += (state.hoverTarget - state.hover) * 0.12
      const R = Math.max(80, w * 0.2)

      const sweep = (
        s: Screen,
        colour: string,
        was: string,
        progress: number,
        dx: number,
        dy: number,
      ) => {
        const front = progress * (1 + BAND)
        const groups: Record<string, Path2D> = {}
        for (let i = 0; i < s.count; i++) {
          const v = s.y[i] / h
          let r = s.r[i]
          let c = colour
          if (v > front - BAND) {
            const t = clamp01((front - v) / BAND)
            if (t < 0.5) {
              c = was
              r *= 1 - t * 1.4
            } else {
              r *= 0.3 + (t - 0.5) * 1.4
            }
          }
          if (!c || r < 0.25) continue
          if (state.hover > 0.01) {
            const d = Math.hypot(s.x[i] - state.px, s.y[i] - state.py)
            if (d < R) r *= 1 + 1.1 * state.hover * (1 - d / R) ** 2
          }
          groups[c] ??= new Path2D()
          const path = groups[c]
          path.moveTo(s.x[i] + dx + r, s.y[i] + dy)
          path.arc(s.x[i] + dx, s.y[i] + dy, r, 0, Math.PI * 2)
        }
        for (const c in groups) {
          ctx.fillStyle = c
          ctx.fill(groups[c])
        }
      }

      const pw = pass(state.whiteStart, now)
      const pi = pass(state.inkStart, now)
      const settle = reduced ? 1 : clamp01((now - state.inkStart) / (SWEEP_MS + 500))
      const spring = 1 - Math.exp(-6 * settle) * Math.cos(settle * 9)
      const off = (1 - spring) * Math.min(14, w * 0.025)

      sweep(ink, state.inkNow, state.inkWas, pi, off, -off * 0.45)
      ctx.globalCompositeOperation = 'source-over'
      sweep(white, paper, '', pw, 0, 0)

      const moving =
        pw < 1 ||
        settle < 1 ||
        Math.abs(state.hover - state.hoverTarget) > 0.005 ||
        (state.hover > 0.01 && Math.hypot(state.tx - state.px, state.ty - state.py) > 0.5)
      if (moving && !disposed) request()
    }

    const request = () => {
      if (!frame) frame = requestAnimationFrame(draw)
    }

    const printInk = () => {
      const next = readInk()
      if (next === state.inkNow) return
      state.inkWas = state.inkNow
      state.inkNow = next
      state.inkStart = performance.now()
      request()
    }

    const onMove = (e: PointerEvent) => {
      if (reduced || e.pointerType !== 'mouse') return
      const rect = canvas.getBoundingClientRect()
      state.tx = e.clientX - rect.left
      state.ty = e.clientY - rect.top
      if (state.hoverTarget === 0) {
        state.px = state.tx
        state.py = state.ty
      }
      state.hoverTarget = 1
      request()
    }
    const onLeave = () => {
      state.hoverTarget = 0
      request()
    }

    img.decoding = 'async'
    img.onload = () => {
      if (disposed) return
      const now = performance.now()
      state.whiteStart = now
      state.inkStart = now + 280
      state.inkWas = ''
      layout()
      setStatus('ready')
    }
    img.onerror = () => {
      if (!disposed) setStatus('failed')
    }
    img.src = src

    const resize = new ResizeObserver(() => layout())
    resize.observe(canvas)
    const lens = new MutationObserver(printInk)
    lens.observe(root, { attributes: true, attributeFilter: ['data-lens'] })
    canvas.addEventListener('pointermove', onMove)
    canvas.addEventListener('pointerleave', onLeave)

    return () => {
      disposed = true
      cancelAnimationFrame(frame)
      resize.disconnect()
      lens.disconnect()
      canvas.removeEventListener('pointermove', onMove)
      canvas.removeEventListener('pointerleave', onLeave)
    }
  }, [src])

  return (
    <div className="relative h-full w-full">
      <noscript>
        {/* biome-ignore lint/performance/noImgElement: no-JS fallback for the canvas portrait */}
        <img
          src={src}
          alt={label}
          className="absolute inset-0 h-full w-full object-cover grayscale"
        />
      </noscript>
      {status === 'failed' ? (
        // biome-ignore lint/performance/noImgElement: plain fallback when the canvas source fails to load
        <img
          src={src}
          alt={label}
          className="absolute inset-0 h-full w-full object-cover grayscale"
        />
      ) : (
        <canvas
          ref={canvasRef}
          role={status === 'ready' ? 'img' : undefined}
          aria-label={status === 'ready' ? label : undefined}
          aria-hidden={status === 'ready' ? undefined : true}
          className="block h-full w-full"
        />
      )}
    </div>
  )
}
