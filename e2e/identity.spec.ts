import { createHash } from 'node:crypto'
import { expect, test } from '@playwright/test'

import { contrast } from './contrast'

for (const theme of ['light', 'dark']) {
  test(`keyboard focus and feedback actions in ${theme} mode`, async ({ page, context, baseURL }) => {
    await context.addCookies([{ url: baseURL!, name: 'vibrana-theme', value: theme }])
    await page.goto('/')
    const art = page.getByRole('button', { name: 'Pause harmonic animation' })
    await expect(art).toBeEnabled()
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
    const hint = () => art.evaluate(el => getComputedStyle(el, '::after').content)
    await expect.poll(hint).toContain('Space to pause')
    await art.press('Space')
    await expect.poll(hint).toContain('Space to resume')
    await expect(art).toHaveAttribute('aria-pressed', 'true')
    await art.press('Enter')
    await expect(art).toHaveAttribute('aria-pressed', 'false')
    const secondary = page.locator('.identity-opening .btn-secondary')
    await secondary.hover()
    await secondary.evaluate((el) => Promise.all(el.getAnimations().map((animation) => animation.finished)))
    expect(
      contrast(await secondary.evaluate((el) => getComputedStyle(el).color), base),
    ).toBeGreaterThanOrEqual(4.5)
    const row = page.locator('.logo-marquee').first()
    const fade = row.locator('.logo-marquee-fade')
    await expect(fade).not.toHaveCSS('mask-image', 'none')
    await page.keyboard.press('Tab')
    await row.focus()
    await expect(row).toHaveCSS('mask-image', 'none')
    await expect(fade).toHaveCSS('mask-image', 'none')
    await expect(row).toHaveCSS('outline-style', 'solid')
    await expect(row.locator('.logo-marquee-track')).toHaveCSS('animation-play-state', 'paused')

    await page.keyboard.press('Tab')
    await expect(fade).not.toHaveCSS('mask-image', 'none')
    await page.emulateMedia({ reducedMotion: 'reduce' })
    const field = page.getByTestId('ascii-field-canvas')
    await field.scrollIntoViewIfNeeded()
    // Sample outside the question. A legible target alone can hide an empty code field.
    await expect.poll(() => field.evaluate((canvas: HTMLCanvasElement, dark) => {
      const pixels = canvas.getContext('2d')!.getImageData(0, 0, canvas.width, canvas.height / 3).data
      let count = 0
      for (let i = 0; i < pixels.length; i += 4) {
        if (pixels[i + 3] > 22 && (dark ? pixels[i] > 200 : pixels[i] < 80)) count++
      }
      return count
    }, theme === 'dark')).toBeGreaterThan(100)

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

test('the focused logo row scrolls to the final logo at phone width', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 })
  await page.goto('/')
  const row = page.locator('.logo-marquee').first()
  await page.keyboard.press('Tab')
  await row.focus()
  await expect(row.locator('.logo-marquee-track')).toHaveCSS('animation-name', 'none')
  await page.keyboard.press('ArrowRight')
  await expect.poll(() => row.evaluate(el => el.scrollLeft)).toBeGreaterThan(0)
  await row.evaluate(el => { el.scrollLeft = el.scrollWidth })
  await expect(row.locator('li:not([aria-hidden])').last()).toBeInViewport({ ratio: 0.95 })
  await page.keyboard.press('Tab')
  await expect(row.locator('.logo-marquee-track')).toHaveCSS('animation-name', 'logo-marquee-slide')
})

test('the offer gallery preserves the swipe grace period across motion changes', async ({ page }) => {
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
  await page.waitForTimeout(500)
  expect(await position()).toBe(held)
  await expect.poll(position, { timeout: 6500 }).toBeGreaterThan(held)
})

test('the insurtech preview keeps its call score readable in Midnight', async ({ page, context, baseURL }) => {
  await context.addCookies([{ url: baseURL!, name: 'vibrana-theme', value: 'dark' }])
  await page.goto('/case-studies/previews/insurtech-qa-knowledge-base/live-call-qa')
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark')
  const score = page.getByText('82', { exact: true }).first()
  await expect(score).toBeVisible()
  const [ink, card] = await score.evaluate(el => [
    getComputedStyle(el).color,
    getComputedStyle(el.parentElement!).backgroundColor,
  ])
  expect(contrast(ink, card)).toBeGreaterThanOrEqual(4.5)
})

