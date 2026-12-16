import Image from '@/src/components/PublicDemoImage'
import { CURRICULUM_HERO_GEOMETRY } from '@/src/curriculum-content'
import type { ReactNode } from 'react'

/** Product captures stay unfiltered over the engraved background. */
export function LessonCollage() {
  return (
    <div
      aria-hidden
      className="relative mx-auto hidden w-full max-w-xl overflow-hidden rounded-2xl border border-line-subtle lg:block"
      style={{ aspectRatio: `${CURRICULUM_HERO_GEOMETRY.width} / ${CURRICULUM_HERO_GEOMETRY.height}` }}
    >
      <Image src="/assets/imagery/engraving/ledger.webp" alt="" fill sizes="552px" className="object-cover object-[50%_74%]" />
      <Image
        src="/assets/curriculum/screenshots/daily-lesson-desktop.webp"
        alt="" width={1600} height={1000} sizes="412px"
        className="absolute left-[7%] top-[19%] w-[74%] -rotate-3 rounded-xl border-[5px] border-stone-900 shadow-xl"
      />
      <Image
        src="/assets/curriculum/screenshots/daily-lesson-mobile.webp"
        alt="" width={600} height={1300} sizes="108px"
        className="absolute right-[8%] bottom-[9%] w-[19%] rotate-6 rounded-[1.1rem] border-4 border-stone-900 shadow-xl"
      />
    </div>
  )
}

// Offline demo fixtures, not customer data. One weighted Product Ownership
// profile and a synthetic cohort's 14 daily active counts, unique weekly users,
// checkpoint totals and pulse mean. No production records or identifiers.
const capabilities = [
  ['Product Context Engineering', 60],
  ['Workflow Automation', 72],
  ['Agentic Patterns', 49],
  ['Tool Integration', 61],
  ['AI Output Evaluation', 70],
  ['Learning & Adaptation', 56],
  ['AI Psychological Disposition', 49],
  ['Shadow AI & Compliance', 71],
] as const

const daily = [105, 128, 149, 169, 172, 160, 169, 178, 189, 195, 200, 208, 200, 289]
const metrics = [
  ['Active · 7 days', '370'],
  ['Checkpoints', `${Math.round((5885 / 6545) * 100)}%`],
  ['Pulse · out of 5', '3.9'],
] as const

function DemoWindow({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div data-theme="light" className="mock-screen flex h-full flex-col overflow-hidden rounded-xl border border-line-subtle bg-surface-base text-ink shadow-lg">
      <div className="flex items-center justify-between gap-2 border-b border-line-subtle bg-surface-raised px-4 py-3 sm:px-5">
        <span className="text-base font-semibold">{title}</span>
        <span className="text-xs font-medium tracking-wider text-copper uppercase">Demo data</span>
      </div>
      <div className="flex flex-1 flex-col gap-4 p-4 tabular-nums sm:p-5">{children}</div>
    </div>
  )
}

export function ReadinessProfilePreview() {
  return (
    <DemoWindow title="AI-readiness profile">
      <div className="flex items-center gap-4">
        <div className="relative grid size-20 shrink-0 place-items-center">
          <svg aria-hidden viewBox="0 0 80 80" className="absolute inset-0 size-full -rotate-90 fill-none stroke-[5]">
            <circle cx="40" cy="40" r="36" className="stroke-current opacity-10" />
            <circle cx="40" cy="40" r="36" pathLength={100} strokeDasharray="61 100" strokeLinecap="round" className="stroke-current text-copper" />
          </svg>
          <div className="text-2xl font-semibold">61<span className="text-xs font-normal text-ink-secondary">/100</span></div>
        </div>
        <div>
          <div className="text-lg font-medium">Product Ownership</div>
          <div className="text-sm text-ink-secondary">Supported track</div>
        </div>
      </div>
      <dl className="grid flex-1 content-between gap-2 text-sm">
        {capabilities.map(([name, score]) => (
          <div key={name} className="grid grid-cols-[minmax(0,1.7fr)_1fr] items-center gap-2">
            <dt>{name}</dt>
            <dd className="flex items-center gap-2">
              <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-[var(--visual-plum)]/10">
                <span className="block h-full rounded-full bg-[var(--visual-plum)]" style={{ width: `${score}%` }} />
              </span>
              {score}
            </dd>
          </div>
        ))}
      </dl>
    </DemoWindow>
  )
}

export function LearningDashboardPreview() {
  return (
    <DemoWindow title="Learning dashboard">
      <dl className="grid grid-cols-3 gap-1.5 max-[370px]:grid-cols-1">
        {metrics.map(([label, value]) => (
          <div key={label} className="flex flex-col justify-between rounded-lg border border-line-subtle bg-surface-raised px-2 py-3 max-[370px]:flex-row max-[370px]:items-center max-[370px]:py-1 md:px-3">
            <dt className="text-xs text-ink-secondary">{label}</dt>
            <dd className="mt-1 text-2xl font-semibold max-[370px]:mt-0 max-[370px]:text-lg">{value}</dd>
          </div>
        ))}
      </dl>
      <div className="flex flex-1 flex-col gap-3 rounded-lg border border-line-subtle p-3">
        <span className="text-sm font-medium">Daily active learners · 14 days</span>
        <div className="flex min-h-32 flex-1 items-end gap-1.5 border-b border-line" role="img" aria-label="Daily active learners over 14 days, from 105 to 289">
          {daily.map((count, i) => (
            <div key={i} className="flex h-full flex-1 flex-col justify-end">
              <div
                className={i === daily.length - 1 ? 'rounded-t-sm bg-copper' : 'rounded-t-sm bg-[var(--visual-rose)]/75'}
                style={{ height: `${(count / 300) * 100}%` }}
              />
            </div>
          ))}
        </div>
        <div className="flex justify-between text-xs text-ink-secondary"><span>Day 1 · {daily[0]}</span><span>Today · {daily.at(-1)}</span></div>
      </div>
    </DemoWindow>
  )
}
