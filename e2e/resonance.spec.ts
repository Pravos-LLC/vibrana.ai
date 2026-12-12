import { test, expect } from '@playwright/test'

test('scene controls, reduced motion and film dismissal', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/')
  await expect(page.getByRole('button', { name: 'Animate field' })).toBeVisible()
  const field = page.locator('.res-field')
  await expect(field).not.toHaveAttribute('data-rendered', 'true')
  await page.getByRole('button', { name: 'Animate field' }).click()
  await expect(field).toHaveAttribute('data-rendered', 'true')
  await page.getByRole('button', { name: 'Pause animation' }).click()
  const landscape = page.locator('.res-visual img.shown')
  await page.getByRole('button', { name: 'Previous landscape' }).click()
  await expect(landscape).toHaveAttribute('src', '/resonance/roots.webp')
  await page.getByRole('button', { name: 'Next landscape' }).click()
  await expect(landscape).toHaveAttribute('src', '/resonance/summit.webp')
  await page.getByRole('button', { name: 'Watch film' }).click()
  await expect(page.getByRole('dialog')).toBeVisible()
  await expect.poll(() => page.locator('dialog video').evaluate(v => (v as HTMLVideoElement).currentTime)).toBeGreaterThan(0.1)
  await page.keyboard.press('Escape')
  await expect(page.getByRole('dialog')).toBeHidden()
  await expect(page.locator('dialog video')).toHaveJSProperty('paused', true)
})

test('mobile navigation reaches the team and work', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 740 })
  await page.goto('/')
  await page.getByRole('button', { name: 'Open menu' }).click()
  await page.getByRole('link', { name: 'Studio', exact: true }).click()
  await expect(page).toHaveURL(/\/about$/)
  await page.getByRole('link', { name: 'Meet the studio' }).click()
  await expect(page).toHaveURL(/#team$/)
  await page.evaluate(() => window.scrollTo(0, 0))
  await page.getByRole('button', { name: 'Open menu' }).click()
  await page.getByRole('link', { name: 'Work', exact: true }).click()
  await expect(page).toHaveURL(/\/case-studies$/)
  await expect(page.locator('article a[href^="/case-studies/"]').first()).toBeVisible()
})

test('desktop theme choice persists across studio pages', async ({ page }) => {
  await page.setViewportSize({ width: 940, height: 800 })
  await page.goto('/')
  await page.getByRole('button', { name: 'Switch to dark mode' }).click()
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark')
  for (const path of ['/about', '/case-studies']) {
    await page.goto(path)
    await expect(page.getByRole('button', { name: 'Switch to light mode' })).toBeVisible()
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark')
  }
})

test('work shows a poster until play is requested', async ({ page }) => {
  const requests: string[] = []
  page.on('request', request => {
    if (request.resourceType() === 'media') requests.push(request.url())
  })
  await page.goto('/case-studies')
  await expect(page.getByRole('button', { name: 'Play wave' })).toBeVisible()
  expect(requests).toHaveLength(0)
  await page.getByRole('button', { name: 'Play wave' }).click()
  await expect.poll(() => page.locator('.res-tide video').evaluate(v => (v as HTMLVideoElement).currentTime)).toBeGreaterThan(0.1)
  await page.getByRole('button', { name: 'Pause wave' }).click()
  await expect(page.locator('.res-tide video')).toHaveJSProperty('paused', true)
})

test('studio clip recovers when playback requires a click', async ({ page }) => {
  await page.addInitScript(() => {
    const play = HTMLMediaElement.prototype.play
    let inClick = false
    window.addEventListener('click', () => { inClick = true }, true)
    window.addEventListener('click', () => { inClick = false })
    HTMLMediaElement.prototype.play = function () {
      if (!inClick) this.dataset.blocked = 'true'
      return inClick ? play.call(this) : Promise.reject(new DOMException('Tap required', 'NotAllowedError'))
    }
  })
  await page.goto('/')
  const wave = page.locator('.res-tide video')
  await wave.scrollIntoViewIfNeeded()
  await expect(wave).toHaveAttribute('data-blocked', 'true')
  await page.getByRole('button', { name: 'Play studio clip' }).click()
  await expect.poll(() => wave.evaluate(v => (v as HTMLVideoElement).currentTime)).toBeGreaterThan(0.1)
})
