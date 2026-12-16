'use client'

import { useEffect, useRef } from 'react'

import { draw } from './drawHarmonics'

export function Harmonics() {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    let context: CanvasRenderingContext2D | null
    try {
      context = canvas.getContext('2d')
    } catch {
      return
    }
    if (!context) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)')
    const control = canvas.parentElement as HTMLButtonElement
    let hovered = false
    let paused = false
    let visible = false
    // The worker can be a frame ahead of the screen. Hold the last visible phase.
    let painted = 1500
    let phase = painted
    let last = 0
    let frame = 0
    let worker: Worker | undefined
    let busy = false
    let pending = false
    let width = canvas.width
    let height = canvas.height
    // A backing-store assignment clears the canvas. Resize only as we paint a
    // replacement, so a held frame stays on screen while the worker catches up.
    const prepareFrame = () => {
      if (canvas.width !== width) canvas.width = width
      if (canvas.height !== height) canvas.height = height
      context.setTransform(width / 715, 0, 0, height / 416, 0, 0)
    }
    const didPaint = () => {
      painted = phase
      if (control.disabled) {
        control.disabled = false
        control.removeAttribute('aria-hidden')
      }
    }
    const paintLocal = () => {
      prepareFrame()
      draw(context, phase, document.documentElement.dataset.theme !== 'dark')
      didPaint()
    }
    const stopWorker = () => {
      if (!worker) return
      worker.onmessage = worker.onerror = null
      worker.removeEventListener('messageerror', recover)
      worker.terminate()
      worker = undefined
      pending = busy = false
    }
    const recover = () => {
      stopWorker()
      if (visible && !document.hidden) paintLocal()
    }
    const paint = () => {
      const paper = document.documentElement.dataset.theme !== 'dark'
      if (!worker) {
        paintLocal()
        return
      }
      // Allow at most one frame in flight. Coalesce a resize, theme change or pause.
      if (busy) {
        pending = true
        return
      }
      busy = true
      try {
        worker.postMessage({ width, height, phase, paper })
      } catch {
        recover()
      }
    }
    if (typeof OffscreenCanvas !== 'undefined' && typeof Worker !== 'undefined') {
      try {
        worker = new Worker(new URL('./harmonics.worker.ts', import.meta.url))
        worker.onmessage = ({ data }: MessageEvent<ImageBitmap>) => {
          busy = false
          if (!pending && visible && !document.hidden) {
            try {
              prepareFrame()
              context.clearRect(0, 0, 715, 416)
              context.drawImage(data, 0, 0, 715, 416)
              didPaint()
            } catch {
              recover()
            }
          }
          data.close()
          if (pending) {
            pending = false
            if (visible && !document.hidden) paint()
          }
        }
        worker.onerror = recover
        worker.addEventListener('messageerror', recover)
      } catch {
        // Some embedded browsers disallow workers. Keep the same drawing and controls.
        stopWorker()
      }
    }
    const advance = (now: number) => {
      if (!busy && (!last || now - last >= (worker ? 32 : 64))) {
        if (last) phase += Math.min(100, now - last) * 0.45
        last = now
        paint()
      }
      frame = requestAnimationFrame(advance)
    }
    const update = () => {
      cancelAnimationFrame(frame)
      last = 0
      control.setAttribute('aria-disabled', String(reduce.matches))
      if (!visible || document.hidden) return
      phase = painted
      paint()
      if (!reduce.matches && !hovered && !paused) frame = requestAnimationFrame(advance)
    }
    const size = new ResizeObserver(() => {
      const scale = Math.min(1.6, Math.max(1, (canvas.clientWidth * Math.max(1.3, devicePixelRatio)) / 715))
      const w = Math.round(715 * scale)
      const h = Math.round(416 * scale)
      if (w === width && h === height) return
      width = w
      height = h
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
    control.addEventListener(
      'click',
      () => {
        if (reduce.matches) return
        paused = !paused
        control.setAttribute('aria-pressed', String(paused))
        update()
      },
      options,
    )
    document.addEventListener('visibilitychange', update, options)
    reduce.addEventListener('change', update, options)
    update()
    return () => {
      control.disabled = true
      control.setAttribute('aria-hidden', 'true')
      stopWorker()
      events.abort()
      cancelAnimationFrame(frame)
      size.disconnect()
      visibility.disconnect()
      theme.disconnect()
    }
  }, [])
  return (
    <button
      type="button"
      disabled
      aria-hidden="true"
      aria-label="Pause harmonic animation"
      aria-pressed="false"
      className="harmonic-art relative block w-full cursor-pointer aria-disabled:cursor-default"
    >
      <canvas
        ref={ref}
        aria-hidden="true"
        width={715}
        height={416}
        className="block h-auto aspect-[715/416] w-full"
      />
    </button>
  )
}
