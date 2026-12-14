import { useEffect, useRef } from 'react'
import { motion, useMotionValue, useScroll, useSpring, useTransform } from 'framer-motion'
import { ArrowDownRight, Download } from 'lucide-react'
import Magnetic from '../components/Magnetic'
import { RevealText, ease } from '../components/Reveal'
import { useScrollTo } from '../hooks/SmoothScroll'
import { useFinePointer, useReducedMotionPref } from '../hooks/useMediaQuery'
import { profile } from '../data/profile'
import DotField from '../components/DotField'
import Scramble from '../components/Scramble'

const floating = [
  { t: 'React.js', x: '6%', y: '14%', d: 1.4 },
  { t: 'Redux Toolkit', x: '64%', y: '6%', d: 0.8 },
  { t: 'TypeScript', x: '72%', y: '36%', d: 1.8 },
  { t: 'Redux Saga', x: '-4%', y: '58%', d: 1.1 },
  { t: 'Tailwind CSS', x: '58%', y: '84%', d: 1.5 },
  { t: 'Micro Frontends', x: '8%', y: '88%', d: 0.7 },
  { t: 'Jest + RTL', x: '74%', y: '66%', d: 1.2 },
]

/** The distinctive hero visual: an orbital "component tree" that tilts with the cursor. */
function Orbit({ mx, my }) {
  const rx = useTransform(my, [-0.5, 0.5], [12, -12])
  const ry = useTransform(mx, [-0.5, 0.5], [-14, 14])
  return (
    <motion.div style={{ rotateX: rx, rotateY: ry, transformPerspective: 900 }} className="absolute inset-[12%]">
      <svg viewBox="0 0 400 400" className="h-full w-full overflow-visible" aria-hidden="true">
        <defs>
          <radialGradient id="core" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#5b8def" stopOpacity="0.9" />
            <stop offset="55%" stopColor="#5b8def" stopOpacity="0.15" />
            <stop offset="100%" stopColor="#5b8def" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="200" cy="200" r="120" fill="url(#core)" />
        <g className="anim-spin-slow" style={{ transformOrigin: '200px 200px' }}>
          <ellipse cx="200" cy="200" rx="190" ry="72" fill="none" stroke="#e8edf5" strokeOpacity="0.22" />
          <circle cx="390" cy="200" r="7" fill="#5b8def" />
          <circle cx="10" cy="200" r="4" fill="#e8edf5" />
        </g>
        <g className="anim-spin-rev" style={{ transformOrigin: '200px 200px' }}>
          <ellipse cx="200" cy="200" rx="190" ry="72" fill="none" stroke="#e8edf5" strokeOpacity="0.22" transform="rotate(60 200 200)" />
          <circle cx="295" cy="364" r="5" fill="#f0a04b" />
        </g>
        <g className="anim-spin-slow" style={{ transformOrigin: '200px 200px', animationDuration: '28s' }}>
          <ellipse cx="200" cy="200" rx="190" ry="72" fill="none" stroke="#e8edf5" strokeOpacity="0.22" transform="rotate(120 200 200)" />
          <circle cx="105" cy="364" r="6" fill="#a78bfa" />
        </g>
        <circle cx="200" cy="200" r="150" fill="none" stroke="#e8edf5" strokeOpacity="0.08" strokeDasharray="2 8" />
        <circle cx="200" cy="200" r="22" fill="#0b1120" stroke="#5b8def" strokeWidth="1.5" />
        <circle cx="200" cy="200" r="7" fill="#5b8def" />
      </svg>
    </motion.div>
  )
}

function FloatingLabel({ t, x, y, d, mx, my, i }) {
  const tx = useTransform(mx, (v) => v * d * -60)
  const ty = useTransform(my, (v) => v * d * -60)
  return (
    <motion.span
      style={{ left: x, top: y, x: tx, y: ty }}
      initial={{ opacity: 0, scale: 0.6 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 1 + i * 0.08, duration: 0.8, ease }}
      className="absolute"
    >
      <span className="chip anim-float bg-ink/70 backdrop-blur-sm" style={{ animationDelay: `${i * -0.9}s` }}>
        <span className="h-1.5 w-1.5 rounded-full bg-accent" /> {t}
      </span>
    </motion.span>
  )
}

