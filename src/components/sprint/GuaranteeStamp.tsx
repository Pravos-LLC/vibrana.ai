'use client'

import { useId } from 'react'
import { motion } from 'framer-motion'
import { useHydratedReducedMotion } from '@/src/components/prism/motion/useHydratedReducedMotion'
import { SPRINT_GUARANTEE } from '@/src/ai-build-sprint-content'

/**
 * The guarantee as a stamp: a double ring with the words set around it, and a large "100%" filled
 * with a copper and rose gradient. It lands once when it scrolls into view (scale down, a small
 * overshoot, settle), like an inked stamp pressed onto the page.
 */
export function GuaranteeStamp({ className }: { className?: string }) {
  const id = useId().replace(/:/g, '')
  const reduce = useHydratedReducedMotion()
  const ring = `stamp-ring-${id}`
  const grad = `stamp-grad-${id}`
  const text = `${SPRINT_GUARANTEE.stampCaption} guarantee · First sprint · `.toUpperCase()
  return (
    <motion.div
      aria-hidden="true"
      className={className}
      initial={{ opacity: 0, scale: 1.7, rotate: -26 }}
      whileInView={{ opacity: 1, scale: 1, rotate: -11 }}
      viewport={{ once: true, margin: '0px 0px -15% 0px' }}
      transition={reduce ? { duration: 0 } : { type: 'spring', stiffness: 210, damping: 15, mass: 0.9, delay: 0.1 }}
    >
      <svg viewBox="0 0 240 240" className="h-full w-full overflow-visible">
        <defs>
          <linearGradient id={grad} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="var(--visual-gold)" />
            <stop offset="55%" stopColor="var(--copper)" />
            <stop offset="100%" stopColor="var(--visual-rose)" />
          </linearGradient>
          <path id={ring} d="M120,120 m-85,0 a85,85 0 1,1 170,0 a85,85 0 1,1 -170,0" />
          <filter id={`${grad}-rough`} x="-5%" y="-5%" width="110%" height="110%">
            <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="4" result="n" />
            <feDisplacementMap in="SourceGraphic" in2="n" scale="1.6" />
          </filter>
        </defs>
        <g filter={`url(#${grad}-rough)`}>
          <circle cx="120" cy="120" r="112" fill="none" stroke={`url(#${grad})`} strokeWidth="5" />
          <circle cx="120" cy="120" r="103" fill="none" stroke={`url(#${grad})`} strokeWidth="1.5" />
          <circle cx="120" cy="120" r="71" fill="none" strokeOpacity={0.68} stroke={`url(#${grad})`} strokeWidth="1.5" strokeDasharray="2 5" />
          <text fill={`url(#${grad})`} fontSize="15" fontWeight="700" letterSpacing="3.2" style={{ fontFamily: 'var(--font-label, ui-monospace), monospace' }}>
            <textPath href={`#${ring}`} startOffset="0" textLength="528" lengthAdjust="spacing">
              {text}
            </textPath>
          </text>
          <text x="120" y="135" textAnchor="middle" fill={`url(#${grad})`} fontSize="52" fontWeight="800" letterSpacing="-2" style={{ fontFamily: 'var(--font-display, system-ui), sans-serif' }}>
            {SPRINT_GUARANTEE.stamp}
          </text>
          <text x="120" y="160" textAnchor="middle" fill={`url(#${grad})`} fontSize="11.5" fontWeight="700" letterSpacing="2.2" style={{ fontFamily: 'var(--font-label, ui-monospace), monospace' }}>
            {SPRINT_GUARANTEE.stampCaption.toUpperCase()}
          </text>
        </g>
      </svg>
    </motion.div>
  )
}
