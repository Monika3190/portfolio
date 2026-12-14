import { useEffect, useRef } from 'react'
import { useFinePointer, useReducedMotionPref } from '../hooks/useMediaQuery'

/**
 * Canvas dot grid that swells, glows accent and pushes away from the cursor.
 * Runs only while visible; draws a static grid on touch devices / reduced motion.
 */
export default function DotField({ gap = 30, radius = 170, className = '' }) {
  const ref = useRef(null)
  const fine = useFinePointer()
  const reduced = useReducedMotionPref()

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas.getContext('2d')
    let w = 0, h = 0, dpr = 1, raf = 0, visible = true
    const mouse = { x: -9999, y: -9999, tx: -9999, ty: -9999 }
    let t0 = performance.now()

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      const r = canvas.getBoundingClientRect()
      w = r.width
      h = r.height
      canvas.width = w * dpr
      canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      if (!fine || reduced) draw(performance.now())
    }

    const draw = (now) => {
      ctx.clearRect(0, 0, w, h)
      mouse.x += (mouse.tx - mouse.x) * 0.12
      mouse.y += (mouse.ty - mouse.y) * 0.12
      const time = (now - t0) / 1000
      const cols = Math.ceil(w / gap) + 1
      const rows = Math.ceil(h / gap) + 1
      const ox = (w % gap) / 2
      const oy = (h % gap) / 2
      for (let i = 0; i < cols; i++) {
        for (let j = 0; j < rows; j++) {
          let x = ox + i * gap
          let y = oy + j * gap
          const dx = x - mouse.x
          const dy = y - mouse.y
          const dist = Math.sqrt(dx * dx + dy * dy)
          const f = Math.max(0, 1 - dist / radius)
          // gentle ambient wave so the field feels alive
          const wave = reduced ? 0 : Math.sin(time * 0.8 + i * 0.35 + j * 0.25) * 0.5 + 0.5
          if (f > 0) {
            x += (dx / (dist || 1)) * f * 14
            y += (dy / (dist || 1)) * f * 14
          }
          const size = 0.9 + wave * 0.35 + f * 2.6
          ctx.beginPath()
          ctx.arc(x, y, size, 0, Math.PI * 2)
          ctx.fillStyle = f > 0.02 ? `rgba(91,141,239,${0.25 + f * 0.75})` : `rgba(232,237,245,${0.08 + wave * 0.07})`
          ctx.fill()
        }
      }
    }

    const loop = (now) => {
      if (visible) draw(now)
      raf = requestAnimationFrame(loop)
    }

    const onMove = (e) => {
      const r = canvas.getBoundingClientRect()
      mouse.tx = e.clientX - r.left
      mouse.ty = e.clientY - r.top
    }
    const onLeave = () => {
      mouse.tx = -9999
      mouse.ty = -9999
    }

    const io = new IntersectionObserver(([entry]) => (visible = entry.isIntersecting))
    io.observe(canvas)
    const ro = new ResizeObserver(resize)
    ro.observe(canvas)
    resize()

    if (fine && !reduced) {
      window.addEventListener('pointermove', onMove, { passive: true })
      document.documentElement.addEventListener('pointerleave', onLeave)
      raf = requestAnimationFrame(loop)
    }
    return () => {
      cancelAnimationFrame(raf)
      io.disconnect()
      ro.disconnect()
      window.removeEventListener('pointermove', onMove)
      document.documentElement.removeEventListener('pointerleave', onLeave)
    }
  }, [fine, reduced, gap, radius])

  return <canvas ref={ref} aria-hidden="true" className={`pointer-events-none absolute inset-0 h-full w-full ${className}`} />
}
