// Render only on demand. One frame in flight keeps slow devices from queuing draws.
const canvas = new OffscreenCanvas(940, 940)
const context = canvas.getContext('2d')

self.onmessage = ({ data }: MessageEvent<{ time: number; tilt: number }>) => {
  if (!context) return
  drawField(context, data.time, data.tilt)
  const bitmap = canvas.transferToImageBitmap()
  self.postMessage(bitmap, { transfer: [bitmap] })
}

// A bundle of orbits around a shared axis. The third coordinate controls
// projection and opacity, so crossing strands keep their sense of depth.
function drawField(ctx: OffscreenCanvasRenderingContext2D, time: number, tilt: number) {
  const tau = Math.PI * 2
  const { cos, sin } = Math
  const size = ctx.canvas.width
  ctx.setTransform(size / 600, 0, 0, size / 600, size / 2, size / 2)
  ctx.clearRect(-300, -300, 600, 600)
  const turn = time * 0.26
  const angle = 0.48 + tilt * 0.3 + 0.16 * sin(turn)
  const ct = cos(angle), st = sin(angle)
  ctx.globalCompositeOperation = 'lighter'
  const light = ctx.createLinearGradient(0, -230, 0, 210)
  light.addColorStop(0, '#95cdff')
  light.addColorStop(0.45, '#fff1dd')
  light.addColorStop(1, '#ff9856')
  ctx.strokeStyle = ctx.fillStyle = light
  ctx.lineWidth = 0.68
  for (let i = 0; i < 82; i++) {
    const b = tau * i / 82
    const alpha = 0.12 + 0.13 * (1 + cos(3 * b + turn))
    ctx.globalAlpha = alpha
    ctx.beginPath()
    for (let j = 0; j <= 216; j++) {
      const a = j / 216 * tau
      const wave = b + 2 * a + turn + 0.65 * sin(3 * a - turn + b)
      const radius = 167 + 59 * cos(wave) + 12 * cos(3 * a + turn)
      const z = 68 * sin(wave) + 30 * sin(2 * a + turn)
      const x = radius * cos(a), y = radius * sin(a)
      const perspective = 840 / (840 - y * st - z * ct)
      const px = x * perspective
      const py = (y * ct - z * st) * perspective
      ctx.lineTo(px, py)
      if ((i + j) % 4 === 0) {
        const dot = 0.6 + perspective * (1 + sin(i * 27 + j * 12 + time)) * 0.6
        ctx.fillRect(px, py, dot, dot)
      }
    }
    ctx.stroke()
  }
  // Deterministic airborne flecks. No per-frame random noise.
  for (let i = 0; i < 1500; i++) {
    const a = i * 13.67 + turn * 0.24
    const r = 195 + 62 * sin(i * 7.11 + turn) + 34 * cos(i * 1.92)
    const dot = 0.6 + (i % 7) * 0.19
    ctx.globalAlpha = 0.42 + 0.37 * sin(i + time)
    ctx.fillRect(r * cos(a), r * sin(a) * ct, dot, dot)
  }
}
