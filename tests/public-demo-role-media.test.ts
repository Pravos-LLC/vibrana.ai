import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { LearningDashboardPreview, LessonCollage, ReadinessProfilePreview } from '@/src/components/curriculum/PlatformPreviews'
import { CURRICULUM_HERO_GEOMETRY } from '@/src/curriculum-content'
import { describe, expect, it } from 'vitest'
import { existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { ROLE_CATEGORIES, roleImageSrc } from '@/src/role-visuals'
import { STICKER_THEMES } from '@/src/swag-content'
describe('public demo constructed media', () => {
  it('the learning hero reserves the collage ratio and uses the real lesson captures', () => {
    const hero = renderToStaticMarkup(createElement(LessonCollage))
    expect(hero).toContain(`aspect-ratio:${CURRICULUM_HERO_GEOMETRY.width} / ${CURRICULUM_HERO_GEOMETRY.height}`)
    for (const asset of ['imagery/engraving/ledger.webp', 'curriculum/screenshots/daily-lesson-desktop.webp', 'curriculum/screenshots/daily-lesson-mobile.webp']) {
      expect(existsSync(join(process.cwd(), 'public/assets', asset))).toBe(true)
      expect(hero.replaceAll('%2F', '/')).toContain('/assets/' + asset)
    }
  })
  it('the learning previews show two distinct, clearly labeled demos instead of wireframes', () => {
    const page = readFileSync(join(process.cwd(), 'src/views/CurriculumPage.tsx'), 'utf8')
    expect(page).not.toContain('/assets/public-demo/')
    expect(page).toContain('<ReadinessProfilePreview />')
    expect(page).toContain('<LearningDashboardPreview />')
    const profile = renderToStaticMarkup(createElement(ReadinessProfilePreview))
    const dashboard = renderToStaticMarkup(createElement(LearningDashboardPreview))
    for (const preview of [profile, dashboard]) {
      expect(preview).toContain('Demo data')
      expect(preview).toContain('data-theme="light"')
    }
    expect(profile).toContain('Workflow Automation')
    expect(dashboard).toContain('Daily active learners')
  })
  it('the desktop learning heading keeps one responsive break before the font accent', () => {
    const page = readFileSync(join(process.cwd(), 'src/views/CurriculumPage.tsx'), 'utf8')
    const boundary = /Daily learning for the\{' '\}\s+<br className="hidden lg:block" \/>\s+<GradientText className="font-serif-accent">AI-native<\/GradientText> organization\./g
    expect([...page.matchAll(boundary)]).toHaveLength(1)
  })
  it('every configured role emits an existing cleared image without masking unknown roles', () => {
    for (const role of ROLE_CATEGORIES.flatMap((category) => category.roles)) {
      expect(existsSync(join(process.cwd(), 'public', roleImageSrc(role))), role).toBe(true)
    }
    expect(roleImageSrc('Engineering')).toBe('/assets/roles/engraved/engineering.webp')
    expect(roleImageSrc('Product')).toBe('/assets/roles/engraved/product.webp')
    expect(roleImageSrc('Unknown role')).toBe('/assets/roles/engraved/unknown_role.webp')
  })
  it('the32rendered sticker sources exist and are distinct', () => {
    const stickers = STICKER_THEMES.flatMap((theme) => theme.stickers)
    expect(stickers).toHaveLength(32)
    expect(new Set(stickers.map((sticker) => sticker.slug)).size).toBe(32)
    for (const sticker of stickers) expect(existsSync(join(process.cwd(), 'public/assets/swag/stickers', sticker.slug + '.webp')), sticker.slug).toBe(true)
  })
})
