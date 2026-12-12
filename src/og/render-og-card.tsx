import { readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { ImageResponse } from 'next/og'
import { OG_BRAND, type OgCardCopy } from '@/src/og-content'
import sharp from 'sharp'
import { PublicDemoImg } from '@/src/components/PublicDemoImage'

export const OG_SIZE = { width: 1200, height: 630 } as const

// A fixed frame of the homepage field keeps server rendering deterministic.
export async function renderOgCard(copy: OgCardCopy) {
  const load = (path: string) => readFile(join(process.cwd(), path))
  const [image, sans, italic, mark, display] = await Promise.all([
    load('public/resonance/share.jpg'),
    load('src/og/fonts/HankenGrotesk-Medium.ttf'),
    load('app/fonts/InstrumentSerif-Italic.ttf'),
    sharp(join(process.cwd(), 'public/assets/vibrana-v-prism-96.webp')).png().toBuffer(),
    load('src/og/fonts/BricolageGrotesque-SemiBold.ttf'),
  ])
  const { lead, accent, trail } = copy.headline
  const fontSize = copy.eyebrow ? 62 : 93
  return new ImageResponse(
    <div style={{
      display: 'flex', flexDirection: 'column', color: 'white', fontFamily: 'Hanken',
      width: '100%', height: '100%', padding: '52px 68px', justifyContent: 'space-between',
    }}>
      <PublicDemoImg src={`data:image/jpeg;base64,${image.toString('base64')}`} alt=""
        width={1200} height={630} style={{ position: 'absolute', top: 0, left: 0 }} />
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 26, fontFamily: 'Bricolage', letterSpacing: '0.12em' }}>
        <PublicDemoImg src={`data:image/png;base64,${mark.toString("base64")}`} alt="" width={48} height={48} />{OG_BRAND.wordmark}
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', width: 645 }}>
        {copy.eyebrow && <div style={{ fontSize: 22, marginBottom: 20 }}>{copy.eyebrow}</div>}
        <div style={{ display: 'flex', flexWrap: 'wrap', fontSize, lineHeight: 1.04, letterSpacing: '-0.05em' }}>
          {lead.trim().split(' ').map((word, i) => <span key={i} style={{ marginRight: fontSize * 0.2 }}>{word}</span>)}
          <span style={{ fontFamily: 'Instrument', fontStyle: 'italic', marginRight: fontSize * 0.2, letterSpacing: '-0.025em' }}>{accent}</span>
          {trail.trim().split(' ').map((word, i) => <span key={i} style={{ marginRight: fontSize * 0.2 }}>{word}</span>)}
        </div>
      </div>
      <div style={{ fontSize: 23 }}>{OG_BRAND.url}</div>
    </div>,
    {
      ...OG_SIZE,
      fonts: [
        { name: 'Bricolage', data: display, weight: 600, style: 'normal' },
        { name: 'Hanken', data: sans, weight: 500, style: 'normal' },
        { name: 'Instrument', data: italic, weight: 400, style: 'italic' },
      ],
    },
  )
}
