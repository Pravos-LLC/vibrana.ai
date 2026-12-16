'use client'
import { PublicDemoImg } from '@/src/components/PublicDemoImage'

import React, { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { useReducedMotionValue } from '@/src/components/prism/motion/useReducedMotionValue'
import { BrowserFrame, Button, Eyebrow } from '@/src/components/prism'
import { RevealGroup, RevealItem } from '@/src/components/prism/motion/Reveal'

export interface AiosShowcaseProps {
  eyebrow: string
  title: string
  subtitle: string
  /** The two product points, each shown with its real screenshot. */
  points: {
    title: string
    description: string
    screenshot: { src: string; srcDark?: string; alt: string; width: number; height: number }
  }[]
  /** The open-source point, rendered as a strip. */
  openSource: { title: string; description: string }
  cta: { text: string; href: string }
  note: string
}

/**
 * AiosShowcase — proof that Vibrana builds the tools it teaches: the real
 * AIOS workspace and team brain in browser frames, side by side at the same
 * size, drifting in opposite directions as the section scrolls. The
 * open-source point closes it as a full-width strip.
 */
export function AiosShowcase({ eyebrow, title, subtitle, points, openSource, cta, note }: AiosShowcaseProps) {
  const ref = useRef<HTMLDivElement>(null)
  const rm = useReducedMotionValue()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const up = useTransform([scrollYProgress, rm], ([v, r]: number[]) => (r ? 0 : (0.5 - v) * 48))
  const down = useTransform([scrollYProgress, rm], ([v, r]: number[]) => (r ? 0 : (v - 0.5) * 48))

  return (
    <div ref={ref}>
      <RevealGroup className="grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
        <div>
          <RevealItem>
            <Eyebrow gradient="prism" size="sm">
              {eyebrow}
            </Eyebrow>
          </RevealItem>
          <RevealItem>
            <div className="mt-5 flex items-center gap-3 font-display text-5xl tracking-tight">
              <PublicDemoImg src="/brand/aios-mark.svg" alt="" width={54} height={54} /> AIOS
            </div>
            <h2 className="mt-4 font-display text-3xl tracking-tight text-ink md:text-5xl md:leading-[1.1]">
              {title}
            </h2>
          </RevealItem>
          <RevealItem>
            <p className="mt-5 max-w-2xl text-base leading-7 text-ink-secondary md:text-lg md:leading-8">
              {subtitle}
            </p>
          </RevealItem>
        </div>
        <RevealItem>
          <figure className="mx-auto max-w-2xl">
            <PublicDemoImg
              src="/brand/aios/workspace-brain-loop.svg"
              width={880}
              height={460}
              loading="lazy"
              className="mx-auto w-full max-w-2xl rounded-xl bg-white"
              alt="AIOS workspaces keep private work separate, contribute to one shared team brain and share selected work with a client."
            />
            <figcaption className="mt-3 flex flex-wrap justify-between gap-2 text-sm text-ink-secondary sm:hidden">
              <span>Private workspace</span>
              <span>Team brain</span>
              <span>Client</span>
            </figcaption>
          </figure>
        </RevealItem>
      </RevealGroup>
      <RevealGroup className="mt-10 grid gap-10 md:grid-cols-2 md:gap-8">
        {points.map((point, i) => (
          <motion.div key={point.title} style={{ y: i === 0 ? up : down }}>
            <RevealItem>
              {/* Light and dark captures; CSS shows the one for the theme, and the hidden one never
                  loads (lazy images are not fetched while display: none). */}
              <BrowserFrame
                src={point.screenshot.src}
                alt={point.screenshot.alt}
                width={point.screenshot.width}
                height={point.screenshot.height}
                aspect="16 / 10"
                className={point.screenshot.srcDark ? 'dark:hidden' : undefined}
              />
              {point.screenshot.srcDark ? (
                <BrowserFrame
                  src={point.screenshot.srcDark}
                  alt={point.screenshot.alt}
                  width={point.screenshot.width}
                  height={point.screenshot.height}
                  aspect="16 / 10"
                  className="hidden dark:block"
                />
              ) : null}
              <div className="mt-6 flex items-start gap-4">
                <span className="text-gradient-prism font-display text-3xl leading-none">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div>
                  <h3 className="font-display text-2xl tracking-tight text-ink">{point.title}</h3>
                  <p className="mt-2 text-base leading-7 text-ink-secondary">{point.description}</p>
                </div>
              </div>
            </RevealItem>
          </motion.div>
        ))}
      </RevealGroup>

      <RevealGroup className="mt-14">
        <RevealItem className="flex flex-col gap-6 rounded-2xl border border-line-subtle bg-surface-raised p-6 md:flex-row md:items-center md:p-8">
          <div className="flex-1">
            <h3 className="font-display text-xl tracking-tight text-ink">{openSource.title}</h3>
            <p className="mt-1 text-base leading-7 text-ink-secondary">{openSource.description}</p>
            <p className="mt-2 text-xs uppercase tracking-wider text-ink-tertiary">{note}</p>
          </div>
          <Button
            href={cta.href}
            variant="secondary"
            target="_blank"
            rel="noopener noreferrer"
            showArrow
            className="md:flex-none"
          >
            {cta.text}
          </Button>
        </RevealItem>
      </RevealGroup>
    </div>
  )
}
