// The player's buffering arc: three quarters of a white ring, drawn once and kept as an image. The soft dark
// edge keeps it readable over a bright picture.
const STROKE = 6
const EDGE = 4
let arc = null
export const bufferingArc = (size) => {
  if (arc) return arc
  const canvas = document.createElement('canvas')
  canvas.width = size
  canvas.height = size
  const ctx = canvas.getContext('2d')
  ctx.beginPath()
  ctx.arc(size / 2, size / 2, size / 2 - STROKE / 2 - EDGE, 0, Math.PI * 1.5)
  ctx.lineWidth = STROKE
  ctx.lineCap = 'round'
  ctx.strokeStyle = '#ffffff'
  ctx.shadowColor = 'rgba(0, 0, 0, 0.5)'
  ctx.shadowBlur = EDGE
  ctx.stroke()
  arc = canvas.toDataURL('image/png')
  return arc
}
