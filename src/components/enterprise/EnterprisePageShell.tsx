'use client'

import React from 'react'
import { PageShell } from '@/src/components/prism'
import { Footer } from '@/src/sections/Footer'
import { STUDIO } from '@/src/resonance-content'
import { NAV_ASSESSMENTS, NAV_CTA } from '@/src/constants'

export function EnterprisePageShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="res-inner">
      <PageShell
        background={false}
        nav={{ items: [...STUDIO.nav], dropdownItems: NAV_ASSESSMENTS, cta: NAV_CTA }}
        footer={<Footer />}
      >
        {children}
      </PageShell>
    </div>
  )
}
