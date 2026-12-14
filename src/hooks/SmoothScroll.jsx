import { createContext, useContext, useEffect, useRef, useState } from 'react'
import Lenis from 'lenis'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useReducedMotionPref } from './useMediaQuery'

gsap.registerPlugin(ScrollTrigger)

const LenisContext = createContext(null)

/** Lenis smooth scrolling, driven by GSAP's ticker so ScrollTrigger stays in sync. */
export function SmoothScrollProvider({ children }) {
  const reduced = useReducedMotionPref()
  const [lenis, setLenis] = useState(null)

  useEffect(() => {
    if (reduced) return
    const instance = new Lenis({ lerp: 0.1, wheelMultiplier: 1, smoothWheel: true })
    instance.on('scroll', ScrollTrigger.update)
    const tick = (time) => instance.raf(time * 1000)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)
    setLenis(instance)
    if (import.meta.env.DEV) window.__lenis = instance
    return () => {
      gsap.ticker.remove(tick)
      instance.destroy()
      setLenis(null)
    }
  }, [reduced])

  return <LenisContext.Provider value={lenis}>{children}</LenisContext.Provider>
}

export const useLenis = () => useContext(LenisContext)

/** Scroll to a selector / element / number, with or without Lenis. */
export function useScrollTo() {
  const lenis = useLenis()
  const ref = useRef(lenis)
  ref.current = lenis
  return (target, opts = {}) => {
    const l = ref.current
    if (l) {
      l.scrollTo(target, { offset: 0, duration: 1.4, ...opts })
      return
    }
    if (typeof target === 'number') return window.scrollTo({ top: target })
    const el = typeof target === 'string' ? document.querySelector(target) : target
    el?.scrollIntoView({ block: 'start' })
  }
}
