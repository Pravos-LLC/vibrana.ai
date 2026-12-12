import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { StudioShell } from '@/src/components/resonance/StudioShell'
import { Tide } from '@/src/components/resonance/Tide'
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
  const work = [featuredCaseStudy, secondCaseStudy].filter((cs): cs is CaseStudy => !!cs)
  return (
    <StudioShell>
      <Hero />
      <StudioProof />
      <section id="services" className="res-split res-pad">
        <div>
          <h2>{S.ways}</h2>
          <div className="res-tide res-panel"><Tide /></div>
        </div>
        <div>
          {S.paths.map(({ name, href, body }) => (
            <Link key={name} href={href} className="res-path">
              <h3>{name}<ArrowUpRight /></h3>
              <p>{body}</p>
            </Link>
          ))}
        </div>
      </section>
      <section className="res-story res-pad">
        <h2>{S.ask}</h2>
        <p>{S.example}</p>
      </section>
      {work.length > 0 && <section className="res-pad res-work">
        <div className="res-label">{S.work}</div>
        {work.map(cs => (
          <article key={cs.slug} className="res-split">
            <h2>{cs.homepageStatement ?? cs.oneLineOutcome}</h2>
            <div>
              <h3>{cs.client ?? cs.anonymizedName}</h3>
              <p>{cs.summary}</p>
              <Link className="res-inline" href={`/case-studies/${cs.slug}`}>{ENTERPRISE_HOME_SECTIONS.featuredCaseStudy.cta} <ArrowUpRight /></Link>
            </div>
          </article>
        ))}
      </section>}
      <section className="res-pad res-tools">
        <div className="res-label">{AIOS_ECOSYSTEM.eyebrow}</div>
        <h2>{AIOS_ECOSYSTEM.title}</h2>
        <div className="res-split">
          {AIOS_SCREENSHOTS.map((shot, index) => (
            <figure key={shot.src}>
              <PublicDemoImg loading="lazy" src={shot.srcDark} alt={shot.alt} width={shot.width} height={shot.height} />
              <figcaption>{AIOS_ECOSYSTEM.points[index].title}</figcaption>
            </figure>
          ))}
        </div>
        <a className="res-inline" href={AIOS_ECOSYSTEM.cta.href}>{AIOS_ECOSYSTEM.cta.text}<ArrowUpRight /></a>
      </section>
      <section className="res-pad res-team">
        <div className="res-split">
          <h2>{S.people}</h2>
          <div><p>{S.story}</p><Link className="res-inline" href="/about">{S.studio} <ArrowUpRight /></Link></div>
        </div>
        <div className="res-faces">
          {ABOUT_TEAM.members.map(({ name, photo, role }) => (
            <Link key={name} href={`/about#${name.toLowerCase().replaceAll(' ', '-')}`}>
              {photo && <PublicDemoImg loading="lazy" src={photo} alt="" />}
              <strong>{name}</strong><small>{role}</small>
            </Link>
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
