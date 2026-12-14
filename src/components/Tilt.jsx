import { useRef } from 'react'
import { motion, useMotionTemplate, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { useFinePointer, useReducedMotionPref } from '../hooks/useMediaQuery'

/** 3D tilt toward the cursor with a soft spotlight sheen. */
export default function Tilt({ children, max = 8, className = '', glow = 'rgba(91,141,239,0.16)' }) {
  const ref = useRef(null)
  const fine = useFinePointer()
  const reduced = useReducedMotionPref()
  const px = useMotionValue(0.5)
  const py = useMotionValue(0.5)
  const sx = useSpring(px, { stiffness: 150, damping: 18 })
  const sy = useSpring(py, { stiffness: 150, damping: 18 })
  const rotateY = useTransform(sx, [0, 1], [-max, max])
  const rotateX = useTransform(sy, [0, 1], [max, -max])
  const gx = useTransform(px, (v) => `${v * 100}%`)
  const gy = useTransform(py, (v) => `${v * 100}%`)
  const opacity = useMotionValue(0)
  const sheen = useMotionTemplate`radial-gradient(500px circle at ${gx} ${gy}, ${glow}, transparent 60%)`

  if (!fine || reduced) return <div className={className}>{children}</div>

  const onMove = (e) => {
    const r = ref.current.getBoundingClientRect()
    px.set((e.clientX - r.left) / r.width)
    py.set((e.clientY - r.top) / r.height)
    opacity.set(1)
  }
  const onLeave = () => {
    px.set(0.5)
    py.set(0.5)
    opacity.set(0)
  }

  return (
    <motion.div
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      style={{ rotateX, rotateY, transformPerspective: 1100 }}
      className={`relative ${className}`}
    >
      {children}
      <motion.div aria-hidden="true" style={{ background: sheen, opacity }} className="pointer-events-none absolute inset-0 rounded-[2rem] transition-opacity duration-500" />
    </motion.div>
  )
}
