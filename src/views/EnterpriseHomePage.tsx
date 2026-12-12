import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { StudioShell } from '@/src/components/resonance/StudioShell'
import { Tide } from '@/src/components/resonance/Tide'
import { landingVideo } from '@/src/landing-media'
import { Hero } from '@/src/components/resonance/Hero'
import { PublicDemoImg } from '@/src/components/PublicDemoImage'
import { StudioProof } from '@/src/components/resonance/StudioProof'
import { AIOS_SCREENSHOTS } from '@/src/enterprise-home-content'
import { ABOUT_TEAM } from '@/src/about-content'
import { STUDIO as S } from '@/src/resonance-content'
import { NAV_CTA } from '@/src/constants'
import { AIOS_ECOSYSTEM, ENTERPRISE_HOME_SECTIONS } from '@/src/enterprise-content'
import type { CaseStudy } from '@/src/lib/case-studies'

export interface EnterpriseHomePageProps {
  featuredCaseStudy?: CaseStudy
  secondCaseStudy?: CaseStudy
}

export default function EnterpriseHomePage({ featuredCaseStudy, secondCaseStudy }: EnterpriseHomePageProps) {
  const clip = landingVideo('build-sprint/broll/builders-pair-16x9')
  const study = featuredCaseStudy?.slug === 'european-proptech-rag' ? featuredCaseStudy : undefined
  const additional = [featuredCaseStudy, secondCaseStudy].filter((cs): cs is CaseStudy => !!cs && cs !== study)
  const read = ENTERPRISE_HOME_SECTIONS.featuredCaseStudy.cta
  return (
    <StudioShell>
      <Hero />
      <section id="studio" className="res-pad res-founders">
        <div>
          <h2>{S.people[0]}<em>{S.people[1]}</em>{S.people[2]}</h2>
          <p>{S.story}</p>
          <Link className="res-inline" href="/about">{S.studio} <ArrowUpRight /></Link>
        </div>
        <div className="res-album">
          {ABOUT_TEAM.members.map(({ name, photo, polaroidPhoto, role }) => (
            <Link key={name} href={`/about#${name.toLowerCase().replaceAll(' ', '-')}`} aria-label={`${name}, ${role}`}>
              <PublicDemoImg loading="lazy" src={polaroidPhoto ?? photo ?? undefined} alt="" />
              <span>{name.split(' ')[0]}</span>
            </Link>
          ))}
        </div>
      </section>
      <StudioProof />
      {study && <section className="res-case">
        <div className="res-etching">
          <PublicDemoImg src="/resonance/city.webp" alt="" loading="lazy" />
        </div>
        <div>
          <div className="res-label">{S.work} &nbsp; / &nbsp; {study.vertical}</div>
          <h2><em>{S.caseLead}</em>{S.caseTitle}</h2>
          <p>{S.caseBody}</p>
          <p>{S.transfer}</p>
          <Link className="res-inline" href={`/case-studies/${study.slug}`}>{read} <ArrowUpRight /></Link>
        </div>
      </section>}
      {additional.map(cs => (
        <article key={cs.slug} className="res-pad res-split">
          <h2>{cs.homepageStatement ?? cs.oneLineOutcome}</h2>
          <div>
            <h3>{cs.client ?? cs.anonymizedName}</h3>
            <p>{cs.summary}</p>
            <Link className="res-inline" href={`/case-studies/${cs.slug}`}>{read} <ArrowUpRight /></Link>
          </div>
        </article>
      ))}
      <section id="services" className="res-split res-pad res-services">
        <div>
          <h2>{S.ways} <em>{S.start}</em></h2>
          <div className="res-tide res-panel">
            <Tide clip={{ webm: clip.webm.path, mp4: clip.mp4.path, poster: clip.poster.path, label: 'studio clip' }} />
          </div>
        </div>
        <div>
          {S.paths.map(({ name, goal, href, body }) => (
            <Link key={name} href={href} className="res-path">
              <span className="res-label">{name}</span>
              <h3>{goal}<ArrowUpRight /></h3>
              <p>{body}</p>
            </Link>
          ))}
        </div>
      </section>
      <section className="res-pad res-tools">
        <div>
          <div className="res-label">{S.tools} &nbsp; / &nbsp; {AIOS_ECOSYSTEM.eyebrow}</div>
          <h2>{S.memory} <em>{S.last}</em></h2>
          <p>{S.system}</p>
          <a className="res-inline" href={AIOS_ECOSYSTEM.cta.href}>{AIOS_ECOSYSTEM.cta.text}<ArrowUpRight /></a>
        </div>
        <div className="res-screen">
          {AIOS_SCREENSHOTS.map(shot => (
            <PublicDemoImg key={shot.src} loading="lazy" src={shot.src} alt={shot.alt} width={shot.width} height={shot.height} />
          ))}
        </div>
      </section>
      <section className="res-close res-pad">
        <h2>{S.next}</h2>
        <p>{S.invitation}</p>
        <Link className="res-pill" href={NAV_CTA.href}>{NAV_CTA.label}<ArrowUpRight size={19} /></Link>
      </section>
    </StudioShell>
  )
}