export default function Hero() {
  const ref = useRef(null)
  const scrollTo = useScrollTo()
  const fine = useFinePointer()
  const reduced = useReducedMotionPref()
  const mxRaw = useMotionValue(0)
  const myRaw = useMotionValue(0)
  const mx = useSpring(mxRaw, { stiffness: 60, damping: 20 })
  const my = useSpring(myRaw, { stiffness: 60, damping: 20 })

  useEffect(() => {
    if (!fine || reduced) return
    const onMove = (e) => {
      mxRaw.set(e.clientX / window.innerWidth - 0.5)
      myRaw.set(e.clientY / window.innerHeight - 0.5)
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => window.removeEventListener('pointermove', onMove)
  }, [fine, reduced, mxRaw, myRaw])

  // Scroll-based typography transformation
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const titleX = useTransform(scrollYProgress, [0, 1], ['0%', reduced ? '0%' : '-18%'])
  const title2X = useTransform(scrollYProgress, [0, 1], ['0%', reduced ? '0%' : '12%'])
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0])
  const visualY = useTransform(scrollYProgress, [0, 1], ['0%', reduced ? '0%' : '35%'])
  const visualScale = useTransform(scrollYProgress, [0, 1], [1, reduced ? 1 : 0.8])

  return (
    <section ref={ref} id="top" aria-labelledby="hero-title" className="relative min-h-[100svh] overflow-hidden pt-28 pb-10">
      <div className="pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black_35%,transparent_80%)]">
        <DotField />
      </div>

      <div className="container-x relative grid min-h-[calc(100svh-9.5rem)] grid-rows-[auto_1fr_auto]">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease, delay: 0.2 }}
          className="flex flex-wrap items-center justify-between gap-4"
        >
          <span className="chip border-accent/40 text-accent">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full rounded-full bg-accent anim-pulse-ring" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
            </span>
            {profile.yearsIT} years in IT · {profile.yearsReact} with React
          </span>
          <Scramble className="label" text={`Portfolio — ${new Date().getFullYear()}`} />
        </motion.div>

        <div className="relative grid items-center gap-10 py-10 lg:grid-cols-[1.35fr_1fr]">
          <motion.div style={{ opacity: fade }} className="relative z-10">
            <h1 id="hero-title" className="display">
              <motion.span style={{ x: titleX }} className="block text-[clamp(3rem,10.5vw,10rem)]">
                <RevealText text="Hello," inView={false} delay={0.3} className="block" />
                <span className="block">
                  <RevealText text="I’m" inView={false} delay={0.45} />{' '}
                  <RevealText text="Monika" inView={false} delay={0.55} className="text-accent" />
                </span>
              </motion.span>
              <motion.span style={{ x: title2X }} className="mt-6 block max-w-[22ch] text-[clamp(1.4rem,3.2vw,2.75rem)] leading-[1.02] tracking-[-0.03em]">
                <RevealText text="Crafting digital experiences with" inView={false} delay={0.8} stagger={0.04} />{' '}
                <RevealText text="React." inView={false} delay={1.05} className="serif-i text-accent text-[1.2em]" />
              </motion.span>
            </h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease, delay: 1.2 }}
              className="mt-6 font-mono text-xs uppercase tracking-[0.18em] text-mute sm:text-sm"
            >
              {profile.subtitle}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease, delay: 1.35 }}
              className="mt-10 flex flex-wrap items-center gap-4"
            >
              <Magnetic>
                <a
                  href="#work"
                  onClick={(e) => { e.preventDefault(); scrollTo('#work') }}
                  className="group inline-flex items-center gap-3 rounded-full bg-accent py-2 pl-6 pr-2 font-semibold text-ink"
                >
                  View My Work
                  <span className="grid h-10 w-10 place-items-center rounded-full bg-ink text-accent transition-transform duration-500 group-hover:rotate-[-45deg]">
                    <ArrowDownRight size={18} />
                  </span>
                </a>
              </Magnetic>
              <Magnetic>
                <a
                  href={profile.resume}
                  download="Monika_Uke_Resume.pdf"
                  className="inline-flex items-center gap-2 rounded-full border border-paper/25 px-6 py-4 font-semibold transition-colors hover:border-paper hover:bg-paper hover:text-ink"
                >
                  <Download size={18} /> Download Resume
                </a>
              </Magnetic>
            </motion.div>
          </motion.div>

          <motion.div
            style={{ y: visualY, scale: visualScale }}
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.6, ease, delay: 0.5 }}
            className="relative mx-auto aspect-square w-full max-w-[560px]"
          >
            <Orbit mx={mx} my={my} />
            <div className="hidden sm:block">
              {floating.map((f, i) => (
                <FloatingLabel key={f.t} {...f} i={i} mx={mx} my={my} />
              ))}
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.8, duration: 1 }}
          className="flex items-end justify-between"
        >
          <button
            type="button"
            onClick={() => scrollTo('#about')}
            className="group flex items-center gap-3 text-left"
            aria-label="Scroll to About section"
          >
            <span className="relative flex h-12 w-7 justify-center rounded-full border border-paper/30 pt-2">
              <span className="anim-scroll-dot h-2 w-1 rounded-full bg-accent" />
            </span>
            <span className="label group-hover:text-paper">Scroll to explore</span>
          </button>
          <span className="label hidden text-right sm:block">
            Based in {profile.location}
            <br />
            Enterprise React · Redux · Micro-frontends
          </span>
        </motion.div>
      </div>
    </section>
  )
}
