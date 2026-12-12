import type { ReactNode } from 'react'
import { Nav } from '../prism/Nav'
import { Footer } from '@/src/sections/Footer'
import { NAV_ASSESSMENTS, NAV_CTA } from '@/src/constants'
import { STUDIO } from '@/src/resonance-content'

export function StudioShell({ children }: { children: ReactNode }) {
  return (
    <div className="res-site">
      <Nav cinematic items={[...STUDIO.nav]} dropdownItems={NAV_ASSESSMENTS} cta={{ ...NAV_CTA, label: STUDIO.talk }} />
      <main className="res-main lk-native">{children}</main>
      <Footer />
    </div>
  )
}
