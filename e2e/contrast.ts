function luminance(css: string) {
  // These checks require a solid rendered fill. A translucent color needs a known backdrop.
  if (!/^#[0-9a-f]{6}$/i.test(css) && !/^rgb\(\d+,\s*\d+,\s*\d+\)$/.test(css)) {
    throw new Error('Expected an opaque sRGB color, received ' + css)
  }
  const values = css.startsWith('#')
    ? css.slice(1).match(/../g)!.map(hex => parseInt(hex, 16))
    : css.match(/\d+/g)!.slice(0, 3).map(Number)
  const rgb = values.map(value => {
    const x = value / 255
    return x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4
  })
  return 0.2126 * rgb[0] + 0.7152 * rgb[1] + 0.0722 * rgb[2]
}

export function contrast(a: string, b: string) {
  const x = luminance(a)
  const y = luminance(b)
  return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05)
}
