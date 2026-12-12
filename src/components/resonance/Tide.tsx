'use client'

import { useEffect, useRef, useState } from 'react'
import { Pause, Play } from 'lucide-react'
import { useHydratedReducedMotion } from '../prism/motion/useHydratedReducedMotion'

export function Tide() {
  const video = useRef<HTMLVideoElement>(null)
  const reduce = useHydratedReducedMotion()
  const [choice, setChoice] = useState<boolean>()
  const play = choice ?? !reduce

  useEffect(() => {
    const node = video.current
    if (!node || !play) return
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) void node.play().catch(error => { if (error.name !== 'AbortError') setChoice(false) })
      else node.pause()
    })
    observer.observe(node)
    return () => {
      observer.disconnect()
      node.pause()
    }
  }, [play])

  return (
    <>
      <video ref={video} muted loop playsInline aria-hidden="true" preload="none"
        src="/resonance/tide.mp4" poster="/resonance/tide.webp" />
      <button onClick={() => setChoice(!play)} aria-label={play ? 'Pause wave' : 'Play wave'}>
        {play ? <Pause size={15} /> : <Play size={15} />}
      </button>
    </>
  )
}
