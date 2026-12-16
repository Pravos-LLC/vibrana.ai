import Image from '@/src/components/PublicDemoImage'
import { landingMedia } from '@/src/landing-media'
import type { SprintTrackCard } from '@/src/ai-build-sprint-content'
import { LoopPlate } from './LoopPlate'

// Use the same sRGB curves for each lead's portrait, footage and poster.
const GRADES: Record<SprintTrackCard['id'], string> = {
  product: 'url(#portrait-john)',
  workflow: 'url(#portrait-abe)',
  governance: 'url(#portrait-stephan)',
  people: 'url(#portrait-fatma)',
}

/** The track card's picture: a loop or a still of the person who leads it. Real people, large. */
export function TrackMedia({ track }: { track: SprintTrackCard }) {
  const grade = GRADES[track.id]
  if ('video' in track.media) {
    // Keep the back of John's head in frame when the workshop clip is cropped to 4:3.
    const framing = track.id === 'product' ? 'rounded-2xl [&_video]:object-[10%_50%]' : 'rounded-2xl'
    return <LoopPlate stem={track.media.video} aspect="4 / 3" className={framing} grade={grade} />
  }
  const asset = landingMedia(track.media.landing)
  return (
    <div className="relative overflow-hidden rounded-2xl border border-line bg-surface-overlay" style={{ aspectRatio: '4 / 3' }}>
      <Image src={asset.path} alt={asset.alt} fill sizes="(max-width: 768px) 90vw, (max-width: 1280px) 45vw, 22vw" className="object-cover" style={{ filter: grade }} />
    </div>
  )
}
