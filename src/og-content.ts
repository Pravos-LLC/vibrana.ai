import { STUDIO } from '@/src/resonance-content'
import { SPRINT_HERO } from '@/src/ai-build-sprint-content'

export interface OgCardCopy {
  /** Small label above the headline. Omit for the site-wide card. */
  eyebrow?: string
  headline: {
    lead: string
    /** The phrase set in Instrument Serif. */
    accent: string
    trail: string
  }
  /** Image alt text (og:image:alt / twitter:image:alt). */
  alt: string
}

/** Join the last `n` words with non-breaking spaces so they wrap as one unit
 *  (keeps "in 10 days." together instead of orphaning "days."). */
function keepTogether(text: string, n: number) {
  const words = text.split(' ')
  return [...words.slice(0, -n), words.slice(-n).join('\u00a0')].join(' ')
}

export const OG_BRAND = {
  wordmark: 'VIBRANA',
  url: 'vibrana.ai',
} as const

export const OG_SITE: OgCardCopy = {
  headline: { lead: STUDIO.headline, accent: STUDIO.accent, trail: '' },
  alt: `Vibrana. ${STUDIO.headline} ${STUDIO.accent}`,
}

export const OG_SPRINT: OgCardCopy = {
  eyebrow: SPRINT_HERO.eyebrow,
  headline: {
    lead: SPRINT_HERO.headline.lead,
    accent: SPRINT_HERO.headline.accent,
    trail: `${SPRINT_HERO.headline.trail} ${keepTogether(SPRINT_HERO.headline.second, 3)}`,
  },
  alt: 'Vibrana AI Build Sprint: We build working AI with your team in 10 days.',
}
