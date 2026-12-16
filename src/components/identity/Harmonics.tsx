'use client'

import { useEffect, useRef } from 'react'

// Three families of engraved curves share a slow phase. Only the field moves.
const voices = [
  [180, 234, 137, 87, 0.65, '#7240fa', '#e3baff', '#4e38cf', '#b384fa'],
  [360, 190, 167, 106, -0.36, '#f07927', '#ffe899', '#d26618', '#ffb54c'],
  [540, 229, 136, 92, 0.45, '#f61d51', '#ffa275', '#cc164a', '#fa7264'],
] as const

function draw(g: CanvasRenderingContext2D, t: number, paper: boolean) {
  const { sin, cos } = Math
  g.clearRect(0, 0, 715, 416)
  g.globalCompositeOperation = paper ? 'multiply' : 'lighter'
  voices.forEach(([x, y, h, w, rot, ink, light, paperInk, paperLight], j) => {
    const a = paper ? paperInk : ink
    const b = paper ? paperLight : light
    const pulse = sin(t * 0.00092 - j * 2)
    const bend = sin(t * 0.00073 + j * 1.5)
    g.save()
    g.translate(x, y)
    g.rotate(rot + 0.095 * pulse)
    const glow = g.createRadialGradient(0, 0, 0, 0, 0, h + 60)
    glow.addColorStop(0, a)
    glow.addColorStop(1, 'transparent')
    g.globalAlpha = 0.139
    g.fillStyle = glow
    g.fillRect(-240, -240, 480, 480)
    const grad = g.createLinearGradient(-w, -h, w, h)
    grad.addColorStop(0, b)
    grad.addColorStop(0.38, a)
    grad.addColorStop(0.71, b)
    grad.addColorStop(1, a)
    g.strokeStyle = grad
    g.lineWidth = 0.85
    for (let k = 0; k <= 104; k++) {
      const z = k / 52 - 1
      const r = h * (1 - 0.27 * z * z + 0.04 * pulse)
      g.save()
      g.translate(z * w * 0.56, z * 15)
      g.rotate(0.97 * z + 0.22 * bend + 0.14 * sin(4 * z + t * 0.00076))
      const u = w * (0.635 - 0.215 * z * z + 0.07 * bend)
      const d = u * 0.28 * sin(z * 3 + t * 0.0006 + j)
      const shift = r * 0.14 * cos(z * 4 + t * 0.00063)
      g.beginPath()
      g.moveTo(0, -r)
      g.bezierCurveTo(u * 0.57, -r, u + d, shift - r * 0.62, u + d, shift)
      g.bezierCurveTo(u + d, shift + r * 0.62, u * 0.62, r, 0, r)
      g.bezierCurveTo(-u * 0.62, r, -u + d, -shift + r * 0.62, -u + d, -shift)
      g.bezierCurveTo(-u + d, -shift - r * 0.62, -u * 0.57, -r, 0, -r)
      g.globalAlpha = paper ? 0.32 + 0.16 * z * z : 0.46 + 0.24 * z * z
      g.stroke()
      g.restore()
    }
    g.restore()
  })
}

export function Harmonics() {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const canvas = ref.current
    const context = canvas?.getContext('2d')
    if (!canvas || !context) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)')
    const control = canvas.parentElement as HTMLButtonElement
    let hovered = false
    let paused = false
    let visible = false
    let phase = 1500
    let last = 0
    let frame = 0
    const paint = () => draw(context, phase, document.documentElement.dataset.theme !== 'dark')
    const advance = (now: number) => {
      if (last) phase += Math.min(50, now - last) * 0.45
      last = now
      paint()
      frame = requestAnimationFrame(advance)
    }
    const update = () => {
      cancelAnimationFrame(frame)
      last = 0
      control.disabled = reduce.matches
      if (!visible || document.hidden) return
      if (reduce.matches) phase = 1500
      paint()
      if (!reduce.matches && !hovered && !paused) frame = requestAnimationFrame(advance)
    }
    const size = new ResizeObserver(() => {
      const scale = Math.min(1.6, Math.max(1, (canvas.clientWidth * Math.max(1.3, devicePixelRatio)) / 715))
      canvas.width = Math.round(715 * scale)
      canvas.height = Math.round(416 * scale)
      context.setTransform(canvas.width / 715, 0, 0, canvas.height / 416, 0, 0)
      update()
    })
    const visibility = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      update()
    })
    const theme = new MutationObserver(update)
    theme.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })
    visibility.observe(canvas)
    size.observe(canvas)
    const events = new AbortController()
    const options = { signal: events.signal }
    const hover = (event: PointerEvent) => {
      if (event.pointerType === 'touch') return
      hovered = event.type === 'pointerenter'
      update()
    }
    control.addEventListener('pointerenter', hover, options)
    control.addEventListener('pointerleave', hover, options)
    control.addEventListener('click', () => {
      paused = !paused
      control.setAttribute('aria-pressed', String(paused))
      update()
    }, options)
    document.addEventListener('visibilitychange', update, options)
    reduce.addEventListener('change', update, options)
    return () => {
      events.abort()
      cancelAnimationFrame(frame)
      size.disconnect()
      visibility.disconnect()
      theme.disconnect()
    }
  }, [])
  return (
    <button type="button" aria-label="Pause harmonic animation" aria-pressed="false" className="block w-full cursor-pointer disabled:cursor-default">
      <canvas ref={ref} aria-hidden="true" width={715} height={416} className="block aspect-[715/416] w-full" />
    </button>
  )
}
