import { PublicDemoImg } from '@/src/components/PublicDemoImage'

export function Wordmark() {
  return (
    <span className="identity-wordmark" role="img" aria-label="Vibrana">
      <PublicDemoImg src="/brand/vibrana-paper.svg" alt="" width={590} height={120} className="dark:hidden" />
      <PublicDemoImg
        src="/brand/vibrana-midnight.svg"
        alt=""
        width={590}
        height={120}
        className="hidden dark:block"
      />
    </span>
  )
}
