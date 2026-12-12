import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { PublicDemoImg } from '@/src/components/PublicDemoImage'
import { StudioShell } from '@/src/components/resonance/StudioShell'
import { FoundersNote } from '@/src/components/FoundersNote'
import { STUDIO as S } from '@/src/resonance-content'
import { ABOUT_TEAM, ABOUT_JOIN_US, ABOUT_HERO, ABOUT_PRINCIPLES, ABOUT_CTA } from '@/src/about-content'

export default function AboutPage() {
  return (
    <StudioShell>
      <section className="res-pad res-about">
        <div className="res-label">{ABOUT_HERO.eyebrow}</div>
        <h1>{ABOUT_HERO.seamLeft} <em>{ABOUT_HERO.seamWord} {ABOUT_HERO.seamRight}</em></h1>
        <p>{S.origin}</p>
        <Link className="res-pill" href="#team">{S.studio}<ArrowUpRight size={18} /></Link>
      </section>
      <section id="approach" className="res-pad res-split">
        <h2>{S.inquiry}</h2>
        <p>{S.reflection}</p>
      </section>
      <section id="team" className="res-pad res-team">
        <div className="res-label">{ABOUT_TEAM.eyebrow}</div>
        <h2>{ABOUT_TEAM.title}</h2>
        {ABOUT_TEAM.members.map(({ name, role, bio, photo, links }) => (
          <article key={name} id={name.toLowerCase().replaceAll(' ', '-')} className="res-bio">
            {photo && <PublicDemoImg src={photo} alt={name} loading="lazy" />}
            <div><h3>{name}</h3><p>{role}</p></div>
            <div>
              <p>{bio}</p>
              {links?.map(({ href, label }) => (
                <a key={href} className="res-inline" href={href} rel="noopener noreferrer" target="_blank">
                  {label}<ArrowUpRight />
                </a>
              ))}
            </div>
          </article>
        ))}
        <div className="res-split res-next">
          <h3>{ABOUT_JOIN_US.role}</h3>
          <div>
            <p>{ABOUT_JOIN_US.body}</p>
            <Link className="res-inline" href={ABOUT_JOIN_US.cta.href}>{ABOUT_JOIN_US.cta.text}<ArrowUpRight /></Link>
          </div>
        </div>
      </section>
      <section className="res-pad res-split">
        <h2>{ABOUT_PRINCIPLES.title}</h2>
        <div>
          {ABOUT_PRINCIPLES.principles.map(({ title, description }) => (
            <div className="res-path" key={title}><h3>{title}</h3><p>{description}</p></div>
          ))}
        </div>
      </section>
      <div className="px-6 pb-20"><FoundersNote /></div>
      <section className="res-story res-pad">
        <h2>{ABOUT_CTA.title}</h2>
        <p>{ABOUT_CTA.subtitle}</p>
        <Link className="res-pill" href={ABOUT_CTA.primary.href}>{ABOUT_CTA.primary.text}<ArrowUpRight size={18} /></Link>
      </section>
    </StudioShell>
  )
}
