'use client'

import { useRef, useState } from 'react'
import Link from 'next/link'
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, Pause, Play, X } from 'lucide-react'
import { useHydratedReducedMotion } from '../prism/motion/useHydratedReducedMotion'
import { PublicDemoImg } from '../PublicDemoImage'
import { STUDIO as S } from '@/src/resonance-content'
import { SPRINT_HERO_REEL } from '@/src/ai-build-sprint-content'
import { landingVideo } from '@/src/landing-media'
import { Field } from './Field'

const film = landingVideo(SPRINT_HERO_REEL.fullStem)

export function Hero() {
  const [scene, setScene] = useState(0)
  const [freeze, setFreeze] = useState<boolean>()
  const reduced = useHydratedReducedMotion()
  const paused = freeze ?? reduced
  const dialog = useRef<HTMLDialogElement>(null)
  const video = useRef<HTMLVideoElement>(null)
  const [watching, setWatching] = useState(false)

  return (
    <section className="res-hero" aria-label={S.label}>
      <div className="res-visual" aria-hidden="true">
        {S.scenes.map((name, index) => (
          <PublicDemoImg key={name} className={scene === index ? 'shown' : ''} alt=""
            fetchPriority={index === 0 ? 'high' : 'low'} src={`/resonance/${name.toLowerCase()}.webp`} />
        ))}
        <div className={scene === 0 ? 'res-sky' : 'res-sky hidden'}>
          <Field paused={paused || watching || scene !== 0} />
        </div>
      </div>
      <div className="res-intro">
        <div className="res-label"><span className="res-frequency" aria-hidden="true">{[5,11,19,12,7,14,9,4].map(h => <i key={h} style={{ height: h }} />)}</span>{S.label}</div>
        <h1>{S.headline} <em>{S.accent}</em></h1>
        <p>{S.intro}</p>
        <div className="res-actions">
          <Link className="res-pill" href="/ai-build-sprint">{S.sprint} <ArrowUpRight size={19} /></Link>
          <button className="res-watch" onClick={() => {
            dialog.current?.showModal()
            setWatching(true)
            void video.current?.play().catch(() => { /* Native controls remain available. */ })
          }}><span><Play size={15} fill="currentColor" /></span>{S.film}</button>
        </div>
      </div>
      <div className="res-bottom">
        <a href="#services"><ArrowDown size={18} /> {S.scroll}</a>
        <div className="res-controls">
          {scene === 0 && <button className="res-freeze" aria-label={paused ? 'Animate field' : 'Pause animation'} onClick={() => setFreeze(!paused)}>
            {paused ? <Play size={14} /> : <Pause size={14} />}
          </button>}
          <span aria-live="polite">0{scene + 1}<span className="sr-only">{S.scenes[scene]}</span></span>
          <span className="res-index"><i style={{ transform: `translateX(${scene * 100}%)` }} /></span>
          <span>0{S.scenes.length}</span>
          <button aria-label="Previous landscape" onClick={() => setScene((scene + S.scenes.length - 1) % S.scenes.length)}><ArrowLeft size={18} /></button>
          <button aria-label="Next landscape" onClick={() => setScene((scene + 1) % S.scenes.length)}><ArrowRight size={18} /></button>
        </div>
      </div>
      <dialog className="res-film" ref={dialog} aria-label={SPRINT_HERO_REEL.label}
        onClick={e => { if (e.target === e.currentTarget) dialog.current?.close() }}
        onClose={() => { video.current?.pause(); setWatching(false) }}>
        <button aria-label="Close film" onClick={() => dialog.current?.close()}><X /></button>
        <video ref={video} controls playsInline preload="none" aria-label={SPRINT_HERO_REEL.title}>
          <source src={film.webm.path} type="video/webm" />
          <source src={film.mp4.path} type="video/mp4" />
        </video>
      </dialog>
    </section>
  )
}
