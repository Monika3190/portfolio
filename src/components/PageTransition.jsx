import { motion } from 'framer-motion'
import { ease } from './Reveal'
import { useReducedMotionPref } from '../hooks/useMediaQuery'

/** Lime curtain that wipes across on route change. */
export default function PageTransition({ children }) {
  const reduced = useReducedMotionPref()
  if (reduced) return children
  return (
    <>
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[80] origin-bottom bg-accent"
        initial={{ scaleY: 1 }}
        animate={{ scaleY: 0, transition: { duration: 0.8, ease, delay: 0.1 } }}
        exit={{ scaleY: 0 }}
        style={{ transformOrigin: 'top' }}
      />
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[80] bg-ink"
        initial={{ scaleY: 0 }}
        animate={{ scaleY: 0 }}
        exit={{ scaleY: 1, transition: { duration: 0.55, ease } }}
        style={{ transformOrigin: 'bottom' }}
      />
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1, transition: { duration: 0.6, delay: 0.25 } }} exit={{ opacity: 1 }}>
        {children}
      </motion.div>
    </>
  )
}
