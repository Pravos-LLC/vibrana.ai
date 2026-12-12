'use client'

import { useEffect, useRef } from 'react'

export function Field({ paused }: { paused: boolean }) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const elapsed = useRef(0)
  const tilt = useRef(0)
  useEffect(() => {
    const node = canvas.current
    if (!node || paused || typeof OffscreenCanvas === 'undefined' || typeof Worker === 'undefined') return
    const renderer = node.getContext('bitmaprenderer')
    if (!renderer) return

    const worker = new Worker(new URL('./field.worker.ts', import.meta.url))
    let frame = 0, last = 0, target = tilt.current
    let pending = false
    worker.onmessage = ({ data }: MessageEvent<ImageBitmap>) => {
      renderer.transferFromImageBitmap(data)
      node.dataset.rendered = 'true'
      pending = false
    }
    const pointer = (event: PointerEvent) => {
      target = event.clientX / window.innerWidth - 0.5
    }
    function tick(now: number) {
      if (!pending && now - last >= 1000 / 30) {
        pending = true
        elapsed.current += Math.min(now - last, 60) / 1000
        tilt.current += (target - tilt.current) * 0.07
        worker.postMessage({ time: elapsed.current, tilt: tilt.current })
        last = now
      }
      frame = requestAnimationFrame(tick)
    }
    const observer = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame)
      if (entry.isIntersecting) frame = requestAnimationFrame(tick)
    })
    observer.observe(node)
    window.addEventListener('pointermove', pointer)
    return () => {
      window.removeEventListener('pointermove', pointer)
      observer.disconnect()
      cancelAnimationFrame(frame)
      worker.terminate()
    }
  }, [paused])
  return <canvas className="res-field" ref={canvas} width={940} height={940} aria-hidden="true" />
}