test.describe('touch artwork', () => {
  test.use({ hasTouch: true, viewport: { width: 390, height: 844 } })

  test('tapping holds a drawn frame and resumes it', async ({ page }) => {
    await page.goto('/')
    const canvas = page.locator('.identity-opening canvas')
    const frame = () => canvas.evaluate((el: HTMLCanvasElement) => {
      const pixels = el.getContext('2d')!.getImageData(0, 0, el.width, el.height).data
      let ink = 0
      for (let i = 3; i < pixels.length; i += 64) ink += pixels[i]
      return ink
    })
    await expect.poll(frame).toBeGreaterThan(0)
    const first = await frame()
    await expect.poll(frame).not.toBe(first)
    await canvas.tap()
    await expect(page.locator('.harmonic-art')).toHaveAttribute('aria-pressed', 'true')
    const held = await frame()
    const control = page.locator('.harmonic-art')
    await control.focus()
    const box = await canvas.boundingBox()
    expect(box!.width / box!.height).toBeCloseTo(715 / 416, 2)
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await expect(control).toBeDisabled()
    await expect(control).toBeFocused()
    await page.keyboard.press('Enter')
    await expect(control).toHaveAttribute('aria-pressed', 'true')
    await page.emulateMedia({ reducedMotion: 'no-preference' })
    await expect(control).toBeEnabled()
    await expect(control).toBeFocused()
    await page.waitForTimeout(400)
    expect(await frame()).toBe(held)
    await canvas.tap()
    await expect.poll(frame).not.toBe(held)
  })
})

test('the selected simulator sector and pace stand out on Midnight', async ({ page, context, baseURL }) => {
  await context.addCookies([{ url: baseURL!, name: 'vibrana-theme', value: 'dark' }])
  await page.goto('/ai-transformation/simulator')
  const choices = page.locator('#try-it button[aria-pressed="true"]')
  await expect(choices).toHaveCount(2)
  for (const choice of await choices.all()) {
    const [border, panel] = await choice.evaluate(el => [
      getComputedStyle(el).borderTopColor,
      getComputedStyle(el.closest('[role="region"]')!).backgroundColor,
    ])
    expect(contrast(border, panel)).toBeGreaterThanOrEqual(3)
  }
})

test('the simulator action keeps keyboard focus when motion preferences change', async ({ page }) => {
  await page.goto('/ai-transformation/simulator')
  const action = page.locator('#why-we-built-this button').first()
  await action.focus()
  for (const reducedMotion of ['reduce', 'no-preference'] as const) {
    await page.emulateMedia({ reducedMotion })
    await page.waitForTimeout(200)
    await expect(action).toBeFocused()
  }
})

