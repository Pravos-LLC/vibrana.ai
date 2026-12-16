import { draw } from './drawHarmonics'

const surface = new OffscreenCanvas(715, 416)
const context = surface.getContext('2d')
if (!context) throw new Error('Canvas rendering unavailable')

self.onmessage = ({
  data,
}: MessageEvent<{ width: number; height: number; phase: number; paper: boolean }>) => {
  const { width, height, phase, paper } = data
  if (surface.width !== width || surface.height !== height) {
    surface.width = width
    surface.height = height
  }
  context.setTransform(width / 715, 0, 0, height / 416, 0, 0)
  draw(context, phase, paper)
  const frame = surface.transferToImageBitmap()
  self.postMessage(frame, { transfer: [frame] })
}
