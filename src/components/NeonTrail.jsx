import { useEffect, useRef } from 'react'

// A glowing trail that follows the pointer, a nod to the hand-gesture drawing projects (AirCanvas, NeonHand).
export default function NeonTrail({ targetRef }) {
  const canvasRef = useRef(null)

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const canvas = canvasRef.current
    const host = targetRef.current
    const ctx = canvas.getContext('2d')
    let pts = [], raf, w = 0, h = 0

    const resize = () => {
      const dpr = Math.min(devicePixelRatio || 1, 2)
      w = host.clientWidth; h = host.clientHeight
      canvas.width = w * dpr; canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    const move = (e) => {
      const r = host.getBoundingClientRect()
      pts.push({ x: e.clientX - r.left, y: e.clientY - r.top, t: performance.now() })
    }
    const draw = (now) => {
      ctx.clearRect(0, 0, w, h)
      pts = pts.filter((p) => now - p.t < 1400)
      const dark = document.documentElement.classList.contains('dark')
      ctx.lineCap = 'round'; ctx.lineJoin = 'round'
      for (let i = 1; i < pts.length; i++) {
        const a = pts[i - 1], b = pts[i]
        const life = 1 - (now - b.t) / 1400
        ctx.strokeStyle = `hsla(${190 + 80 * (1 - life)}, 90%, ${dark ? 65 : 45}%, ${life})`
        ctx.shadowColor = ctx.strokeStyle
        ctx.shadowBlur = dark ? 18 : 8
        ctx.lineWidth = 2 + 6 * life
        ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke()
      }
      raf = requestAnimationFrame(draw)
    }

    resize()
    const ro = new ResizeObserver(resize); ro.observe(host)
    host.addEventListener('pointermove', move)
    raf = requestAnimationFrame(draw)
    return () => { cancelAnimationFrame(raf); ro.disconnect(); host.removeEventListener('pointermove', move) }
  }, [targetRef])

  return <canvas ref={canvasRef} aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full" />
}