test('the offer gallery retains focus and selection indicators contrast on Midnight', async ({ page, context, baseURL }) => {
  await context.addCookies([{ url: baseURL!, name: 'vibrana-theme', value: 'dark' }])
  await page.goto('/ai-transformation/simulator')
  const pause = page.getByRole('button', { name: 'Pause scrolling', exact: true }).first()
  await expect(pause).toBeEnabled()
  await pause.focus()
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await expect(pause).toBeDisabled()
  await expect(pause).toBeFocused()
  await page.keyboard.press('Enter')
  await expect(pause).toHaveAttribute('aria-pressed', 'false')
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await expect(pause).toBeEnabled()
  await expect(pause).toBeFocused()

  const active = page.locator('button[aria-controls="proof-detail"][aria-pressed="true"]')
  const [accent, panel] = await active.evaluate(el => [
    getComputedStyle(el.lastElementChild!).backgroundColor, getComputedStyle(el).backgroundColor,
  ])
  expect(contrast(accent, panel)).toBeGreaterThanOrEqual(3)
  await page.goto('/case-studies/european-proptech-rag')
  const marker = page.locator('button[aria-current="true"][aria-label^="Show "]').first()
  // The initial slide selection animates from a translucent inactive dot.
  await expect(marker).toHaveCSS('background-color', /^rgb\(/)
  const [ink, surface] = await marker.evaluate(el => [
    getComputedStyle(el).backgroundColor, getComputedStyle(document.body).backgroundColor,
  ])
  expect(contrast(ink, surface)).toBeGreaterThanOrEqual(3)
})

test('a held touch survives motion changes until contact is canceled', async ({ page }) => {
  await page.goto('/ai-transformation/simulator')
  const track = page.locator('ul:has(> li[id^="offer-"])').first()
  await track.evaluate(el => el.scrollIntoView({ block: 'center', behavior: 'instant' }))
  await page.mouse.move(1, 1)
  const position = () => track.evaluate(el => el.scrollLeft)
  await expect.poll(position).toBeGreaterThan(0)
  await track.dispatchEvent('touchstart')
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.waitForTimeout(250)
  const held = await position()
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await page.waitForTimeout(500)
  expect(await position()).toBe(held)
  await track.dispatchEvent('touchcancel')
  const momentum = await track.evaluate(el => {
    el.scrollLeft += 35
    return el.scrollLeft
  })
  await page.waitForTimeout(350)
  expect(await position()).toBe(momentum)
  await expect.poll(position, { timeout: 8000 }).toBeGreaterThan(momentum)
})

test('the hero shows a static mark without an interactive control when Canvas 2D is unavailable', async ({ page }) => {
  await page.addInitScript(() => {
    const original = HTMLCanvasElement.prototype.getContext
    Object.defineProperty(HTMLCanvasElement.prototype, 'getContext', {
      value(this: HTMLCanvasElement, ...args: unknown[]) {
        return this.closest('.harmonic-art') ? null : Reflect.apply(original, this, args)
      },
    })
  })
  await page.goto('/')
  const art = page.locator('.harmonic-art')
  await expect(art).toBeVisible()
  await expect(art).toBeDisabled()
  await expect(art).toHaveCSS('background-image', /vibrana-mark\.svg/)
  await expect(page.getByRole('button', { name: 'Pause harmonic animation' })).toHaveCount(0)
})

test('the product preview keeps a single light palette in both themes', async ({ page, context, baseURL }) => {
  const palettes = []
  for (const value of ['light', 'dark']) {
    await context.addCookies([{ url: baseURL!, name: 'vibrana-theme', value }])
    await page.goto('/case-studies/previews/insurtech-qa-knowledge-base/live-call-qa')
    palettes.push(await page.locator('.mock-screen').first().evaluate(el => {
      const style = getComputedStyle(el)
      return ['--surface-base', '--surface-raised', '--surface-overlay', '--text-primary', '--text-secondary']
        .map(name => style.getPropertyValue(name))
    }))
  }
  expect(palettes[0]).toEqual(palettes[1])
})

test('lifting the gallery finger releases the track even with an outside contact', async ({ page }) => {
  await page.goto('/ai-transformation/simulator')
  const track = page.locator('ul:has(> li[id^="offer-"])').first()
  await track.evaluate(el => el.scrollIntoView({ block: 'center', behavior: 'instant' }))
  await page.mouse.move(1, 1)
  const position = () => track.evaluate(el => el.scrollLeft)
  await expect.poll(position).toBeGreaterThan(0)
  const held = await track.evaluate(el => {
    const inside = new Touch({ identifier: 1, target: el })
    const outside = new Touch({ identifier: 2, target: document.body })
    el.dispatchEvent(new TouchEvent('touchstart', { bubbles: true, touches: [inside] }))
    el.dispatchEvent(new TouchEvent('touchend', { bubbles: true, touches: [outside], changedTouches: [inside] }))
    return el.scrollLeft
  })
  await page.waitForTimeout(300)
  expect(await position()).toBe(held)
  await expect.poll(position, { timeout: 8000 }).toBeGreaterThan(held)
})

test('open readiness tabs can still optimize the previous screenshots after rollout', async ({ request }) => {
  for (const name of ['readiness-question.4fd0aca6.webp', 'readiness-profile.222c5573.webp']) {
    const image = await request.get('/_next/image', {
      params: { url: '/assets/landing/readiness/' + name, w: 640, q: 75 },
    })
    expect(image.status()).toBe(200)
    expect(image.headers()['content-type']).toMatch(/^image\//)
  }
})

test('a partially cached readiness film retains the same bytes across rollout', async ({ request }) => {
  const url = '/assets/landing/readiness/readiness-assessment-16x9.43f1ec17.mp4'
  const film = await request.get(url)
  expect(film.status()).toBe(200)
  const bytes = await film.body()
  expect(createHash('sha256').update(bytes).digest('hex')).toBe(
    '43f1ec17b94c77ce1bdbf33f3e989ef39f86347a0c27f421d423f48bc0681b3a',
  )
  const seek = await request.get(url, { headers: { Range: 'bytes=48000-49023' } })
  expect(seek.status()).toBe(206)
  expect(seek.headers()['content-range']).toBe('bytes 48000-49023/' + bytes.length)
  expect(await seek.body()).toEqual(bytes.subarray(48000, 49024))
})

test('the static mark stays until a failed worker frame is redrawn locally', async ({ page }) => {
  await page.addInitScript(() => {
    // Hold the first frame until the test simulates a bitmap deserialization error.
    window.Worker = class extends Worker {
      override postMessage() {
        document.documentElement.dataset.waitingFrame = 'true'
        window.addEventListener('reject-frame', () => {
          this.dispatchEvent(new MessageEvent('messageerror'))
        }, { once: true })
      }
    }
  })
  await page.goto('/')
  const art = page.locator('.harmonic-art')
  await expect(page.locator('html')).toHaveAttribute('data-waiting-frame', 'true')
  await expect(art).toHaveCSS('background-image', /vibrana-mark\.svg/)
  await page.evaluate(() => window.dispatchEvent(new Event('reject-frame')))
  await expect(art).toBeEnabled()
  await expect(art).toHaveCSS('background-image', 'none')
  await expect.poll(() => art.locator('canvas').evaluate((c: HTMLCanvasElement) =>
    c.getContext('2d')!.getImageData(0, 0, c.width, c.height).data.some((v, i) => i % 4 === 3 && v > 0),
  )).toBe(true)
})
