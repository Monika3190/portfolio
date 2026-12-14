import { useRef } from 'react'
import { motion, useAnimationFrame, useMotionValue, useScroll, useSpring, useTransform, useVelocity } from 'framer-motion'
import { useReducedMotionPref } from '../hooks/useMediaQuery'

const wrap = (min, max, v) => {
  const r = max - min
  return ((((v - min) % r) + r) % r) + min
}

/** Infinite marquee whose speed & direction react to scroll velocity. */
export default function Marquee({ items, baseVelocity = -2, className = '' }) {
  const reduced = useReducedMotionPref()
  const baseX = useMotionValue(0)
  const { scrollY } = useScroll()
  const velocity = useVelocity(scrollY)
  const smooth = useSpring(velocity, { damping: 50, stiffness: 400 })
  const factor = useTransform(smooth, [0, 1000], [0, 4], { clamp: false })
  const x = useTransform(baseX, (v) => `${wrap(-25, 0, v)}%`)
  const dir = useRef(1)

  useAnimationFrame((_, delta) => {
    if (reduced) return
    let move = dir.current * baseVelocity * (delta / 1000)
    const f = factor.get()
    if (f < 0) dir.current = -1
    else if (f > 0) dir.current = 1
    move += dir.current * move * f
    baseX.set(baseX.get() + move)
  })

  const row = (
    <>
      {items.map((it, i) => (
        <span key={i} className="flex items-center gap-8 pr-8">
          <span className={i % 2 ? 'serif-i normal-case' : ''}>{it}</span>
          <span className="text-accent" aria-hidden="true">✦</span>
        </span>
      ))}
    </>
  )

  return (
    <div className={`overflow-hidden whitespace-nowrap ${className}`} aria-label={items.join(', ')} role="img">
      <motion.div className="flex w-max" style={{ x }} aria-hidden="true">
        <div className="flex">{row}</div>
        <div className="flex">{row}</div>
        <div className="flex">{row}</div>
        <div className="flex">{row}</div>
      </motion.div>
    </div>
  )
}
