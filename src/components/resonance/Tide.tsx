'use client'

import { useEffect, useRef, useState } from 'react'
import { Pause, Play } from 'lucide-react'
import { useHydratedReducedMotion } from '../prism/motion/useHydratedReducedMotion'

export function Tide({ autoStart = true }: { autoStart?: boolean }) {
  const video = useRef<HTMLVideoElement>(null)
  const reduce = useHydratedReducedMotion()
  const [choice, setChoice] = useState<boolean>()
  const play = choice ?? (autoStart && !reduce)

  function start(node: HTMLVideoElement) {
    void node.play().catch(error => {
      if (error.name !== 'AbortError') setChoice(false)
    })
  }

  function toggle() {
    const node = video.current
    if (!node) return
    // Some browsers require play() in the original click handler.
    if (play) node.pause()
    else start(node)
    setChoice(!play)
  }

  useEffect(() => {
    const node = video.current
    if (!node || !play) return
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) node.pause()
      else if (node.paused) start(node)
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
        poster="/resonance/tide.webp">
        <source src="/resonance/tide.webm" type="video/webm" />
        <source src="/resonance/tide.mp4" type="video/mp4" />
      </video>
      <button onClick={toggle} aria-label={play ? 'Pause wave' : 'Play wave'}>
        {play ? <Pause size={15} /> : <Play size={15} />}
      </button>
    </>
  )
}
