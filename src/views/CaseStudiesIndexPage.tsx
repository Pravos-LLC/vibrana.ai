import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { PublicDemoImg } from '@/src/components/PublicDemoImage'
import { StudioShell } from '@/src/components/resonance/StudioShell'
import { Tide } from '@/src/components/resonance/Tide'
import { AnonymizedTag } from '@/src/components/proof/AnonymizedMark'
import { ABOUT_CTA } from '@/src/about-content'
import { ENTERPRISE_HOME_SECTIONS } from '@/src/enterprise-content'
import { STUDIO } from '@/src/resonance-content'

export interface CaseStudyCard {
  slug: string
  vertical: string
  name: string
  logo: string | null
  anonymized: boolean
  oneLineOutcome: string
  summary: string
}

export interface CaseStudiesHero {
  eyebrow: string
  titleLead: string
  titleAccent: string
  subtitle: string
  emptyState: string
}

export default function CaseStudiesIndexPage({
  studies,
  hero,
}: {
  studies: CaseStudyCard[]
  hero: CaseStudiesHero
}) {
  return (
    <StudioShell>
      <section className="res-pad res-about res-tide">
        <Tide autoStart={false} />
        <div className="res-label">{hero.eyebrow}</div>
        <h1>{STUDIO.work}</h1>
        <p>{hero.subtitle}</p>
      </section>
      <section className="res-pad res-work">
        {studies.length === 0 && (
          <>
            <p>{hero.emptyState}</p>
            <Link className="res-inline" href={ABOUT_CTA.primary.href}>{ABOUT_CTA.primary.text}<ArrowUpRight /></Link>
          </>
        )}
        {studies.map(cs => (
          <article key={cs.slug} className="res-split">
            <div>
              <div className="mb-6 flex flex-wrap items-center gap-4">
                <span className="res-label">{cs.vertical}</span>
                {cs.anonymized && <AnonymizedTag />}
              </div>
              <h2>{cs.slug === 'european-proptech-rag' ? <><em>{STUDIO.caseLead}</em>{STUDIO.caseTitle}</> : cs.oneLineOutcome}</h2>
            </div>
            <div>
              {cs.logo && <PublicDemoImg src={cs.logo} alt="" className="logo-mono mb-5 h-8" />}
              <h3>{cs.name}</h3>
              <p>{cs.slug === 'european-proptech-rag' ? STUDIO.caseBody : cs.summary}</p>
              <Link className="res-inline" href={`/case-studies/${cs.slug}`}>
                {ENTERPRISE_HOME_SECTIONS.featuredCaseStudy.cta}<ArrowUpRight />
              </Link>
            </div>
          </article>
        ))}
      </section>
    </StudioShell>
  )
}
