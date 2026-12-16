import { expect, test } from '@playwright/test'

import { contrast } from './contrast'

for (const theme of ['light', 'dark']) {
  test(`keyboard focus and feedback actions in ${theme} mode`, async ({ page, context, baseURL }) => {
    await context.addCookies([{ url: baseURL!, name: 'vibrana-theme', value: theme }])
    await page.goto('/')
    const art = page.getByRole('button', { name: 'Pause harmonic animation' })
    await page.keyboard.press('Tab')
    await art.focus()
    const [ring, base, raised] = await art.evaluate((el) => {
      const style = getComputedStyle(el)
      return [
        style.outlineColor,
        getComputedStyle(document.body).backgroundColor,
        style.getPropertyValue('--surface-raised').trim(),
      ]
    })
    expect(contrast(ring, base)).toBeGreaterThanOrEqual(3)
    expect(contrast(ring, raised)).toBeGreaterThanOrEqual(3)
    await art.press('Space')
    await expect(art).toHaveAttribute('aria-pressed', 'true')
    await art.press('Enter')
    await expect(art).toHaveAttribute('aria-pressed', 'false')
    const secondary = page.locator('.identity-opening .btn-secondary')
    await secondary.hover()
    await secondary.evaluate((el) => Promise.all(el.getAnimations().map((animation) => animation.finished)))
    expect(
      contrast(await secondary.evaluate((el) => getComputedStyle(el).color), base),
    ).toBeGreaterThanOrEqual(4.5)
    await page.goto('/feedback')
    const start = page.locator('.fb-scope .btn-primary').first()
    await expect(start).toBeVisible()
    const [label, fill] = await start.evaluate((el) => {
      const style = getComputedStyle(el)
      return [style.color, style.backgroundColor]
    })
    expect(contrast(label, fill)).toBeGreaterThanOrEqual(4.5)
  })
}

test('the offer gallery resumes after changing motion preference during a touch hold', async ({ page }) => {
  await page.goto('/ai-transformation/simulator')
  const track = page.locator('ul:has(> li[id^="offer-"])').first()
  await track.evaluate((el) => el.scrollIntoView({ block: 'center', behavior: 'instant' }))
  await page.mouse.move(1, 1)
  const position = () => track.evaluate((el) => el.scrollLeft)
  await expect.poll(position).toBeGreaterThan(0)
  await track.dispatchEvent('touchstart')
  await track.dispatchEvent('touchend')
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.waitForTimeout(250)
  const held = await position()
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await expect.poll(position, { timeout: 2500 }).toBeGreaterThan(held)
})
