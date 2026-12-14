import { useEffect, useRef, useState } from 'react'
import { useInView } from 'framer-motion'
import { useReducedMotionPref } from '../hooks/useMediaQuery'

const CHARS = '!<>-_\\/[]{}—=+*^?#ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'

/** Decodes text from random glyphs when it scrolls into view and again on hover. */
export default function Scramble({ text, className = '', as: Tag = 'span', hover = true }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-5% 0px' })
  const reduced = useReducedMotionPref()
  const [out, setOut] = useState(text)
  const raf = useRef(0)

  const run = () => {
    if (reduced) return
    cancelAnimationFrame(raf.current)
    const start = performance.now()
    const dur = 40 * text.length + 250
    const step = (now) => {
      const p = Math.min(1, (now - start) / dur)
      const reveal = Math.floor(p * text.length)
      let s = ''
      for (let i = 0; i < text.length; i++) {
        const c = text[i]
        s += i < reveal || c === ' ' ? c : CHARS[(Math.random() * CHARS.length) | 0]
      }
      setOut(s)
      if (p < 1) raf.current = requestAnimationFrame(step)
    }
    raf.current = requestAnimationFrame(step)
  }

  useEffect(() => {
    if (inView) run()
    return () => cancelAnimationFrame(raf.current)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView, text])

  return (
    <Tag ref={ref} className={className} onMouseEnter={hover ? run : undefined} aria-label={text}>
      <span aria-hidden="true">{out}</span>
    </Tag>
  )
}
