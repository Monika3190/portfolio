import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import SectionHeading from '../components/SectionHeading'
import { Reveal, fadeUp, staggerParent } from '../components/Reveal'
import { profile, stats, strengths } from '../data/profile'
import { useReducedMotionPref } from '../hooks/useMediaQuery'

const story =
  'I’m a frontend engineer with ten years in IT and more than five building enterprise web applications in React. I’ve grown from translating wireframes into UI at Spadeworx to delivering features at TCS and Artech, and most recently building an employee safety platform at GlobalLogic. I care about interfaces that make complicated work feel simple.'

/** Each word brightens as the paragraph scrolls through the viewport. */
function ScrollLitParagraph({ text }) {
  const ref = useRef(null)
  const reduced = useReducedMotionPref()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 85%', 'end 45%'] })
  const words = text.split(' ')
  return (
    <p ref={ref} className="text-[clamp(1.5rem,3.4vw,3rem)] font-medium leading-[1.12] tracking-[-0.03em]">
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((w, i) => (
          <Word key={i} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]} reduced={reduced}>
            {w}
          </Word>
        ))}
      </span>
    </p>
  )
}

function Word({ children, progress, range, reduced }) {
  const opacity = useTransform(progress, range, [0.14, 1])
  const highlight = /React|GlobalLogic|simple\./.test(children)
  return (
    <motion.span style={{ opacity: reduced ? 1 : opacity }} className={`mr-[0.25em] inline-block ${highlight ? 'serif-i text-accent' : ''}`}>
      {children}
    </motion.span>
  )
}

/** Layered composition that moves at different speeds (parallax). */
function LayeredVisual() {
  const ref = useRef(null)
  const reduced = useReducedMotionPref()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const k = reduced ? 0 : 1
  const y1 = useTransform(scrollYProgress, [0, 1], [80 * k, -80 * k])
  const y2 = useTransform(scrollYProgress, [0, 1], [160 * k, -160 * k])
  const y3 = useTransform(scrollYProgress, [0, 1], [-40 * k, 40 * k])
  const rot = useTransform(scrollYProgress, [0, 1], [-8 * k, 8 * k])
  return (
    <div ref={ref} className="relative mx-auto aspect-[4/5] w-full max-w-md" aria-hidden="true">
      <motion.div style={{ y: y3 }} className="grid-bg absolute inset-0 rounded-[2rem] border border-line" />
      <motion.div style={{ y: y1 }} className="absolute inset-x-[10%] top-[10%] bottom-[22%] overflow-hidden rounded-[1.6rem] bg-ink-3">
        <div className="flex h-full flex-col justify-between p-7">
          <span className="label">Monika Uke</span>
          <span className="display text-[clamp(6rem,14vw,10rem)] leading-none text-paper">
            M<span className="serif-i text-accent">u</span>
          </span>
          <span className="label">Frontend · Since 2016</span>
        </div>
      </motion.div>
      <motion.div style={{ y: y2, rotate: rot }} className="absolute -right-4 bottom-[8%] w-[70%] rounded-2xl bg-accent p-5 font-mono text-[11px] leading-relaxed text-ink shadow-2xl sm:-right-8">
        <div className="opacity-60">// how I think about UI</div>
        <div><b>const</b> ui = compose(</div>
        <div className="pl-4">reusable(components),</div>
        <div className="pl-4">predictable(state),</div>
        <div className="pl-4">real(workflows)</div>
        <div>)</div>
      </motion.div>
      <motion.div style={{ y: y1 }} className="absolute -left-3 top-[4%] grid h-20 w-20 place-items-center rounded-full border border-paper/20 bg-ink/80 backdrop-blur sm:-left-6">
        <span className="anim-spin-slow block font-mono text-[9px] uppercase tracking-[0.3em] text-mute">
          <svg viewBox="0 0 100 100" className="h-20 w-20">
            <defs><path id="circ" d="M50,50 m-36,0 a36,36 0 1,1 72,0 a36,36 0 1,1 -72,0" /></defs>
            <text fill="currentColor"><textPath href="#circ">react · redux · typescript ·</textPath></text>
          </svg>
        </span>
      </motion.div>
    </div>
  )
}

export default function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="relative py-28 md:py-40">
      <div className="container-x">
        <SectionHeading index="01" label="About me" title="A decade of" italic="building interfaces." id="about-title" />

        <div className="grid gap-16 lg:grid-cols-[1.4fr_1fr] lg:gap-24">
          <div>
            <ScrollLitParagraph text={story} />

            <motion.dl
              variants={staggerParent(0.1)}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: '-10% 0px' }}
              className="mt-16 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line xl:grid-cols-4"
            >
              {stats.map((s) => (
                <motion.div key={s.label} variants={fadeUp} className="flex flex-col justify-between gap-6 bg-ink p-6">
                  <dt className="order-2 text-sm leading-snug text-mute">{s.label}</dt>
                  <dd className="order-1 display text-5xl">
                    {s.value}
                    <span className="ml-1 font-mono text-xs font-normal tracking-normal text-accent">{s.suffix}</span>
                  </dd>
                </motion.div>
              ))}
            </motion.dl>

            <div className="mt-16 grid gap-10 md:grid-cols-2">
              <Reveal>
                <h3 className="label mb-4 text-accent">Philosophy</h3>
                <p className="text-lg leading-relaxed text-paper/80">
                  Good frontend work is invisible: the user just gets their job done. I aim for components that are easy to reuse,
                  state that is easy to reason about, and interfaces that stay fast and accessible as products grow.
                </p>
              </Reveal>
              <Reveal delay={0.1}>
                <h3 className="label mb-4 text-accent">What I bring</h3>
                <ul className="space-y-2.5">
                  {strengths.map((s) => (
                    <li key={s} className="flex gap-3 text-paper/80">
                      <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                      {s}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>
            <Reveal className="mt-10">
              <p className="label">{profile.education}</p>
            </Reveal>
          </div>
          <div className="lg:sticky lg:top-28 lg:self-start">
            <LayeredVisual />
          </div>
        </div>
      </div>
    </section>
  )
}
