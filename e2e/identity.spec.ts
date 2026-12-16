import { expect, test } from '@playwright/test'

function luminance(css: string) {
  const rgb = css.match(/\d+/g)!.slice(0, 3).map(value => {
    const x = Number(value) / 255
    return x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4
  })
  return 0.2126 * rgb[0] + 0.7152 * rgb[1] + 0.0722 * rgb[2]
}

function contrast(a: string, b: string) {
  const x = luminance(a)
  const y = luminance(b)
  return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05)
}

for (const theme of ['light', 'dark']) {
  test(`keyboard focus and feedback actions in ${theme} mode`, async ({ page, context, baseURL }) => {
    await context.addCookies([{ url: baseURL!, name: 'vibrana-theme', value: theme }])
    await page.goto('/')
    const art = page.getByRole('button', { name: 'Pause harmonic animation' })
    await page.keyboard.press('Tab')
    await art.focus()
    const [ring, base, raised] = await art.evaluate(el => {
      const style = getComputedStyle(el)
      return [style.outlineColor, getComputedStyle(document.body).backgroundColor,
        style.getPropertyValue('--surface-raised').trim()]
    })
    expect(contrast(ring, base)).toBeGreaterThanOrEqual(3)
    expect(contrast(ring, raised.match(/\w\w/g)!.map(hex => parseInt(hex, 16)).join(','))).toBeGreaterThanOrEqual(3)
    await art.press('Space')
    await expect(art).toHaveAttribute('aria-pressed', 'true')
    await art.press('Enter')
    await expect(art).toHaveAttribute('aria-pressed', 'false')
    await page.goto('/feedback')
    const start = page.locator('.fb-scope .btn-primary').first()
    await expect(start).toBeVisible()
    const [label, fill] = await start.evaluate(el => {
      const style = getComputedStyle(el)
      return [style.color, style.backgroundColor]
    })
    expect(contrast(label, fill)).toBeGreaterThanOrEqual(4.5)
  })
}
