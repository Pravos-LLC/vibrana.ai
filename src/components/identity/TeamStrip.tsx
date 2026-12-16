import Link from 'next/link'
import Image from '@/src/components/PublicDemoImage'
import { ABOUT_TEAM } from '@/src/about-content'

export function TeamStrip() {
  return (
    <section aria-label={ABOUT_TEAM.eyebrow} className="mx-auto max-w-7xl px-6 pb-12">
      <Link href="/about#team" className="identity-team">
        {ABOUT_TEAM.members.map(({ name, role, photo }) => (
          <figure key={name}>
            {photo && (
              <Image
                src={photo}
                alt=""
                width={640}
                height={640}
                sizes="(min-width: 900px) 19vw, 46vw"
                className="aspect-[4/5] w-full object-cover"
              />
            )}
            <figcaption className="mt-3">
              <span className="block font-medium text-ink">{name}</span>
              <span className="mt-1 block text-sm leading-snug text-ink-secondary">{role}</span>
            </figcaption>
          </figure>
        ))}
      </Link>
    </section>
  )
}

export function ProjectTeam({ portraits = true }: { portraits?: boolean }) {
  const contributors = ABOUT_TEAM.members.filter(
    ({ name }) => name === 'Fatma Ghedira' || name === 'John Ellison',
  )
  return (
    <div className="mt-6 flex flex-wrap gap-6">
      {contributors.map(({ name, photo }) => (
        <Link
          href="/about#team"
          key={name}
          className="flex items-center gap-3 text-base font-medium text-ink hover:underline"
        >
          {portraits && photo && <Image src={photo} width={52} height={52} alt="" className="rounded-full" />}
          {name}
        </Link>
      ))}
    </div>
  )
}
