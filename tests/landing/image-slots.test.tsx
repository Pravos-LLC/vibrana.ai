import { describe, expect, it, vi } from 'vitest'
import { imageSlotProbe, renderPage } from '../helpers/image-slot-probe'
import {
  assertImageSlots,
  checkImageSlots,
  collectMediaSources,
  findImageSlotViolations,
  normalizeMediaSrc,
} from '@/src/components/landing/image-slot-guard'

// Render every source as a plain <img>, including public-demo stand-ins (see the probe).
vi.mock('next/image', () => imageSlotProbe.nextImage)
vi.mock('@/src/components/PublicDemoImage', () => imageSlotProbe.publicDemoImage)

describe('image slot guard', () => {
  it('reads img, source and video slots and unwraps next/image URLs', () => {
    const html =
      '<img src="/_next/image?url=%2Fa.webp&amp;w=640&amp;q=75" srcset="/_next/image?url=%2Fa.webp&amp;w=640&amp;q=75 1x, /_next/image?url=%2Fa.webp&amp;w=1080&amp;q=75 2x">' +
      '<video poster="/p.webp"><source src="/v.webm" type="video/webm"><source src="/v.mp4"></video>'
    expect(normalizeMediaSrc('/_next/image?url=%2Fx%2Fy.png&w=8')).toBe('/x/y.png')
    expect(collectMediaSources(html).map((s) => `${s.tag}.${s.attr} ${s.src}`)).toEqual([
      'img.src /a.webp',
      'img.srcset /a.webp',
      'img.srcset /a.webp',
      'video.poster /p.webp',
      'source.src /v.webm',
      'source.src /v.mp4',
    ])
    // One element listing a URL at several widths is one slot, not a duplicate.
    expect(findImageSlotViolations(html)).toEqual([])
  })

  it('flags an asset in two slots, the public placeholder and public-demo stand-ins', () => {
    const html = '<img src="/a.webp"><div><img src="/a.webp"></div><img src="/assets/imagery/homepage/prism-grid-solar.webp"><img src="public-demo:logo">'
    expect(findImageSlotViolations(html)).toEqual([
      { rule: 'duplicate', src: '/a.webp', count: 2 },
      { rule: 'placeholder', src: '/assets/imagery/homepage/prism-grid-solar.webp', count: 1 },
      { rule: 'public-demo', src: 'public-demo:logo', count: 1 },
    ])
    expect(() => assertImageSlots(html)).toThrow(/duplicate \/a\.webp x2/)
  })

  it('fails when an allowlisted page adds one more slot of the same asset', () => {
    const two = '<img src="/a.webp"><img src="/a.webp">'
    const three = two + '<img src="/a.webp">'
    expect(() => assertImageSlots(two, ['duplicate /a.webp x2'])).not.toThrow()
    expect(() => assertImageSlots(three, ['duplicate /a.webp x2'])).toThrow(/duplicate \/a\.webp x3/)
  })

  it('exempts site chrome from the duplicate rule and reports stale allowlist entries', () => {
    const html = '<img src="/assets/vibrana-v-prism-96.webp"><img src="/assets/vibrana-v-prism-96.webp">'
    expect(findImageSlotViolations(html)).toEqual([])
    expect(checkImageSlots(html, ['duplicate /gone.webp x2']).stale).toEqual(['duplicate /gone.webp x2'])
  })
})

const PAGES: { route: string; load: () => Promise<{ default: () => React.ReactElement }>; known: string[] }[] = [
  {
    route: '/',
    load: () => import('@/app/page'),
    known: [],
  },
  { route: '/ai-build-sprint', load: () => import('@/app/ai-build-sprint/page'), known: [] },
  { route: '/ai-transformation', load: () => import('@/app/ai-transformation/page'), known: [] },
  { route: '/ai-readiness', load: () => import('@/app/ai-readiness/page'), known: [] },
  { route: '/eu-ai-act-readiness', load: () => import('@/app/eu-ai-act-readiness/page'), known: [] },
  { route: '/ai-transformation/simulator', load: () => import('@/app/ai-transformation/simulator/page'), known: [] },
]

describe('offer pages: one asset per slot, no placeholders', () => {
  for (const { route, load, known } of PAGES) {
    it(route, async () => {
      const Page = (await load()).default
      const html = renderPage(<Page />)
      expect(collectMediaSources(html).length, 'the page rendered no media; is the probe mocked?').toBeGreaterThan(0)
      assertImageSlots(html, known)
      // The first import of a page compiles its whole module graph; the home page is the largest.
    }, 60_000)
  }
})
